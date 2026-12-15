import { founder } from "../config/site.js";

export function Cover({ project, large }) {
  if (project.cover === "logo") {
    return (
      <div className={`cover cover--logo${large ? " cover--large" : ""}`}>
        <img src={founder.logo} alt={project.coverAlt} loading="lazy" decoding="async" width="587" height="510" />
      </div>
    );
  }
  if (project.cover) {
    return (
      <div className={`cover${large ? " cover--large" : ""}`}>
        <img src={project.cover} alt={project.coverAlt} loading="lazy" decoding="async" width="800" height="500" />
      </div>
    );
  }
  // Designed placeholder: clearly not a real screenshot.
  return (
    <div className={`cover cover--ph${large ? " cover--large" : ""}`} role="img" aria-label={`${project.coverAlt} (screenshot to be added)`}>
      <div className="ph">
        <div className="ph__bar"><span /><span /><span /></div>
        <div className="ph__side"><span /><span /><span /></div>
        <div className="ph__main"><span className="w70" /><span className="w90" /><span className="w50" /></div>
      </div>
      <p className="ph__note">Screenshot coming soon</p>
    </div>
  );
}

export function StatusBadge({ status }) {
  const tone = status === "In development" ? "dev" : "ok";
  return <span className={`badge badge--${tone}`}>{status}</span>;
}
