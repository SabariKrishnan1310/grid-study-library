export type DieCounts = [number, number, number, number, number, number];

export function rollDie(
  counts: DieCounts,
  trials: number,
  random: () => number = Math.random,
): DieCounts {
  const next: DieCounts = [...counts];
  const amount = Math.max(0, Math.min(100, Math.floor(trials)));
  for (let i = 0; i < amount; i++) {
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1)
      throw Error("Random value must be in [0, 1)");
    const face = Math.floor(value * 6);
    next[face]++;
  }
  return next;
}
