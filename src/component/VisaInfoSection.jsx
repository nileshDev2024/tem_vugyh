import React from "react";
const VisaInfoSection = () => {
  return (
    <section className="vi-section">
      <div className="vi-inner">
        <header className="vi-header">
          <h2 className="vi-title">
            Get all countries visa information and process without any extra effort
          </h2>
          <p className="vi-subtitle">
            Clear steps, quick guidance, and a modern layout that keeps everything easy to scan.
          </p>
        </header>

        <div className="vi-grid">
          {/* Left: feature list */}
          <div className="vi-content">
            <div className="vi-feature">
              <div className="vi-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="vi-feature-title">Visiting Visa</h3>
                <p className="vi-feature-text">
                  Clear requirements and timelines so you can plan your travel with confidence.
                </p>
              </div>
            </div>

            <div className="vi-feature">
              <div className="vi-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M3 7l9-4 9 4v6c0 5-4 7-9 9-5-2-9-4-9-9V7z" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <h3 className="vi-feature-title">Business Visa</h3>
                <p className="vi-feature-text">
                  Streamlined documentation and processing for meetings, events, and work travel.
                </p>
              </div>
            </div>

            <div className="vi-feature">
              <div className="vi-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="vi-feature-title">Tourist Visa</h3>
                <p className="vi-feature-text">
                  Quick overview of fees, validity and stay duration for popular destinations.
                </p>
              </div>
            </div>
          </div>

          {/* Right: image card */}
          <div className="vi-media">
            <div className="vi-card">
              <img
                className="vi-img"
                src="https://vughy.com/images/Picture10.png"
                alt="Visa pricing and packages preview"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default VisaInfoSection;