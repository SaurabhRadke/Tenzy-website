import { Logo } from "@/components/logo";

const PLACEHOLDER_TILES = 8;

// Shown while the admin's session and the dashboard numbers load.
export function AdminLoading() {
  return (
    <>
      <header className="admin-top">
        <div className="container">
          <div className="left">
            <Logo height={28} />
            <span className="admin-tag">Admin</span>
          </div>
        </div>
      </header>
      <div className="container admin-main" aria-busy="true">
        <p className="muted" style={{ marginBottom: 18 }}>
          Loading dashboard…
        </p>
        <div className="kpis">
          {Array.from({ length: PLACEHOLDER_TILES }, (_, i) => (
            <div key={i} className="skeleton" />
          ))}
        </div>
        <div className="skeleton" style={{ height: 260, marginTop: 22 }} />
      </div>
    </>
  );
}
