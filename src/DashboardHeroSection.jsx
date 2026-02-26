import React from "react";
const DashboardHeroSection = () => {
  return (
    <section className="dh-section">
      <div className="dh-inner">
        <div className="dh-heading">
          <h1 className="dh-title">
            Track the progress of your
            <br />
            business and customers journey
            <br />
            in the dashboard.
          </h1>
          <p className="dh-subtitle">
            See every enquiry, follow‑up and outcome in one modern view so your
            team can move faster with better context.
          </p>
        </div>

        <div className="dh-media-wrap">
          <div className="dh-media-card">
            <video
              className="dh-media-video"
              src="https://vughy.com/images/create%20account%20and%20add%20enquiry.mp4"
              poster="https://vughy.com/images/new%20dash.jpg"
              controls
              preload="metadata"
              playsInline
            />
          </div>
        </div>

        <div className="dh-metrics">
          <div className="dh-metric">
            <div className="dh-metric-value">1k</div>
            <div className="dh-metric-label">New customers signed up</div>
          </div>
          <div className="dh-metric">
            <div className="dh-metric-value">76%</div>
            <div className="dh-metric-label">
              Our customers saw clear business improvements
            </div>
          </div>
          <div className="dh-metric">
            <div className="dh-metric-value">4.93</div>
            <div className="dh-metric-label">Average customer rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default DashboardHeroSection;