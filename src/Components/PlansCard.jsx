import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import PropTypes from "prop-types";

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(true), { once: true });
      existingScript.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

function PlansCard({ months, price, popular = false }) {
  const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID;

  const handlePayment = async () => {
    const isCheckoutReady = await loadRazorpay();

    if (!isCheckoutReady || !razorpayKeyId) {
      window.alert("Online payment is temporarily unavailable. Please contact the gym.");
      return;
    }

    const checkout = new window.Razorpay({
      key: razorpayKeyId,
      amount: price * 100,
      currency: "INR",
      name: "Energy Fitness Gym",
      description: `${months}-month membership`,
      handler: ({ razorpay_payment_id: paymentId }) => {
        window.alert(`Payment successful. Payment ID: ${paymentId}`);
      },
      notes: { plan_duration: `${months} months` },
      theme: { color: "#464b50" },
    });

    checkout.on("payment.failed", ({ error }) => {
      window.alert(`Payment failed: ${error.description}`);
    });
    checkout.open();
  };

  return (
    <article className={`plan-card ${popular ? "is-popular" : ""}`}>
      {popular && <span className="popular-label">Most popular</span>}
      <p className="plan-name">{months} month{months > 1 ? "s" : ""}</p>
      <div className="plan-price">
        <span>₹</span>
        <strong>{price.toLocaleString("en-IN")}</strong>
      </div>
      <p className="plan-note">
        {months === 1 ? "A flexible start with no long commitment." : "One payment. Full access. No hidden charges."}
      </p>
      <ul>
        <li><FiCheck /> Full gym floor access</li>
        <li><FiCheck /> Unlimited group classes</li>
        <li><FiCheck /> Initial coach assessment</li>
      </ul>
      <button type="button" className="plan-button" onClick={handlePayment}>
        Choose plan <FiArrowUpRight />
      </button>
    </article>
  );
}

export default PlansCard;

PlansCard.propTypes = {
  months: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
  popular: PropTypes.bool,
};
