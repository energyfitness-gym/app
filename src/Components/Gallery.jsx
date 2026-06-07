import { FiPlay } from "react-icons/fi";
import SlidingGallery from "./SlidingGallery";
import gymTour from "../assets/video/gym-tour-wide.mp4";
import gymTourPoster from "../assets/video/gym-tour-wide-poster.webp";

function Gallery() {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="shell">
        <div className="section-heading gallery-heading">
          <div>
            <p className="eyebrow dark">
              <span />
              Inside Energy
            </p>
            <h2>See where the work happens.</h2>
          </div>
          <p>
            A clean, energetic training floor with room to move and coaches
            close enough to help.
          </p>
        </div>

        <div className="tour-showcase">
          <div className="tour-copy">
            <span className="tour-index">01 / The space</span>
            <h3>Walk through Energy Fitness.</h3>
            <p>
              Step inside the real training floor and see the equipment,
              lighting, and atmosphere before your first session.
            </p>
            <div className="tour-meta">
              <span><strong>22 sec</strong> full tour</span>
              <span><strong>1080p</strong> high definition</span>
            </div>
          </div>

          <div className="tour-frame">
            <video
              className="tour-video-main"
              poster={gymTourPoster}
              controls
              playsInline
              preload="metadata"
            >
              <source src={gymTour} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
            <div className="tour-label">
              <FiPlay /> Gym tour
            </div>
            <span className="tour-frame-line" aria-hidden="true" />
          </div>

          <p className="tour-side-note">
            Real space.<br />
            Real equipment.<br />
            Your next session.
          </p>
        </div>

        <SlidingGallery />
      </div>
    </section>
  );
}

export default Gallery;
