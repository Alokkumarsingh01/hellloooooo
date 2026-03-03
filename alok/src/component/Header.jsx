import React, { useState } from "react";
import "./header.css";
import logo from "../assets/download.png";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">

      {/* Logo + Text */}
      <div className="logo">
        {/* <img src={logo} alt="logo" /> */}
        <span className="logo-text">Archit</span>
      </div>

      {/* Navigation */}
      <nav className={open ? "nav active" : "nav"}>
        <a href="#">About</a>
        <a href="#">Projects</a>
        <a href="#">Resources</a>
      </nav>

      {/* Hamburger */}
      <div
        className={open ? "hamburger active" : "hamburger"}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

    </header>
  );
};

export default Header;