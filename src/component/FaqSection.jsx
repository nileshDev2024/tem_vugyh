import React from "react";
const FaqSection = () => {
  return (
    <section className="fq-section">
      <div className="fq-inner">

        <header className="fq-header">
          <h2 className="fq-title">Questions &amp; Answers</h2>
          <p className="fq-subtitle">
            Ligula risus auctor tempus magna feugiat lacinia.
          </p>
        </header>

        <div className="fq-grid">
          <article className="fq-item">
            <div className="fq-head">
              <span className="fq-number">1.</span>
              <h3 className="fq-q">Getting started with Martex</h3>
            </div>
            <p className="fq-a">
              Etiam amet mauris suscipit in odio integer congue metus et vitae arcu
              mollis blandit ultrice ligula egestas magna suscipit lectus magna
              suscipit luctus blandit and laoreet.
            </p>
          </article>

          <article className="fq-item">
            <div className="fq-head">
              <span className="fq-number">2.</span>
              <h3 className="fq-q">What’s inside the package?</h3>
            </div>
            <p className="fq-a">
              An enim nullam tempor sapien gravida donec ipsum and enim porta justo
              integer at velna vitae auctor integer congue undo magna laoreet augue
              pretium purus pretium ligula.
            </p>
          </article>

          <article className="fq-item">
            <div className="fq-head">
              <span className="fq-number">3.</span>
              <h3 className="fq-q">How do I choose a plan?</h3>
            </div>
            <ul className="fq-list">
              <li>Fringilla risus, luctus mauris orci auctor purus ligula.</li>
              <li>
                Nemo ipsam egestas volute undo turpis purus lipsum primis aliquam.
              </li>
            </ul>
          </article>

          <article className="fq-item">
            <div className="fq-head">
              <span className="fq-number">4.</span>
              <h3 className="fq-q">How does Martex handle my privacy?</h3>
            </div>
            <p className="fq-a">
              Quaerat sodales sapien euismod blandit purus a purus ipsum primis in
              cubilia laoreet augue luctus dolor luctus. An enim nullam tempor
              sapien gravida donec congue metus.
            </p>
          </article>

          <article className="fq-item">
            <div className="fq-head">
              <span className="fq-number">5.</span>
              <h3 className="fq-q">I have an issue with my account</h3>
            </div>
            <p className="fq-a">
              Cubilia laoreet augue egestas and luctus donec curabite diam vitae
              dapibus libero. Quisque gravida donec neque blandit justo aliquam.
            </p>
          </article>

          <article className="fq-item">
            <div className="fq-head">
              <span className="fq-number">6.</span>
              <h3 className="fq-q">Can I cancel at anytime?</h3>
            </div>
            <p className="fq-a">
              An enim nullam tempor sapien gravida donec ipsum and enim porta justo
              integer at velna vitae auctor integer congue undo magna laoreet
              augue pretium purus pretium ligula.
            </p>
          </article>
        </div>

        <div className="fq-cta">
          <div className="fq-chip">
            <span>Have any questions?</span>
            <a className="fq-link" href="contact.html">Get in Touch</a>
          </div>
        </div>

      </div>
    </section>
  );
}
export default FaqSection;