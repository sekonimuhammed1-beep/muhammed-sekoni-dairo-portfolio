import Section from "./Section.jsx";
import Icon from "./Icon.jsx";
import { skillGroups } from "../config/site.js";

const disciplineIcon = {
  "Software Development": "code",
  "Frontend Development": "layers",
  "UI/UX and Product Development": "pen",
  "Artificial Intelligence": "spark",
  Cybersecurity: "shield",
  "Software Quality Assurance": "bug",
  "Technical Research": "flask",
};

export default function Skills() {
  return (
    <Section id="skills" title="Skills, and what I'm still learning" intro="I separate what I use today from what I'm learning, so you can see where I actually am.">
      <div className="skills">
        {skillGroups.map((g) => (
          <article key={g.id} className={`skillcard skillcard--${g.id}`}>
            <h3>{g.title}</h3>
            <p className="skillcard__text">{g.text}</p>
            <ul className="tech">
              {g.tech.map((t) => (
                <li key={t.name} className="tech__item">
                  <Icon name={t.icon} size={22} />
                  <span>{t.name}</span>
                  {t.note && <em>{t.note}</em>}
                </li>
              ))}
            </ul>
            <ul className="disc">
              {g.disciplines.map((d) => (
                <li key={d}>
                  <Icon name={disciplineIcon[d] || "code"} size={18} />
                  {d}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
