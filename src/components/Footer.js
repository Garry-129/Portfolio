import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">

        <p>
          © {currentYear} Vinay Singh. All rights reserved.
        </p>

        <div className="social-links">

          <a
            href="https://www.linkedin.com/in/vinay-singh-182062351/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Garry-129"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

         <a href="mailto:vinay22102004@gmail.com?subject=Portfolio Contact&body=Hi Vinay,">
  📧 Email Me
</a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;