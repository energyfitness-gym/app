import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import ownerDiscipline from "../assets/pics/owner-discipline.webp";
import ownerStrength from "../assets/pics/owner-strength.webp";
import ownerTraining from "../assets/pics/owner-training.webp";

function OwnerStory() {
  return (
    <section className="section owner-section" aria-labelledby="owner-heading">
      <div className="shell owner-layout">
        <div className="owner-copy">
          <p className="eyebrow">
            <span />
            Founder-led fitness
          </p>
          <h2 id="owner-heading">The standard starts with discipline.</h2>
          <p className="owner-lead">
            Energy Fitness is built around a simple idea: the people leading
            the room should live the standard they ask others to follow.
          </p>
          <p>
            Every training zone, class, and coaching conversation is shaped by
            hands-on experience. This is a gym created from the floor up, with
            consistency, technique, and real effort at its core.
          </p>
          <Link to="/plans" className="text-link">
            Train with the team <FiArrowUpRight />
          </Link>
        </div>

        <div className="owner-collage" aria-label="Energy Fitness owner training">
          <figure className="owner-photo owner-photo-main">
            <img
              src={ownerTraining}
              alt="Energy Fitness owner training with battle ropes"
              loading="lazy"
            />
            <figcaption>Lead by example</figcaption>
          </figure>
          <figure className="owner-photo owner-photo-top">
            <img src={ownerDiscipline} alt="Energy Fitness owner on the gym floor" loading="lazy" />
          </figure>
          <figure className="owner-photo owner-photo-bottom">
            <img src={ownerStrength} alt="Energy Fitness owner strength training" loading="lazy" />
          </figure>
          <div className="owner-mark" aria-hidden="true">
            <span>Built</span>
            <strong>Different</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OwnerStory;
