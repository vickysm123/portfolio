import { Phone } from "lucide-react";
import "./CallButton.css";

function CallButton() {
  return (
    <a
      href="tel:+919655779830"
      className="call-button"
      aria-label="Call Vivek"
    >
      <Phone size={22} />
    </a>
  );
}

export default CallButton;