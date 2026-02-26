import React from "react";
const CtaStartSection = () => {
  return (
    <section className="cta-section">
      <div className="cta-inner">
        <div className="cta-panel" role="region" aria-label="Getting started">
          <h2 className="cta-title">
            Starting with <span className="cta-strong">Vughy</span> is easy, fast.
          </h2>
          <p className="cta-subtitle">
            It only takes a few clicks to get started
          </p>

          <div className="cta-actions">
            <a href="contact.html" className="cta-button" aria-label="Get started now">
              Get started Now
            </a>
          </div>

          <p className="cta-footnote">
            <span className="tick">✓</span> Free for 14 days, no credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
export default CtaStartSection;