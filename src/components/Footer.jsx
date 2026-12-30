import { RiGithubLine, RiInstagramLine, RiLinkedinBoxLine } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-wrapper">

        <div className="footer-title">
          <h1>Rishabh Kharwar</h1>
        </div>

        <div className="footer-main">

          <div className="footer-about">
            <p>
              A web developer building thoughtful web experiences,
              digital products, and interactive interfaces.
              Working across both design and development.
            </p>
          </div>


          <div className="footer-column">
            <span>Sections</span>

            <a href="#work">Selected Works</a>
            <a href="#stack">The Stack</a>
            <a href="#contact">Contact</a>
          </div>


          <div className="footer-column">
            <span>The Desk</span>

            <p>India</p>
            <p>IST · Remote-first</p>

            <a href="mailto:rixhabhk@gmail.com">
              rixhabhk@gmail.com
            </a>
          </div>


          <div className="footer-column">
            <span>Wire Services</span>

            <a href="https://github.com/Rixhabh-k" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/rishabh-kharwar-dev/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://instagram.com/rixhabh.json" target="_blank" rel="noreferrer">Instagram</a>
          </div>

        </div>


        <div className="footer-stamp">
          {/* Roughens the stamp's edges so it reads as worn ink */}
          <svg width="0" height="0" aria-hidden="true">
            <filter id="footer-stamp-ink" x="-5%" y="-15%" width="110%" height="130%">
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
          <span>CASE CLOSED</span>
        </div>


        <div className="footer-bottom">

          <p>
            © 2026 RISHABH KHARWAR · ALL RIGHTS RESERVED ·
            PRINTED IN INDIA
          </p>

          <div className="footer-socials">

            <a href="https://github.com/Rixhabh-k" aria-label="GitHub">
              <RiGithubLine aria-hidden="true" />
            </a>

            <a href="https://www.linkedin.com/in/rishabh-kharwar-dev/" aria-label="LinkedIn">
              <RiLinkedinBoxLine aria-hidden="true" />
            </a>

            <a href="https://instagram.com/rixhabh.json" target="_blank" rel="noreferrer" aria-label="Instagram">
              <RiInstagramLine aria-hidden="true" />
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;