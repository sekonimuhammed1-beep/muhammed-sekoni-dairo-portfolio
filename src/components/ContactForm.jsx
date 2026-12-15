import { useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { links } from "../config/site.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  const name = v.name.trim();
  if (!name) e.name = "Enter your full name.";
  else if (name.length < 2) e.name = "Your name must be at least 2 characters.";
  else if (name.length > 80) e.name = "Keep your name under 80 characters.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  const subject = v.subject.trim();
  if (!subject) e.subject = "Enter a subject.";
  else if (subject.length < 3) e.subject = "The subject must be at least 3 characters.";
  else if (subject.length > 120) e.subject = "Keep the subject under 120 characters.";
  const message = v.message.trim();
  if (!message) e.message = "Write a message.";
  else if (message.length < 10) e.message = "Your message must be at least 10 characters.";
  else if (message.length > 3000) e.message = "Keep your message under 3000 characters.";
  return e;
}

const empty = { name: "", email: "", subject: "", message: "", company_website: "" };

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef(null);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function onSubmit(ev) {
    ev.preventDefault();
    if (state === "sending") return;
    const found = validate(values);
    setErrors(found);
    const firstBad = ["name", "email", "subject", "message"].find((k) => found[k]);
    if (firstBad) {
      formRef.current?.elements[firstBad]?.focus();
      return;
    }
    setState("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          company_website: values.company_website,
          elapsed: Date.now() - startedAt.current,
        }),
      });
      let data = {};
      try {
        data = await res.json();
      } catch (e) {
        /* non-JSON response */
      }
      if (res.ok && data.ok) {
        setState("success");
        setValues(empty);
        return;
      }
      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setState("idle");
        return;
      }
      setServerMsg(data.message || "Your message could not be sent.");
      setState("error");
    } catch (err) {
      setServerMsg("Couldn't reach the server. Check your connection and try again.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="form form--done" role="status">
        <span className="form__tick"><Icon name="check" size={22} /></span>
        <h3>Message sent</h3>
        <p>Thank you. I'll reply to the email address you gave as soon as I can.</p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setState("idle"); startedAt.current = Date.now(); }}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (id, label, props = {}, Tag = "input") => (
    <div className={`field${errors[id] ? " field--bad" : ""}`}>
      <label htmlFor={`f-${id}`}>{label}</label>
      <Tag
        id={`f-${id}`}
        name={id}
        value={values[id]}
        onChange={set(id)}
        aria-invalid={errors[id] ? "true" : undefined}
        aria-describedby={errors[id] ? `e-${id}` : undefined}
        disabled={state === "sending"}
        {...props}
      />
      {errors[id] && <p id={`e-${id}`} className="field__error">{errors[id]}</p>}
    </div>
  );

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-label="Contact form">
      <div className="form__row">
        {field("name", "Full name", { type: "text", autoComplete: "name" })}
        {field("email", "Email address", { type: "email", autoComplete: "email", inputMode: "email" })}
      </div>
      {field("subject", "Subject", { type: "text" })}
      {field("message", "Message", { rows: 6 }, "textarea")}

      {/* Spam trap: hidden from people, filled in by bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company_website">Leave this field empty</label>
        <input id="f-company_website" name="company_website" tabIndex={-1} autoComplete="off" value={values.company_website} onChange={set("company_website")} />
      </div>

      {state === "error" && (
        <p className="form__error" role="alert">
          {serverMsg} You can also email me at <a href={`mailto:${links.email}`}>{links.email}</a>.
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={state === "sending"} aria-busy={state === "sending"}>
        {state === "sending" ? (<><span className="spinner" aria-hidden="true" /> Sending…</>) : "Send message"}
      </button>
    </form>
  );
}
