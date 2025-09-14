import React from "react";
import "./Footer.css"; // custom styles
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap Icons

function Footer() {
  return (
    <footer className="footer bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        <p className="mb-2">
          🎁 Get <strong>10% Off</strong> on your first order! | © 2025{" "}
          <span className="brand">Abhi Ruchulu</span>
        </p>

        {/* Social Links */}
        <div className="socials d-flex justify-content-center gap-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <i className="bi bi-facebook"></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <i className="bi bi-twitter"></i>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <i className="bi bi-youtube"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
