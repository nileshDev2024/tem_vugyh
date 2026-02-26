import React from "react";
const Footer = () => {
  return (
    <footer className="ft">
      <div className="ft-inner">
        <div className="ft-grid">
          {/* Brand */}
          <div className="ft-brand">
            <div className="ft-logo">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 16l7-12 3 5 8-1-9 12-2-5-7 1z" fill="currentColor" />
              </svg>
            </div>
            <div className="ft-name">Vughy</div>
          </div>

          {/* Company */}
          <nav className="ft-col" aria-label="Company">
            <div className="ft-col-title">Company</div>
            <ul className="ft-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Our Blog</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </nav>

          {/* Product */}
          <nav className="ft-col" aria-label="Product">
            <div className="ft-col-title">Product</div>
            <ul className="ft-links">
              <li><a href="#integration">Integration</a></li>
              <li><a href="#customers">Customers</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#help">Help Center</a></li>
            </ul>
          </nav>

          {/* Legal + Connect */}
          <div className="ft-col">
            <div className="ft-col-title">Legal</div>
            <ul className="ft-links">
              <li><a href="privacy.html">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Use</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
              <li><a href="#sitemap">Site Map</a></li>
            </ul>

            <div className="ft-col-title" style={{marginTop:12}}>Connect With Us</div>
            <div className="ft-contact">hello@yourdomain.com</div>
            <div className="ft-social">
              <a aria-label="Facebook" href="#" className="ft-icon">
                <svg viewBox="0 0 24 24"><path d="M13 3h4v3h-3c-1 0-1 .5-1 1v2h4l-1 3h-3v9h-3v-9H8V9h2V7c0-2 1.3-4 3-4z" fill="currentColor"/></svg>
              </a>
              <a aria-label="Twitter" href="#" className="ft-icon">
                <svg viewBox="0 0 24 24"><path d="M22 5.8c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.8.5-1.6.8-2.5 1C18 4.6 17 4 15.8 4c-2 0-3.6 1.7-3.6 3.6 0 .3 0 .6.1.9-3-.1-5.7-1.6-7.5-3.9-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.3 3 3.6-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.7 2.8-1.4 1.1-3.2 1.7-5 1.7H3c1.8 1.1 3.9 1.7 6.1 1.7 7.3 0 11.3-6.1 11.3-11.3v-.5c.7-.5 1.3-1.2 1.6-1.9z" fill="currentColor"/></svg>
              </a>
              <a aria-label="GitHub" href="#" className="ft-icon">
                <svg viewBox="0 0 24 24"><path d="M12 2C6.4 2 2 6.5 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.4-3.4-1.4-.4-1.1-1-1.4-1-1.4-.8-.6.1-.6.1-.6.9.1 1.3.9 1.3.9.8 1.3 2.1.9 2.6.7.1-.6.3-1 .5-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.4.1-2.9 0 0 .8-.3 2.8 1 .8-.2 1.6-.3 2.4-.3s1.6.1 2.4.3c2-1.3 2.8-1 2.8-1 .6 1.5.2 2.6.1 2.9.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .3.2.6.7.6 1.5v2.3c0 .3.2.6.7.5 4-1.3 6.9-5.1 6.9-9.6C22 6.5 17.6 2 12 2z" fill="currentColor"/></svg>
              </a>
              <a aria-label="Dribbble" href="#" className="ft-icon">
                <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm6.3 6.9a8 8 0 01-2.3.2 17.7 17.7 0 00-1.8-3.3A8 8 0 0118.3 9zm-4.2-4.6c.7 1 1.3 2.1 1.8 3.2a10.5 10.5 0 01-4.3-.5c-.4-.6-.8-1.2-1.1-1.8a8 8 0 013.6-.9zM8 4.9c.4.6.8 1.3 1.2 2-1.4.5-2.9.8-4.4.7A8 8 0 018 4.9zM4.2 12v-.3a20 20 0 005.5-.9c.3.5.6 1 .9 1.6a17.8 17.8 0 00-6.4.4zm1.8 5.3a8 8 0 01-.9-9 22.1 22.1 0 006.2-1c.3.5.6 1 .9 1.5-2.4.7-4.2 2.3-5.3 4.4a8 8 0 01-1 4.1zm2.9 2.1a6.9 6.9 0 01-1.3-.7 10.6 10.6 0 011.9-4.1 15.9 15.9 0 015.2-.4c.4 1.3.6 2.6.7 4A8 8 0 019 19.4zm7 .1c0-1.5-.2-3-.6-4.4a14 14 0 012.8.4 8 8 0 01-2.2 4z" fill="currentColor"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="ft-bar">
          <div>© 2024 Vughy. All Rights Reserved</div>
          <div className="ft-made">
            Made with <span className="ft-heart" aria-hidden="true">♥</span> by M Nazim
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;