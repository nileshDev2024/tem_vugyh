import React from "react";


 const AddTemplateSection = () => {
  return (
    <section className="at-section">
      <div className="at-inner">
        {/* Left: steps */}
        <div className="at-steps">
          <p className="at-eyebrow">How it works</p>
          <h2 className="at-title">Create WhatsApp templates in three steps</h2>

          <div className="at-step">
            <div className="at-step-marker">
              <div className="at-step-number">1</div>
              <div className="at-step-line" />
            </div>
            <div className="at-step-body">
              <h3 className="at-step-title">Add Name</h3>
              <p className="at-step-text">
                Adding a template name is the first step to create WhatsApp
                templates. Use it to send customized messages for follow‑ups or
                greetings.
              </p>
            </div>
          </div>

          <div className="at-step">
            <div className="at-step-marker">
              <div className="at-step-number">2</div>
              <div className="at-step-line" />
            </div>
            <div className="at-step-body">
              <h3 className="at-step-title">Add Description</h3>
              <p className="at-step-text">
                Add the content of your template along with tags. Tags replace
                the customer&apos;s name and other attributes automatically.
              </p>
            </div>
          </div>

          <div className="at-step">
            <div className="at-step-marker">
              <div className="at-step-number">3</div>
            </div>
            <div className="at-step-body">
              <h3 className="at-step-title">Select Tags</h3>
              <p className="at-step-text">
                Choose the tags once and reuse them for thousands of customers.
                Personalise every message just by clicking send.
              </p>
            </div>
          </div>
        </div>

        {/* Right: static image card */}
        <div className="at-preview">
          <div className="at-preview-card">
            <div className="at-preview-header">
              <h3 className="at-preview-title">Add Template</h3>
            </div>
            <div className="at-preview-body">
              <img
                src="https://vughy.com/images/picture%20new8.jpg"
                alt="Add template form preview"
                className="at-preview-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default AddTemplateSection;