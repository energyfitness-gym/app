import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Training", href: "/#facilities" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Membership", href: "/plans" },
];

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="shell">
        <div className="footer-cta">
          <div>
            <p className="eyebrow">
              <span />
              Your move
            </p>
            <h2>Ready to train differently?</h2>
          </div>
          <Link to="/plans" className="button button-light">
            Join Energy Fitness <FiArrowUpRight />
          </Link>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/energy-logo.png" alt="Energy Fitness Gym" loading="lazy" />
            <p>A stronger body starts with a place you want to return to.</p>
          </div>

          <div>
            <p className="footer-title">Explore</p>
            <nav className="footer-links" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link key={link.label} to={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="footer-title">Visit us</p>
            <address className="contact-list">
              <p>
                <FiMapPin />
                S.B. Plaza, Malapuram Chauraha, Jal Nigam Road, Lucknow,
                Uttar Pradesh 226003
              </p>
              <a href="tel:+917566836442">
                <FiPhone /> +91 75668 36442
              </a>
              <a href="mailto:info@efgym.com">
                <FiMail /> info@efgym.com
              </a>
              <a
                href="https://www.instagram.com/energyfitnesslucknow?igsh=YXp6bTNpYjNjazFn"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram /> @energyfitnesslucknow
              </a>
            </address>
          </div>

          <div>
            <p className="footer-title">Hours</p>
            <div className="hours">
              <p><span>Mon - Sat</span><strong>5 AM - 11 PM</strong></p>
              <p><span>Sunday</span><strong>6 AM - 10 PM</strong></p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Energy Fitness Gym.</p>
          <div className="social-links">
            <a
              href="https://www.instagram.com/energyfitnesslucknow?igsh=YXp6bTNpYjNjazFn"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
