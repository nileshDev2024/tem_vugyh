import React from "react";
const  SmartSolutionsSection = ()=> {
  return (
    <section className="ss-section">
      <div className="ss-inner">
        {/* Left: static image */}
        <div className="ss-media">
          <img
            className="ss-image"
            src="https://vughy.com/images/picture%20new8.jpg"
            alt="Smart solutions dashboard"
          />
        </div>

        {/* Right: text + feature cards */}
        <div className="ss-content">
          <div className="ss-copy">
            <p className="ss-eyebrow">One‑stop solution</p>
            <h2 className="ss-title">
              Smart solutions, <br />
              real‑time results
            </h2>
            <p className="ss-lead">
              Give your team a clear view of what matters: live customer follow‑ups,
              engagement insights and actionable reporting in a single, simple
              workspace.
            </p>
            <button className="ss-primary-btn">Get started now</button>
          </div>

          <div className="ss-grid">
            <div className="ss-card">
              <div className="ss-icon-wrap">
                <span className="ss-icon">👥</span>
              </div>
              <p className="ss-card-title">Customer Follow‑up</p>
              <p className="ss-card-text">
                Never miss a touchpoint with clear follow‑up tracking.
              </p>
            </div>

            <div className="ss-card">
              <div className="ss-icon-wrap">
                <span className="ss-icon">💡</span>
              </div>
              <p className="ss-card-title">User Experience</p>
              <p className="ss-card-text">
                Delight users with a fast and focused interface.
              </p>
            </div>

            <div className="ss-card">
              <div className="ss-icon-wrap">
                <span className="ss-icon">📄</span>
              </div>
              <p className="ss-card-title">Create Templates</p>
              <p className="ss-card-text">
                Standardize responses and workflows in seconds.
              </p>
            </div>

            <div className="ss-card">
              <div className="ss-icon-wrap">
                <span className="ss-icon">📊</span>
              </div>
              <p className="ss-card-title">Micro Reporting</p>
              <p className="ss-card-text">
                See the metrics that matter in real time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default SmartSolutionsSection;