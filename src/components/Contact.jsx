import Section from "./Section.jsx";
import Icon from "./Icon.jsx";
import ContactForm from "./ContactForm.jsx";
import { links } from "../config/site.js";

const channels = [
  { label: "Email me", detail: links.email, href: `mailto:${links.email}`, icon: "mail" },
  { label: "Chat on WhatsApp", detail: "+234 903 665 3273", href: links.whatsappUrl, icon: "whatsapp", external: true },
  { label: "Connect on LinkedIn", detail: "Muhammed Sekoni-Dairo", href: links.linkedin, icon: "linkedin", external: true },
  { label: "Follow on X", detail: links.xHandle, href: links.x, icon: "x", external: true },
  { label: "Explore GitHub", detail: "sekonimuhammed1-beep", href: links.github, icon: "github", external: true },
];

export default function Contact() {
  return (
    <Section id="contact" title="Let's talk" intro="For collaboration, questions, or just to say hello. I read every message.">
      <div className="contact">
        <ul className="channels">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                className="channel"
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="channel__icon"><Icon name={c.icon} size={20} /></span>
                <span className="channel__text">
                  <strong>{c.label}</strong>
                  <span>{c.detail}</span>
                </span>
                {c.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </div>
    </Section>
  );
}
