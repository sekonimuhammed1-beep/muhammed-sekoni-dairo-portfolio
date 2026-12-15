import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import { Cover, StatusBadge } from "./parts.jsx";

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!project && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  const p = project;
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {p && (
        <div className="dialog__panel">
          <button type="button" className="icon-btn dialog__close" onClick={onClose} aria-label="Close project details">
            <Icon name="close" />
          </button>
          <Cover project={p} large />
          <div className="dialog__body">
            <div className="project__meta">
              <StatusBadge status={p.status} />
              <span className="project__role">{p.role}</span>
            </div>
            <h3 id="dialog-title">{p.name}</h3>
            <p className="dialog__kind">{p.kind}</p>

            <h4>Overview</h4>
            <p>{p.overview}</p>
            <h4>The problem</h4>
            <p>{p.problem}</p>
            <h4>The solution</h4>
            <p>{p.solution}</p>
            <h4>Key features</h4>
            <ul className="dialog__list">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h4>Technology</h4>
            {p.stack.length ? (
              <ul className="chips">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Technology stack to be announced.</p>
            )}
            <h4>Development status</h4>
            <p>{p.statusNote}</p>

            {(p.link || p.repo) && (
              <div className="project__actions">
                {p.link && (
                  <a className="btn btn--primary btn--sm" href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.linkLabel} <Icon name="external" size={15} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {p.repo && (
                  <a className="btn btn--ghost btn--sm" href={p.repo} target="_blank" rel="noopener noreferrer">
                    GitHub repository <Icon name="github" size={15} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
