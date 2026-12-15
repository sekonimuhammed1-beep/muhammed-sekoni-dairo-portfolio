import Icon from "./Icon.jsx";
import { useScrolled } from "./hooks.js";

export default function BackToTop() {
  const show = useScrolled(700);
  const go = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("home")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" className={`totop${show ? " totop--show" : ""}`} onClick={go} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <Icon name="up" />
    </button>
  );
}
