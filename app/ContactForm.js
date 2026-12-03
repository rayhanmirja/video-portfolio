"use client";

import { useState } from "react";
import { checkAll, checkEmail, checkMessage, checkName } from "./validate";

// Posts to the site's own /api/contact, which forwards the message to Rayhan's inbox.
const ENDPOINT = "/api/contact";
const TO = "rayhanmirja.official@gmail.com";

const checks = { name: checkName, email: checkEmail, message: checkMessage };

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [draft, setDraft] = useState(null);

  // If the server can't send, the visitor can still send the same message from their own email app.
  const mailto = draft
    ? `mailto:${TO}?subject=${encodeURIComponent(`Portfolio enquiry: ${draft.need || "project"}`)}&body=${encodeURIComponent(
        `${draft.message}\n\nName: ${draft.name}\nWhat I need: ${draft.need || ""}${draft.budget ? `\nBudget: ${draft.budget}` : ""}`
      )}`
    : `mailto:${TO}`;

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const next = checkAll(data);
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    if (data._honey) return;
    setDraft(data);
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(25000),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
      } else if (json.error === "invalid" && json.fields) {
        setErrors(json.fields);
        setStatus("idle");
        form.querySelector(`[name="${Object.keys(json.fields)[0]}"]`)?.focus();
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  // Once a field has shown an error, check it again when the visitor leaves it.
  function onBlur(e) {
    const { name, value } = e.target;
    if (!errors[name] || !checks[name]) return;
    setErrors((prev) => {
      const next = { ...prev };
      const msg = checks[name](value);
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });
  }

  if (status === "sent") {
    return (
      <div className="form form--sent" role="status">
        <p className="form__done">Your message is in.</p>
        <p>I'll reply by email. If it's urgent, write to me at <a href="mailto:rayhanmirja.official@gmail.com">rayhanmirja.official@gmail.com</a>.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} onBlur={onBlur} noValidate>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-name">Name</label>
          <input id="f-name" name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="f-name-err" />
          {errors.name && <p className="field__error" id="f-name-err">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby="f-email-err" />
          {errors.email && <p className="field__error" id="f-email-err">{errors.email}</p>}
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-need">What you need</label>
          <select id="f-need" name="need" defaultValue="Launch video">
            <option>Launch video</option>
            <option>Social reel</option>
            <option>Monthly content</option>
            <option>Music video</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-budget">Budget (optional)</label>
          <input id="f-budget" name="budget" type="text" autoComplete="off" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-message">About the project</label>
        <textarea id="f-message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby="f-message-err" />
        {errors.message && <p className="field__error" id="f-message-err">{errors.message}</p>}
      </div>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__foot">
        <button className="btn btn--red" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p className="form__status" role="status">
          {status === "failed" && <>The form couldn't send it. Your message is still here, so you can send it from your own email app.</>}
        </p>
        {status === "failed" && (
          <a className="btn btn--line" href={mailto}>Open in my email app</a>
        )}
      </div>
    </form>
  );
}
