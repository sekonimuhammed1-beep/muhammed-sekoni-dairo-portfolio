import Section from "./Section.jsx";
import Icon from "./Icon.jsx";
import { founder, projects } from "../config/site.js";

export default function Founder() {
  const products = projects.filter((p) => p.id !== "faggin");
  return (
    <Section id="founder" title="Founder of FAGGIN">
      <div className="founder">
        <div className="founder__logo">
          <img src={founder.logo} alt={founder.logoAlt} loading="lazy" decoding="async" width="587" height="510" />
        </div>
        <div className="founder__copy">
          <p className="founder__role">{founder.role}</p>
          <p>{founder.description}</p>
          <p>{founder.vision}</p>
          <ul className="founder__products">
            {products.map((p) => (
              <li key={p.id}>
                <strong>{p.name}</strong>
                <span>{p.kind}, {p.status.toLowerCase()}</span>
              </li>
            ))}
          </ul>
          {founder.website && (
            <a className="btn btn--primary" href={founder.website} target="_blank" rel="noopener noreferrer">
              Visit FAGGIN <Icon name="external" size={16} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
