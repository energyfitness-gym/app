import FacilitiesCard from "./FacilitiesCard";

const facilities = [
  {
    title: "Strength",
    description: "Free weights, racks, and machines for progressive training.",
    image: "/strength.jpeg",
  },
  {
    title: "Cardio",
    description: "High-performance equipment for endurance and conditioning.",
    image: "/cardio.webp",
  },
  {
    title: "CrossFit",
    description: "Functional training built around power, speed, and control.",
    image: "/crossfit.webp",
  },
  {
    title: "Deadlift",
    description: "Dedicated platforms for heavy, focused compound work.",
    image: "/deadlift.webp",
  },
  {
    title: "Yoga",
    description: "Mobility, balance, and recovery in a calmer training space.",
    image: "/yoga.webp",
  },
  {
    title: "Zumba",
    description: "High-energy coached classes that make cardio feel different.",
    image: "/zumba.webp",
  },
];

function Facilities() {
  return (
    <section id="facilities" className="section facilities-section">
      <div className="shell">
        <div className="section-heading light-heading">
          <div>
            <p className="eyebrow">
              <span />
              Train your way
            </p>
            <h2>One gym. Every kind of movement.</h2>
          </div>
          <p>
            Purpose-built zones give every session more focus, whether you are
            building strength, stamina, mobility, or all three.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <FacilitiesCard key={facility.title} {...facility} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Facilities;
