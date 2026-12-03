"use client";

import { useState } from "react";

// Sends through FormSubmit (formsubmit.co) to Rayhan's inbox. The first message ever sent
// triggers a one-time activation email from FormSubmit that Rayhan must confirm.
const ENDPOINT = "https://formsubmit.co/ajax/rayhanmirja.official@gmail.com";

const fields = {
  name: "Write your name.",
  email: "Write an email address with an @, like name@company.com.",
  message: "Tell me a little about the video you need.",
};

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const next = {};
    if (!data.name?.trim()) next.name = fields.name;
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) next.email = fields.email;
    if (!data.message?.trim()) next.message = fields.message;
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    if (data._honey) return;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `Portfolio enquiry: ${data.need || "project"}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && String(json.success) === "true") {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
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
    <form className="form" onSubmit={onSubmit} noValidate>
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
          {status === "failed" && <>That didn't go through. Please email me at <a href="mailto:rayhanmirja.official@gmail.com">rayhanmirja.official@gmail.com</a>.</>}
        </p>
      </div>
    </form>
  );
}
