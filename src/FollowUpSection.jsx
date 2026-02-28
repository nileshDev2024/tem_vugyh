import React from "react";
import followup_image from "../src/assets/followup_img.png";

const FollowUpSection = () => {
  return (
    <section className="fu-section">
      <div className="fu-inner">
        <div className="fu-media">
          <img
            className="fu-image"
            src={followup_image}
            alt="Follow up dashboard"
          />
        </div>

        <div className="fu-text">
          <p className="fu-eyebrow">Tracking Dashboard</p>
          <h2 className="fu-title">
            Yesterday Follow Up <span className="fu-amp">&amp;</span> Today Follow Up
          </h2>
          <p className="fu-lead">
            Stay on top of every enquiry with a simple, focused view. See who you
            need to call today, who you missed yesterday, and which leads are
            waiting for a follow up.
          </p>

          <h3 className="fu-subtitle">Enhance Your Customer Tracking</h3>

          <ul className="fu-list">
            <li>Keep every customer interaction visible in one clean dashboard.</li>
            <li>Spot missed follow ups quickly so no important lead is ignored.</li>
            <li>Prioritize calls based on days pending and pool status.</li>
          </ul>

          <div className="fu-actions">
            <button className="fu-btn-primary">Start Free Trial</button>
            <button className="fu-btn-ghost">Book Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default FollowUpSection;