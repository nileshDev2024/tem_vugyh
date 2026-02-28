import React from "react";
import domain_img from "../assets/domain.png";
const  TopUpAndDomain = () => {
  return (
    <section className="td-section">
      <div className="td-inner">

        {/* Top section: image left, text right */}
        <div className="td-row">
          <div className="td-media">
            <div className="td-card">
              <img
                className="td-img"
                src="https://vughy.com/images/Picture12.png"
                alt="Top Up form"
                loading="lazy"
              />
            </div>
          </div>

          <div className="td-text">
            <p className="td-eyebrow">History Insights</p>
            <h2 className="td-title">Top Up</h2>
            <ul className="td-list">
              <li>
                Top up money into your wallet to use services like visa
                processing and more.
              </li>
              <li>
                Clear inputs and quick submit flow; no need to figure out complex steps.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section: text left, image right */}
        <div className="td-row td-row-alt">
          <div className="td-text">
            <p className="td-eyebrow">Feature</p>
            <h2 className="td-title">Custom Domain</h2>
            <ul className="td-list">
              <li>
                Link your own domain and get a clean, responsive website instantly.
              </li>
              <li>
                Choose a template, set A‑record, and publish—fast and reliable.
              </li>
            </ul>
          </div>

          <div className="td-media">
            <div className="td-card">
              <img
                className="td-img"
                src={domain_img}
                alt="Assign custom domain"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
export default TopUpAndDomain;