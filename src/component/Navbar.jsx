import React, { useState } from "react";
import vughimage from "../assets/vughylogo.svg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={vughimage} alt="Vughy Logo" />
      </div>

      {/* Hamburger */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>API For Developers</li>
        <li>Products ▾</li>
        <li>Pricing</li>
        <li>FAQs</li>
        <li>Sign in</li>
        <button className="signup-btn mobile-btn">Sign Up</button>
      </ul>

      {/* Desktop Button */}
      <button className="signup-btn desktop-btn">
        Sign Up
      </button>
    </nav>
  );
};

export default Navbar;