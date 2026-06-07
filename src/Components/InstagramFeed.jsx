import { useEffect, useRef } from "react";
import { FaInstagram } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const instagramUrl =
  "https://www.instagram.com/energyfitnesslucknow?igsh=YXp6bTNpYjNjazFn";

function InstagramFeed() {
  const sectionRef = useRef(null);
  const widgetId = import.meta.env.VITE_INSTAGRAM_WIDGET_ID?.trim();

  useEffect(() => {
    if (!widgetId || !sectionRef.current) return undefined;

    const loadWidget = () => {
      if (document.querySelector('script[data-energy-instagram-widget="true"]')) {
        return;
      }

      const script = document.createElement("script");
      script.src = "https://static.elfsight.com/platform/platform.js";
      script.async = true;
      script.dataset.energyInstagramWidget = "true";
      document.body.appendChild(script);
    };

    if (!("IntersectionObserver" in window)) {
      loadWidget();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadWidget();
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [widgetId]);

  return (
    <section
      id="instagram"
      ref={sectionRef}
      className="section instagram-section"
      aria-labelledby="instagram-heading"
    >
      <div className="shell">
        <div className="instagram-header">
          <div>
            <p className="eyebrow">
              <span />
              Follow the energy
            </p>
            <h2 id="instagram-heading">Training. Community. Progress.</h2>
          </div>
          <a
            className="button"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram /> Follow on Instagram <FiArrowUpRight />
          </a>
        </div>

        {widgetId ? (
          <div className="instagram-widget-shell">
            <div
              className={`elfsight-app-${widgetId}`}
              data-elfsight-app-lazy
              aria-label="Latest posts from Energy Fitness on Instagram"
            />
          </div>
        ) : (
          <a
            className="instagram-fallback"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram aria-hidden="true" />
            <div>
              <span>Latest updates from the gym floor</span>
              <strong>@energyfitnesslucknow</strong>
              <p>
                Personal coaching, diet and weight-loss support, member
                progress, and daily training energy.
              </p>
            </div>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}

export default InstagramFeed;
