import Icon from "./Icon.jsx";
import { links, profile } from "../config/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <p>&copy; {new Date().getFullYear()} {profile.name}. Founder of FAGGIN.</p>
        <ul className="footer__social" aria-label="Social profiles">
          {[["LinkedIn", links.linkedin, "linkedin"], ["GitHub", links.github, "github"], ["X", links.x, "x"], ["WhatsApp", links.whatsappUrl, "whatsapp"]].map(([l, h, i]) => (
            <li key={l}>
              <a className="icon-btn" href={h} target="_blank" rel="noopener noreferrer" aria-label={`${l} (opens in a new tab)`}>
                <Icon name={i} size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
