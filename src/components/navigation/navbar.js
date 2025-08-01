import React, { useState, useEffect } from "react";
import "../style.css";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true); // true = dark theme

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.style.setProperty("--bg-color", "#000000");
      root.style.setProperty("--text-color", "#ffffff");
      root.style.setProperty("--accent-color", "#2fccba");
    } else {
      root.style.setProperty("--bg-color", "#ffffff");
      root.style.setProperty("--text-color", "#000000");
      root.style.setProperty("--accent-color", "#2fccba");
    }
  }, [isDark]);

  return (
    <div className="nav-container">
      <nav>
        <h2 className="logo">
          Portfo<span>lio</span>
        </h2>
        <div className="hamburger-ctn">
          {/* Hamburger icon for mobile */}
          <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
            <span className={isOpen ? "bar open" : "bar"}></span>
            <span className={isOpen ? "bar open" : "bar"}></span>
            <span className={isOpen ? "bar open" : "bar"}></span>
          </div>
        </div>
        {/* Mobile Menu */}
        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          <li>
            <a href="#home" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setIsOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="#education" onClick={() => setIsOpen(false)}>
              Education
            </a>
          </li>
          <li>
            <a href="#project" onClick={() => setIsOpen(false)}>
              Project
            </a>
          </li>
          <li>
            <a href="#Skills" onClick={() => setIsOpen(false)}>
              Skills
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {isDark ? "☀️ " : "🌙 "}
        </button>
        {/* <a href="/" className="btn">
        Subscribe
      </a> */}
      </nav>
    </div>
  );
}

export default Navbar;
