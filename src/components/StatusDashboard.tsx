import React, { useEffect, useState } from "react";

// Themed status dashboard. Pure consumer of the public JSON published by
// wishboards/status (Cloudflare Worker) — no shared code or build-time
// dependency; if the monitor is unreachable this section says so and the
// rest of the site is unaffected. Private deployments never appear here:
// the endpoint only reports the public targets in that repo's config.json.
const STATUS_URL =
  "https://wishboards-status.wishboards.workers.dev/api/status";

const LABELS: Record<string, string> = {
  "wishboards-app": "This website",
  demo: "Convention demo",
  conference: "Conference demo",
  ai: "AI comparison demo",
  docs: "Documentation",
};

interface Check {
  health: "ok" | "degraded" | "down";
  detail: string;
  ms: number;
  at?: string;
}

const DOT: Record<Check["health"], string> = {
  ok: "var(--accent-emerald)",
  degraded: "var(--accent-amber)",
  down: "var(--accent-rose)",
};

export const StatusDashboard: React.FC = () => {
  const [checks, setChecks] = useState<Record<string, Check> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(STATUS_URL)
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then(setChecks)
      .catch(() => setFailed(true));
  }, []);

  const ids = Object.keys(LABELS);
  const allOk = checks && ids.every((id) => checks[id]?.health === "ok");

  return (
    <section id="status" className="container" style={{ padding: "3rem 1rem" }}>
      <h2>Deployment status</h2>
      <p style={{ color: "var(--text-secondary)" }}>
        {failed
          ? "Status unavailable right now."
          : !checks
            ? "Checking…"
            : allOk
              ? "All systems operational."
              : "Some deployments need attention."}{" "}
        Checked every 5 minutes from outside our own infrastructure by{" "}
        <a
          href="https://github.com/wishboards/status"
          target="_blank"
          rel="noreferrer"
        >
          wishboards/status
        </a>
        .
      </p>
      {checks && (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
          {ids.map((id) => {
            const c = checks[id];
            return (
              <li
                key={id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: 10,
                  padding: "0.7rem 1rem",
                }}
              >
                <span
                  aria-hidden
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: c ? DOT[c.health] : "var(--text-muted)",
                    flexShrink: 0,
                  }}
                />
                <span style={{ flex: 1 }}>{LABELS[id]}</span>
                <span
                  style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}
                >
                  {c ? `${c.health} · ${c.ms}ms` : "no data"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
