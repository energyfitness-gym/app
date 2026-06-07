import { FiArrowLeft, FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import ContactForm from "./ContactForm";
import Footer from "./Footer1";
import PlansCard from "./PlansCard";

const plans = [
  { months: 1, price: 2500 },
  { months: 3, price: 5500, popular: true },
  { months: 6, price: 8500 },
  { months: 12, price: 13000 },
];

function Plans() {
  return (
    <div className="plans-page">
      <section className="plans-hero">
        <div className="plans-backdrop" aria-hidden="true" />
        <div className="shell plans-intro">
          <Link to="/" className="back-link">
            <FiArrowLeft /> Back to home
          </Link>
          <p className="eyebrow">
            <span />
            Membership
          </p>
          <h1>Choose the pace.<br />We&apos;ll help with the progress.</h1>
          <p>
            Every membership includes complete gym access, group classes, and
            support from our training team.
          </p>
        </div>
      </section>

      <section className="section pricing-section">
        <div className="shell">
          <div className="plan-benefits">
            {["All training zones", "Unlimited group classes", "Coach onboarding"].map((item) => (
              <span key={item}><FiCheck /> {item}</span>
            ))}
          </div>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <PlansCard key={plan.months} {...plan} />
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
}

export default Plans;
