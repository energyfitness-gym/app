import { FaWhatsapp } from "react-icons/fa";

function WhatsappBtn() {
  return (
    <a
      href="https://wa.me/917566836442?text=Hi%20Energy%20Fitness!%20I%20would%20like%20to%20know%20more%20about%20membership."
      target="_blank"
      rel="noreferrer"
      className="whatsapp-button"
      aria-label="Chat with Energy Fitness on WhatsApp"
    >
      <FaWhatsapp />
      <span>Chat with us</span>
    </a>
  );
}

export default WhatsappBtn;
