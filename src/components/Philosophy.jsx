import { philosophy } from "../config/site.js";

export default function Philosophy() {
  return (
    <section className="philosophy" aria-label="Personal philosophy">
      <div className="container">
        <p className="philosophy__words">
          {philosophy.words.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </p>
        <div className="philosophy__text">
          {philosophy.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
