import React from "react";
const HistorySections = () =>{
  return (
    <section className="hs-section">
      <div className="hs-inner">

        {/* Top section: image left, text right */}
        <div className="hs-row">
          <div className="hs-media">
            <div className="hs-card">
              <img
                className="hs-img"
                src="https://vughy.com/images/Picture15.png"
                alt="Passbook history"
                loading="lazy"
              />
            </div>
          </div>
          <div className="hs-text">
            <p className="hs-eyebrow">History Insights</p>
            <h2 className="hs-title">View Passbook History</h2>
            <ul className="hs-list">
              <li>Know where your money is spent in the passbook.</li>
              <li>Simple date filters with clean, readable tables.</li>
            </ul>
          </div>
        </div>

        {/* Bottom section: text left, image right */}
        <div className="hs-row hs-row-alt">
          <div className="hs-text">
            <p className="hs-eyebrow">History Insights</p>
            <h2 className="hs-title">View Payment History</h2>
            <ul className="hs-list">
              <li>Keep a detailed record of all financial transactions.</li>
              <li>Monitor incoming and outgoing payments at a glance.</li>
            </ul>
          </div>
          <div className="hs-media">
            <div className="hs-card">
              <img
                className="hs-img"
                src="https://vughy.com/images/Picture14.png"
                alt="Payment history"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
export default HistorySections;