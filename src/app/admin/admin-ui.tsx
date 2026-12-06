import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuInbox } from "react-icons/lu";

export type Row = Record<string, string | number | boolean | null>;
export type Column = { key: string; label: string; render?: (r: Row) => ReactNode };

export const BAND_LABEL: Record<string, string> = {
  none: "₹0",
  lt25k: "< ₹25k",
  "25k-1L": "₹25k–1L",
  "1L-2.5L": "₹1L–2.5L",
  "2.5L-10L": "₹2.5L–10L",
  gt10L: "> ₹10L",
};

export const fmtDate = (v: unknown) =>
  typeof v === "string" ? new Date(v).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "–";
export const fmtNum = (v: unknown) => (v == null || v === "" ? "0" : Number.isFinite(Number(v)) ? Number(v).toLocaleString("en-IN") : String(v));

export function Empty() {
  return (
    <div className="empty">
      <LuInbox aria-hidden />
      No data yet.
    </div>
  );
}

export function Table({ rows, columns }: { rows: Row[]; columns: Column[] }) {
  if (rows.length === 0) return <Empty />;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c.key}>{c.render ? c.render(r) : String(r[c.key] ?? "–")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// One-series magnitude bars (single hue; the label names the item, the value is printed in text ink).
// The underlying table stays one click away.
export function Distribution({ title, icon: Icon, rows, labelKey, valueKey, labelName, valueName }: {
  title: string;
  icon: IconType;
  rows: Row[];
  labelKey: string;
  valueKey: string;
  labelName: string;
  valueName: string;
}) {
  const max = Math.max(1, ...rows.map((r) => Number(r[valueKey]) || 0));
  return (
    <section className="panel">
      <div className="panel-head">
        <h3 style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "1.05rem" }}>
          <Icon aria-hidden style={{ width: 18, height: 18, color: "var(--accent)" }} /> {title}
        </h3>
        <span className="count">{rows.length}</span>
      </div>
      {rows.length === 0 ? (
        <Empty />
      ) : (
        <>
          <div className="bars">
            {rows.map((r, i) => {
              const v = Number(r[valueKey]) || 0;
              const label = String(r[labelKey] ?? "Unknown");
              return (
                <div key={i} className="bar-row" title={`${label}: ${fmtNum(v)} ${valueName.toLowerCase()}`}>
                  <span className="label">{label}</span>
                  <span className="bar-track">
                    <span className="bar-fill" style={{ width: `${(v / max) * 100}%` }} />
                  </span>
                  <span className="val">{fmtNum(v)}</span>
                </div>
              );
            })}
          </div>
          <details className="raw">
            <summary>Show table</summary>
            <Table rows={rows} columns={[{ key: labelKey, label: labelName }, { key: valueKey, label: valueName }]} />
          </details>
        </>
      )}
    </section>
  );
}


export type Stat = { label: string; value: string; icon: IconType; accent?: boolean; warn?: boolean };

// A row of headline numbers.
export function Kpis({ stats }: { stats: Stat[] }) {
  return (
    <div className="kpis">
      {stats.map((s) => (
        <div key={s.label} className={s.accent ? "kpi accent" : s.warn ? "kpi warn" : "kpi"}>
          <div className="kpi-top">
            {s.label}
            <span className="ico">
              <s.icon aria-hidden />
            </span>
          </div>
          <strong>{s.value}</strong>
        </div>
      ))}
    </div>
  );
}
