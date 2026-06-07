import { FiArrowDown, FiArrowUpRight, FiPlay } from "react-icons/fi";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section id="home" className="hero">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="shell hero-content">
        <div className="hero-copy reveal">
          <p className="eyebrow">
            <span />
            Your fitness family in Lucknow
          </p>
          <h1>
            Build your
            <span> strongest self.</span>
          </h1>
          <p className="hero-intro">
            More than a gym: a community built around strength, expert
            coaching, and the support to keep moving forward.
          </p>
          <div className="hero-actions">
            <Link to="/plans" className="button">
              Start training <FiArrowUpRight />
            </Link>
            <a className="text-link" href="#gallery">
              <FiPlay /> Tour the gym
            </a>
          </div>
        </div>

        <aside className="hero-card reveal reveal-delay">
          <p>Open today</p>
          <strong>5:00 AM - 11:00 PM</strong>
          <div>
            <span>Balaganj, Lucknow</span>
            <span>7 days a week</span>
          </div>
        </aside>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <FiArrowDown />
      </a>
    </section>
  );
}

export default Home;
