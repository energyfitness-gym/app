import { FiArrowUpRight } from "react-icons/fi";
import PropTypes from "prop-types";

function FacilitiesCard({ image, title, description, index }) {
  return (
    <article className="facility-card">
      <img src={image} alt={`${title} training area`} loading="lazy" />
      <div className="facility-overlay" />
      <span className="facility-number">{String(index).padStart(2, "0")}</span>
      <div className="facility-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <FiArrowUpRight className="facility-icon" aria-hidden="true" />
    </article>
  );
}

export default FacilitiesCard;

FacilitiesCard.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
};
