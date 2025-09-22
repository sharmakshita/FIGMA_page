import React from 'react';
import { FaFacebookF, FaTwitter } from 'react-icons/fa';
import './Footer.css'; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>E-Comm</h3>
          <p>
            Lovers shopping knowing the price tags are clearly visible gives
            them an idea about quality. Since the 1800s, when an unknown
            source started selling quality at low prices.
          </p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>Since the 1800s, when an unknown source started selling quality.</p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>
            E-Comm, 487B Marlow Road, Glasgow D04 8DQR
          </p>
        </div>

        <div className="footer-section">
          <h3>Information</h3>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2023 E-Comm. All rights reserved.</p>
        <div className="payment-icons">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Paypal_logo_2014.svg/220px-Paypal_logo_2014.svg.png" alt="Paypal" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Stripe_Logo.svg/600px-Stripe_Logo.svg.png" alt="Stripe" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
