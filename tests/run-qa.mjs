import { spawn } from "node:child_process";
import { once } from "node:events";

// Own the server for the entire run so a disconnected preview cannot create
// hundreds of misleading route failures.
const port = process.env.GRID_QA_PORT || "18766";
const base = `http://127.0.0.1:${port}`;
const server = spawn(
  "python3",
  ["-m", "http.server", port, "--bind", "127.0.0.1", "--directory", "out"],
  { stdio: "ignore" },
);
let stopped = false;
const stop = () => {
  if (!stopped) {
    stopped = true;
    server.kill();
  }
};
process.on("exit", stop);
process.on("SIGINT", () => {
  stop();
  process.exit(130);
});
process.on("SIGTERM", () => {
  stop();
  process.exit(143);
});
try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null)
      throw Error("QA server exited before startup");
    try {
      ready = (await fetch(base)).ok;
    } catch {}
    if (ready) break;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  if (!ready) throw Error("QA server did not start");
  const scripts = process.argv.slice(2);
  for (const script of scripts.length
    ? scripts
    : [
        "tests/math-fixture.mjs",
        "tests/hydration-qa.mjs",
        "tests/state-qa.mjs",
        "tests/interaction-qa.mjs",
        "tests/reader-matrix.mjs",
        "tests/route-qa.mjs",
      ]) {
    console.log("Running", script);
    const child = spawn(process.execPath, [script], {
      stdio: "inherit",
      env: { ...process.env, GRID_TEST_URL: base },
    });
    const [code] = await once(child, "exit");
    if (code !== 0) throw Error(`${script} exited with ${code}`);
  }
} finally {
  stop();
}
