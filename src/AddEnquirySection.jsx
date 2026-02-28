import React from "react";
import addenquiry_image from "../src/assets/addenquiry.png";

 const AddEnquiryAndGroupSection = () => {
  return (
    <section className="eg-section">
      <div className="eg-inner">
        {/* Section 1 – text left, image right */}
        <div className="eg-row">
          <div className="eg-col eg-col-text">
            <p className="eg-eyebrow">Feature</p>
            <h2 className="eg-title">Add Enquiry</h2>

            <p className="eg-lead">
              Create unlimited enquiries for your customers based on what they
              need – visa, forex, tour packages, flights, hotels and insurance.
            </p>

            <h3 className="eg-subtitle">Get more done in less time</h3>

            <ul className="eg-list">
              <li>
                Scalable growth: as your business grows, manage all inquiries
                effortlessly without worrying about capacity.
              </li>
              <li>
                Unlimited inquiries: handle an endless stream of customer
                enquiries without limitations.
              </li>
            </ul>
          </div>

          <div className="eg-col eg-col-media eg-col-media-right">
            <div className="eg-card">
              <img
                className="eg-image"
                src={addenquiry_image}
                alt="Add enquiry form"
              />
            </div>
          </div>
        </div>

        {/* Section 2 – image left, text right */}
        <div className="eg-row eg-row-alt">
          <div className="eg-col eg-col-media eg-col-media-left">
            <div className="eg-card">
              <img
                className="eg-image"
                src="https://vughy.com/images/Picture6.png"
                alt="View batch / group of customers"
              />
            </div>
          </div>

          <div className="eg-col eg-col-text">
            <p className="eg-eyebrow">Easy Integration</p>
            <h2 className="eg-title">Create Group Of Customers</h2>

            <p className="eg-lead">
              Group customers as a batch so your team can track tour packages,
              follow ups and conversations in a single view.
            </p>

            <ul className="eg-list">
              <li>
                Organise customers into clear groups for campaigns and packages.
              </li>
              <li>
                See every member of a batch at a glance with key details always
                visible.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
export default AddEnquiryAndGroupSection;