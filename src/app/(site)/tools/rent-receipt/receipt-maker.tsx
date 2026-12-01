"use client";

import { useMemo, useState } from "react";
import { LuPrinter } from "react-icons/lu";

const MAX_MONTHS = 24;
const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

type Form = {
  tenant: string;
  landlord: string;
  pan: string;
  address: string;
  rent: string;
  from: string; // YYYY-MM
  to: string;
  mode: "Cash" | "UPI" | "Bank transfer" | "Cheque";
};

function months(from: string, to: string): string[] {
  if (!/^\d{4}-\d{2}$/.test(from) || !/^\d{4}-\d{2}$/.test(to)) return [];
  const [fy, fm] = from.split("-").map(Number);
  const [ty, tm] = to.split("-").map(Number);
  const list: string[] = [];
  for (let y = fy, m = fm; (y < ty || (y === ty && m <= tm)) && list.length < MAX_MONTHS; m === 12 ? ((m = 1), y++) : m++) {
    list.push(`${y}-${String(m).padStart(2, "0")}`);
  }
  return list;
}

// The page is prerendered, so no default month: the preview shows "Month" until one is picked.
const monthName = (ym: string) => (!ym ? "Month" : new Date(`${ym}-01T00:00:00`).toLocaleDateString("en-IN", { month: "long", year: "numeric" }));
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// Everything happens in the browser: nothing typed here is sent to any server.
export function ReceiptMaker() {
  const [f, setF] = useState<Form>({ tenant: "", landlord: "", pan: "", address: "", rent: "", from: "", to: "", mode: "UPI" });
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((prev) => ({ ...prev, [k]: k === "pan" ? e.target.value.toUpperCase() : e.target.value }));

  const rent = Math.max(0, Math.round(Number(f.rent) || 0));
  const list = useMemo(() => months(f.from, f.to), [f.from, f.to]);
  const yearly = rent * 12;
  const panNeeded = yearly > 100000;
  const panBad = f.pan !== "" && !PAN.test(f.pan);
  const ready = f.tenant.trim() && f.landlord.trim() && f.address.trim() && rent > 0 && list.length > 0 && !panBad;

  return (
    <div className="tool">
      <form className="tool-form no-print" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="tenant">Tenant name</label>
          <input id="tenant" className="input plain" value={f.tenant} onChange={set("tenant")} maxLength={80} placeholder="Priya Sharma" />
        </div>
        <div className="field">
          <label htmlFor="landlord">Owner (landlord) name</label>
          <input id="landlord" className="input plain" value={f.landlord} onChange={set("landlord")} maxLength={80} placeholder="Ramesh Patil" />
        </div>
        <div className="field full">
          <label htmlFor="address">Rented property address</label>
          <textarea id="address" className="input" value={f.address} onChange={set("address")} maxLength={240} rows={2} placeholder="Room 204, Sai Krupa PG, Baner, Pune 411045" />
        </div>
        <div className="field">
          <label htmlFor="rent">Monthly rent (₹)</label>
          <input id="rent" className="input plain" inputMode="numeric" value={f.rent} onChange={set("rent")} maxLength={8} placeholder="12000" />
        </div>
        <div className="field">
          <label htmlFor="mode">Paid by</label>
          <select id="mode" className="input plain" value={f.mode} onChange={set("mode")}>
            <option>UPI</option>
            <option>Bank transfer</option>
            <option>Cash</option>
            <option>Cheque</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="from">From month</label>
          <input id="from" type="month" className="input plain" value={f.from} onChange={set("from")} />
        </div>
        <div className="field">
          <label htmlFor="to">To month</label>
          <input id="to" type="month" className="input plain" value={f.to} onChange={set("to")} />
        </div>
        <div className="field full">
          <label htmlFor="pan">Owner&apos;s PAN {panNeeded ? "(needed: yearly rent is above ₹1 lakh)" : "(optional)"}</label>
          <input id="pan" className="input plain" value={f.pan} onChange={set("pan")} maxLength={10} placeholder="ABCDE1234F" aria-invalid={panBad} />
          {panBad && <span className="hint" style={{ color: "var(--danger)" }}>A PAN looks like ABCDE1234F.</span>}
          {panNeeded && !f.pan && <span className="hint">For HRA, employers usually ask for the owner&apos;s PAN when yearly rent is over ₹1,00,000.</span>}
        </div>
        <div className="full tool-actions">
          <span className="muted">{list.length ? `${list.length} receipt${list.length > 1 ? "s" : ""}` : "Pick a valid month range"}</span>
          <button type="button" className="btn btn-primary" disabled={!ready} onClick={() => window.print()}>
            <LuPrinter aria-hidden /> Print / save as PDF
          </button>
        </div>
      </form>

      <div className="receipts" aria-live="polite">
        {(list.length ? list : [""]).map((m) => (
          <section key={m} className="receipt">
            <header>
              <strong>Rent receipt</strong>
              <span>{monthName(m)}</span>
            </header>
            <p>
              Received with thanks from <b>{f.tenant || "Tenant name"}</b> the sum of <b>{rent ? inr(rent) : "₹ —"}</b> by{" "}
              {f.mode === "UPI" ? "UPI" : f.mode.toLowerCase()} as rent for <b>{monthName(m)}</b> for the property at{" "}
              <b>{f.address || "property address"}</b>.
            </p>
            <footer>
              <div>
                <span>Owner</span>
                <b>{f.landlord || "Owner name"}</b>
                {f.pan && <small>PAN {f.pan}</small>}
              </div>
              <div className="sign">
                {f.mode === "Cash" && rent > 5000 && <small>Affix revenue stamp</small>}
                <span>Signature</span>
              </div>
            </footer>
          </section>
        ))}
      </div>
    </div>
  );
}
