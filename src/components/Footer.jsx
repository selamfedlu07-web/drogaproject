import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* DROGA CONSULTING Section */}
          <div className="footer-section">
            <h3 className="footer-section-title">DROGA CONSULTING</h3>
            <p className="footer-description">
              At Droga Consulting, we believe that every challenge presents an opportunity for growth. Our mission is to empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
            </p>
          </div>

          {/* Horizontal Divider */}
          <div className="footer-divider"></div>

          {/* Links Section */}
          <div className="footer-section">
            <h3 className="footer-section-title">Links</h3>
            <ul className="footer-links">
              <li className="footer-link-item">
                <a href="/" className="footer-link">Home</a>
              </li>
              <li className="footer-link-item">
                <a href="/about" className="footer-link">About us</a>
              </li>
              <li className="footer-link-item">
                <a href="/services" className="footer-link">Service</a>
              </li>
              <li className="footer-link-item">
                <a href="/careers" className="footer-link">Career</a>
              </li>
              <li className="footer-link-item">
                <a href="/media" className="footer-link">Media</a>
              </li>
              <li className="footer-link-item">
                <a href="/contact" className="footer-link">Contact us</a>
              </li>
            </ul>
          </div>

          {/* Address Section */}
          <div className="footer-section">
            <h3 className="footer-section-title">Address</h3>
            <div className="footer-address">
              <p className="address-line">Kihros, Sub City, Afework Building</p>
              <p className="address-line">Addis Ababa, Ethiopia</p>
              <p className="address-line">info@drogaconsulting.com</p>
              <p className="address-line">+251 969464697</p>
              <p className="address-line">+251 908048404</p>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="footer-section">
            <h3 className="footer-section-title">Social Media</h3>
            <p className="social-media-text">Social Media</p>
            <div className="social-icons">
              <div className="social-icon">f</div> {/* Facebook */}
              <div className="social-icon">t</div> {/* Twitter */}
              <div className="social-icon">in</div> {/* LinkedIn */}
              <div className="social-icon">ig</div> {/* Instagram */}
            </div>
          </div>
        </div>

        {/* Horizontal Line */}
        <div className="footer-horizontal-line"></div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p className="copyright-text">
            Powered By Droga Consulting @ 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;