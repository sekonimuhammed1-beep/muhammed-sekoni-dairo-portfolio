import Icon from "./Icon.jsx";
import { links, profile } from "../config/site.js";

const socials = [
  { label: "LinkedIn", href: links.linkedin, icon: "linkedin" },
  { label: "GitHub", href: links.github, icon: "github" },
  { label: "X", href: links.x, icon: "x" },
];

function Orbit({ layer }) {
  // Echoes the orbit ring in the FAGGIN logo. The back layer sits behind the portrait,
  // the front layer (lower half only) crosses in front of it.
  const gid = `ringGrad-${layer}`;
  return (
    <svg className={`orbit orbit--${layer}`} viewBox="0 0 520 540" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="0.35" stopColor="var(--accent)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--accent-soft)" stopOpacity="1" />
        </linearGradient>
        <clipPath id={`front-${layer}`}>
          <rect x="-200" y="270" width="920" height="400" />
        </clipPath>
      </defs>
      <g className="orbit__tilt" clipPath={layer === "front" ? `url(#front-${layer})` : undefined}>
        <ellipse className="orbit__ring" pathLength="1" cx="260" cy="270" rx="262" ry="84" fill="none" stroke={`url(#${gid})`} strokeWidth="3" />
      </g>
      {layer === "front" && <path className="orbit__star" d="M468 398 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container hero__grid">
        <div className="hero__portrait">
          <Orbit layer="back" />
          <div className="portrait">
            <img src={profile.photo} alt={profile.photoAlt} width="800" height="999" fetchpriority="high" decoding="async" />
          </div>
          <Orbit layer="front" />
        </div>

        <div className="hero__copy">
          <p className="hero__name">{profile.name}</p>
          <h1 id="hero-title" className="hero__title">{profile.heroTitle}</h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#projects">View my work</a>
            <a className="btn btn--ghost" href="#contact">Let&rsquo;s connect</a>
          </div>
          <ul className="hero__social" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a className="icon-btn icon-btn--lg" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                  <Icon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
