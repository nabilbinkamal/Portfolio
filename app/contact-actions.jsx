import { FIVERR_URL, WHATSAPP_URL } from './data';

export default function ContactActions() {
  return (
    <div className="contact-actions">
      <a
        className="button-primary"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Message on WhatsApp
      </a>
      <a
        className="button-secondary"
        href={FIVERR_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Hire me on Fiverr
      </a>
    </div>
  );
}
