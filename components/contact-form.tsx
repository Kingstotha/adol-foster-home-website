"use client";

import { FormEvent, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

/* ------------------------------------------------------------------ */
/*  EMAILJS CONFIGURATION                                             */
/* ------------------------------------------------------------------ */
const EMAILJS_SERVICE_ID = "service_ldkopqg";
const EMAILJS_TEMPLATE_ID = "template_dz58hgr";
const EMAILJS_PUBLIC_KEY = "5CI86ngsKD1NtRf2D";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    const form = formRef.current;
    const data = new FormData(form);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.get("from_name") as string,
          from_email: data.get("from_email") as string,
          phone: data.get("phone") as string,
          message: data.get("message") as string,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  }

  const isSending = status === "sending";

  return (
    <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="from_name">Name</label>
          <input
            id="from_name"
            name="from_name"
            type="text"
            placeholder="Your full name"
            required
            disabled={isSending}
          />
        </div>
        <div className="field">
          <label htmlFor="from_email">Email</label>
          <input
            id="from_email"
            name="from_email"
            type="email"
            placeholder="you@example.com"
            required
            disabled={isSending}
          />
        </div>
      </div>

      <div className="field-grid">
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="813-252-5559"
            disabled={isSending}
          />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us how we can help."
            rows={5}
            required
            disabled={isSending}
          />
        </div>
      </div>

      <div className="form-meta">
        <p className="helper-text">
          We&rsquo;ll get back to you as soon as we can.
        </p>
        <button
          className="button button-solid"
          type="submit"
          disabled={isSending}
        >
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </div>

      {status === "success" && (
        <p className="status-message status-success" aria-live="polite">
          Message sent! We&rsquo;ll be in touch soon.
        </p>
      )}
      {status === "error" && (
        <p className="status-message status-error" aria-live="polite">
          Something went wrong. Please try calling us at 813-252-5559 or
          emailing ADOLFOSTERHOME@GMAIL.COM directly.
        </p>
      )}
    </form>
  );
}
