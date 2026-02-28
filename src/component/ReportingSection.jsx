import React from "react";
import enquiry_report_img from "../assets/enquiryreport.png";
const  ReportingSection = ()=> {
  return (
    <section className="rp-section">
      <div className="rp-inner">
        <header className="rp-heading">
          <h2 className="rp-title">Get Very Clear Reporting</h2>
          <p className="rp-title-sub">of your business</p>
        </header>

        <div className="rp-grid">
          {/* Left card */}
          <article className="rp-card">
            
            <div className="rp-card-body">
                 <img
                src="https://vughy.com/images/Picture3.png"
                alt="Reporting views"
                className="rp-card-image"
              />
              <h3 className="rp-card-title">Reporting</h3>
              <p className="rp-card-text">
                Get perfect reporting at all stages of your customer journey so
                you stay ahead of what&apos;s happening in your company.
              </p>
            </div>
          </article>

          {/* Right card */}
          <article className="rp-card">
           
              <img
                src={enquiry_report_img}
                alt="Micro filtering report"
                className="rp-card-image"
              />
            
            <div className="rp-card-body">
              <h3 className="rp-card-title">Micro Filtering</h3>
              <p className="rp-card-text">
                Get micro filtering to find out about customers and how
                enquiries are going through each stage of your process.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
export default ReportingSection;