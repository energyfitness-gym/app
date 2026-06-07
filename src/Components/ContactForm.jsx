import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight } from "react-icons/fi";

const initialForm = { name: "", number: "", email: "", message: "" };

function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = ({ target }) => {
    setFormData((current) => ({ ...current, [target.name]: target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        "service_zgmgf6t",
        "template_sk7jfhp",
        formData,
        "sBlwT0PMZLc1gfpCa",
      );
      setFormData(initialForm);
      setStatus("sent");
    } catch (error) {
      console.error("Unable to send enquiry", error);
      setStatus("error");
    }
  };

  return (
    <section className="section enquiry-section">
      <div className="shell enquiry-layout">
        <div className="section-heading">
          <p className="eyebrow dark">
            <span />
            Talk to the team
          </p>
          <h2>Not sure which plan fits?</h2>
          <p>Tell us what you are working toward and we will help you start well.</p>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            <span>Phone</span>
            <input
              type="tel"
              name="number"
              value={formData.number}
              onChange={handleChange}
              required
            />
          </label>
          <label className="field-wide">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="field-wide">
            <span>Your goal</span>
            <textarea
              name="message"
              rows="3"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </label>
          <div className="form-footer field-wide">
            <p role="status">
              {status === "sent" && "Thanks. We will get back to you shortly."}
              {status === "error" && "The message could not be sent. Please call or WhatsApp us."}
            </p>
            <button className="button" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send enquiry"} <FiArrowUpRight />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
