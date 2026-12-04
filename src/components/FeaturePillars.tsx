import React from "react";
import features from "../data/featurePillars.json";

export const FeaturePillars: React.FC = () => {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-cyan" style={{ marginBottom: 12 }}>
            Engineered for Gatherings
          </span>
          <h2 className="section-title">
            Built for Real-World Event Realities
          </h2>
          <p className="section-subtitle">
            Most event apps demand invasive logins and fail when venue cellular
            towers saturate. Wishboard is architected differently from the
            ground up.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon-wrap">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
