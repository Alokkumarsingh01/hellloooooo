import React from "react";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <h2 className="footer-logo">Archit</h2>

      <p className="footer-tagline">
        Aspiring DevOps Engineer | Building Reliable & Scalable Systems 🚀
      </p>

      <div className="social-icons">
        <a href="https://www.linkedin.com/in/archit-kumar-singh-857a052a3/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BbQECJto2Tkm6jb7aAHnwrg%3D%3D" target="_blank" rel="noreferrer">
          <FaLinkedinIn />
        </a>

        <a href="https://github.com" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="https://x.com" target="_blank" rel="noreferrer">
          <FaXTwitter />
        </a>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Archit. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;