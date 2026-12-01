"use client";

import { useState } from "react";
import { LuPlus, LuTrash2 } from "react-icons/lu";

type Person = { id: number; name: string; days: string };

const num = (v: string) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const inr = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const MAX_PEOPLE = 20;

// Bill = units used × rate (or a total you enter), shared by days each person stayed. Runs in the browser only.
export function BillSplitter() {
  const [previous, setPrevious] = useState("");
  const [current, setCurrent] = useState("");
  const [rate, setRate] = useState("8");
  const [fixed, setFixed] = useState("0");
  const [daysInPeriod, setDaysInPeriod] = useState("30");
  const [people, setPeople] = useState<Person[]>([
    { id: 1, name: "Roommate 1", days: "30" },
    { id: 2, name: "Roommate 2", days: "30" },
  ]);

  const units = Math.max(0, num(current) - num(previous));
  const readingError = current !== "" && previous !== "" && num(current) < num(previous);
  const total = units * Math.max(0, num(rate)) + Math.max(0, num(fixed));
  const period = Math.max(1, Math.round(num(daysInPeriod)));
  const shares = people.map((p) => Math.min(period, Math.max(0, Math.round(num(p.days)))));
  const personDays = shares.reduce((a, b) => a + b, 0);

  const update = (id: number, key: "name" | "days", value: string) =>
    setPeople((list) => list.map((p) => (p.id === id ? { ...p, [key]: value } : p)));

  return (
    <div className="tool">
      <form className="tool-form" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="prev">Previous reading (units)</label>
          <input id="prev" className="input plain" inputMode="decimal" value={previous} onChange={(e) => setPrevious(e.target.value)} placeholder="1240" />
        </div>
        <div className="field">
          <label htmlFor="curr">Current reading (units)</label>
          <input id="curr" className="input plain" inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="1386" aria-invalid={readingError} />
        </div>
        <div className="field">
          <label htmlFor="rate">Rate per unit (₹)</label>
          <input id="rate" className="input plain" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="fixed">Fixed charge to share (₹)</label>
          <input id="fixed" className="input plain" inputMode="decimal" value={fixed} onChange={(e) => setFixed(e.target.value)} />
        </div>
        <div className="field full">
          <label htmlFor="period">Days in this billing period</label>
          <input id="period" className="input plain" inputMode="numeric" value={daysInPeriod} onChange={(e) => setDaysInPeriod(e.target.value)} />
        </div>
        {readingError && (
          <p className="form-error full" role="alert">
            The current reading should be higher than the previous one.
          </p>
        )}

        <div className="full people">
          <div className="people-head">
            <span className="label">Who stayed, and for how many days</span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={people.length >= MAX_PEOPLE}
              onClick={() => setPeople((l) => [...l, { id: Date.now(), name: `Roommate ${l.length + 1}`, days: String(period) }])}
            >
              <LuPlus aria-hidden /> Add person
            </button>
          </div>
          {people.map((p, i) => (
            <div key={p.id} className="person-row">
              <input className="input plain" aria-label={`Name ${i + 1}`} value={p.name} maxLength={40} onChange={(e) => update(p.id, "name", e.target.value)} />
              <input className="input plain" aria-label={`Days stayed by ${p.name}`} inputMode="numeric" value={p.days} onChange={(e) => update(p.id, "days", e.target.value)} />
              <span className="share">{personDays ? inr((total * shares[i]) / personDays) : "–"}</span>
              <button type="button" className="btn btn-ghost btn-sm" aria-label={`Remove ${p.name}`} disabled={people.length <= 1} onClick={() => setPeople((l) => l.filter((x) => x.id !== p.id))}>
                <LuTrash2 aria-hidden />
              </button>
            </div>
          ))}
        </div>
      </form>

      <aside className="tool-result" aria-live="polite">
        <div>
          <span>Units used</span>
          <b>{units.toLocaleString("en-IN")}</b>
        </div>
        <div>
          <span>Total bill</span>
          <b>{inr(total)}</b>
        </div>
        <div>
          <span>Per person-day</span>
          <b>{personDays ? inr(total / personDays) : "–"}</b>
        </div>
      </aside>
    </div>
  );
}
