import Section from "./Section.jsx";
import { education, journey } from "../config/site.js";

export default function Journey() {
  return (
    <Section id="journey" title="The journey so far" intro="Only dates I can stand behind. More will be added as they happen.">
      <ol className="timeline">
        {journey.map((j) => (
          <li key={j.title} className="timeline__item">
            <span className="timeline__date">{j.date}</span>
            <div>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="education">
        <h3>Education and training</h3>
        <ul>
          {education.map((e) => (
            <li key={e.name}>
              <span className="education__name">{e.name}</span>
              <span className="education__detail">{e.detail}</span>
              <span className="badge badge--ok">{e.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
