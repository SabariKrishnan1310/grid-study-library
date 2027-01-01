"use client";

import { useState } from "react";
import { rollDie, type DieCounts } from "../lib/probability-simulation";

const empty = (): DieCounts => [0, 0, 0, 0, 0, 0];

export function ProbabilityLab() {
  const [counts, setCounts] = useState<DieCounts>(empty);
  const [face, setFace] = useState(1);
  const total = counts.reduce((sum, count) => sum + count, 0);
  const observed = counts[face - 1];
  return (
    <section className="probability-lab no-print" aria-labelledby="probability-lab-title">
      <p className="eyebrow">Interactive practice</p>
      <h2 id="probability-lab-title">Roll a fair die</h2>
      <p>
        Compare the observed frequency of one face with its theoretical probability
        of 1/6. Try more trials and watch how the estimate changes.
      </p>
      <div className="probability-lab-actions">
        {[1, 10, 100].map(n => (
          <button key={n} type="button" onClick={() => {
              const increments = rollDie(empty(), n);
              setCounts(c => c.map((count, i) => count + increments[i]) as DieCounts);
            }}>
            Roll {n} {n === 1 ? "time" : "times"}
          </button>
        ))}
        <button type="button" disabled={!total} onClick={() => setCounts(empty())}>
          Reset
        </button>
      </div>
      <label className="probability-lab-select">
        Compare face
        <select value={face} onChange={e => setFace(Number(e.target.value))}>
          {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </label>
      <p role="status" aria-live="polite">
        {total ? `${observed} of ${total} rolls · observed ${(observed / total * 100).toFixed(1)}% · theoretical 16.7%`
          : "No rolls yet · theoretical 16.7%"}
      </p>
      <table>
        <caption>Results by face</caption>
        <thead><tr><th scope="col">Face</th><th scope="col">Count</th></tr></thead>
        <tbody>
          {counts.map((count, i) => (
            <tr key={i}><th scope="row">{i + 1}</th><td>{count}</td></tr>
          ))}
        </tbody>
      </table>
      <p>Each simulated roll is independent. A short run can differ considerably from 1/6.</p>
    </section>
  );
}
