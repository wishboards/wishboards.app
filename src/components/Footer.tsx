import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <img
                src="/favicon.svg"
                alt="Wishboard"
                width="28"
                height="28"
                style={{ borderRadius: 6 }}
              />
              <span
                style={{ fontWeight: 800, fontSize: "1.2rem", color: "#fff" }}
              >
                Wishboard
              </span>
            </div>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}
            >
              A private, disconnected social connection board for conventions,
              conferences, and community gatherings.
            </p>
            <p
              id="privacy"
              style={{
                fontSize: "0.82rem",
                color: "var(--text-muted)",
                lineHeight: 1.5,
                marginTop: 12,
              }}
            >
              <strong>Privacy:</strong> This site uses no cookies, analytics, or
              third-party trackers. Interactive sandbox entries remain strictly
              in local browser state.
            </p>
          </div>

          <div className="footer-nav-col">
            <h4>Live Demos</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://demo.wishboards.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Convention &amp; Community Demo ↗
                </a>
              </li>
              <li>
                <a
                  href="https://conference.wishboards.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Professional / Conference Demo ↗
                </a>
              </li>
              <li>
                <a
                  href="https://ai.wishboards.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  AI Comparison Demo ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4>Documentation</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://wishboards.github.io/wishboard/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Overview & Quickstart ↗
                </a>
              </li>
              <li>
                <a
                  href="https://wishboards.github.io/wishboard/deployment-guide/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Raspberry Pi Kiosk Guide ↗
                </a>
              </li>
              <li>
                <a
                  href="https://wishboards.github.io/wishboard/serverless-deployment/"
                  target="_blank"
                  rel="noreferrer"
                >
                  AWS Serverless Architecture ↗
                </a>
              </li>
              <li>
                <a
                  href="https://wishboards.github.io/wishboard/matching-rules/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Dynamic Matchmaking Rules ↗
                </a>
              </li>
              <li>
                <a
                  href="https://wishboards.github.io/wishboard/ai-features/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Optional AI & Semantic Search ↗
                </a>
              </li>
              <li>
                <a
                  href="https://wishboards.github.io/wishboard/component-catalog/"
                  target="_blank"
                  rel="noreferrer"
                >
                  UI Component Catalog Guide ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4>Source & Repositories</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://github.com/wishboards/wishboard"
                  target="_blank"
                  rel="noreferrer"
                >
                  wishboards/wishboard ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/wishboards/matching-engine"
                  target="_blank"
                  rel="noreferrer"
                >
                  wishboards/matching-engine ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/wishboards/wishboards.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  wishboards/wishboards.app ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/wishboards/wishboard/blob/main/LICENSE"
                  target="_blank"
                  rel="noreferrer"
                >
                  Core CC BY-NC 4.0 License ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/wishboards/wishboards.app/blob/main/LICENSE"
                  target="_blank"
                  rel="noreferrer"
                >
                  Website License (All Rights Reserved) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/wishboards/wishboards.app/issues"
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact &amp; Issues ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new globalThis.Date().getFullYear()} Wishboard Project. All
            Rights Reserved.
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="#privacy">Privacy-First</a>
            <span>•</span>
            <span>Zero Tracking</span>
            <span>•</span>
            <span>Offline Capable (Pi Kiosk)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
