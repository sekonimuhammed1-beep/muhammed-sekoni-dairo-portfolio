import { useRef, useState } from "react";
import Section from "./Section.jsx";
import ProjectDialog from "./ProjectDialog.jsx";
import Icon from "./Icon.jsx";
import { Cover, StatusBadge } from "./parts.jsx";
import { projects } from "../config/site.js";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const lastTrigger = useRef(null);

  const open = (p, e) => {
    lastTrigger.current = e.currentTarget;
    setSelected(p);
  };
  const close = () => {
    setSelected(null);
    lastTrigger.current?.focus();
  };

  return (
    <Section id="projects" title="Featured projects" intro="What I'm building, with honest status labels. Select a project for the full detail.">
      <div className="projects">
        {projects.map((p, i) => (
          <article key={p.id} className={`project${i === 0 ? " project--lead" : ""}`}>
            <Cover project={p} />
            <div className="project__body">
              <div className="project__meta">
                <StatusBadge status={p.status} />
                <span className="project__role">{p.role}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              {p.stack.length > 0 && (
                <ul className="chips" aria-label={`${p.name} technologies`}>
                  {p.stack.slice(0, 5).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              <div className="project__actions">
                <button type="button" className="btn btn--primary btn--sm" onClick={(e) => open(p, e)} aria-haspopup="dialog">
                  View project
                </button>
                {p.link && (
                  <a className="btn btn--ghost btn--sm" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.linkLabel} <Icon name="external" size={15} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {p.repo && (
                  <a className="btn btn--ghost btn--sm" href={p.repo} target="_blank" rel="noopener noreferrer">
                    GitHub <Icon name="github" size={15} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <ProjectDialog project={selected} onClose={close} />
    </Section>
  );
}
