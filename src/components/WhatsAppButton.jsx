
import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const phoneNumber = "254711794957";

  const message =
    "Hello MUKI SACCO. I am visiting your website and would like assistance. Please help me.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="muki-whatsapp-container">

      <a
        href={whatsappURL}
        className="muki-whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MUKI SACCO on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle
          className="whatsapp-icon"
          size={30}
          strokeWidth={2}
        />
      </a>

    </div>
  );
}
