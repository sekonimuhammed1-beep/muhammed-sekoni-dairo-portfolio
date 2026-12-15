import Section from "./Section.jsx";
import { about } from "../config/site.js";

export default function About() {
  return (
    <Section id="about" title={about.title}>
      <div className="prose">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
