import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import ownerPortrait from "../assets/pics/owner-portrait.webp";

const benefits = [
  "Modern strength and cardio floor",
  "Personal coaching and technique support",
  "Diet and weight-loss support available",
];

const stats = [
  { value: "10+", label: "Expert coaches" },
  { value: "06", label: "Training zones" },
  { value: "7/7", label: "Days open" },
];

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow dark">
            <span />
            More than a gym
          </p>
          <h2>Built for people who want real progress.</h2>
        </div>

        <div className="about-layout">
          <div className="about-visual">
            <img
              src={ownerPortrait}
              alt="Energy Fitness gym owner"
              loading="lazy"
            />
            <div className="image-badge">
              <strong>01</strong>
              <span>Community.<br />Coaching.<br />Consistency.</span>
            </div>
          </div>

          <div className="about-copy">
            <p className="lead">
              Energy Fitness is your fitness family: a focused training
              community where beginners and experienced athletes get the
              equipment, coaching, and support to train with confidence.
            </p>
            <p>
              From strength and conditioning to cardio, yoga, Zumba, and
              CrossFit, every zone is designed to make your sessions efficient,
              challenging, and worth showing up for.
            </p>

            <ul className="check-list">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <FiCheck aria-hidden="true" /> {benefit}
                </li>
              ))}
            </ul>

            <Link to="/plans" className="text-link dark-link">
              Find your membership <FiArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="stats-grid" aria-label="Gym statistics">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
