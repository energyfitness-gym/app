import { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Training", hash: "facilities" },
  { label: "Gallery", hash: "gallery" },
  { label: "Contact", hash: "contact" },
];

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const homeLink = (hash) => `/#${hash}`;

  return (
    <header className={`site-header ${isScrolled || isOpen ? "is-scrolled" : ""}`}>
      <div className="shell nav-shell">
        <Link to="/" className="brand" aria-label="Energy Fitness Gym home">
          <img src="/energy-logo.png" alt="Energy Fitness Gym" />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.hash} to={homeLink(item.hash)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/plans" className="button button-small nav-cta">
          Join now <FiArrowUpRight aria-hidden="true" />
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <div className={`mobile-menu ${isOpen ? "is-open" : ""}`}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link key={item.hash} to={homeLink(item.hash)}>
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
          <Link to="/plans" className="button">
            View membership <FiArrowUpRight />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
