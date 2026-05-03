"use client";

import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { FormEvent, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  EMAILJS CONFIGURATION                                             */
/* ------------------------------------------------------------------ */
const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "YOUR_SERVICE_ID",
  templateId:
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "YOUR_TEMPLATE_ID",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "YOUR_PUBLIC_KEY",
} as const;

// These names must match the EmailJS template variables exactly.
const EMAILJS_FIELD_NAMES = {
  fromName: "from_name",
  fromEmail: "from_email",
  phone: "phone",
  message: "message",
} as const;

const EMAILJS_PLACEHOLDERS = new Set([
  "YOUR_SERVICE_ID",
  "YOUR_TEMPLATE_ID",
  "YOUR_PUBLIC_KEY",
]);

type Status = "idle" | "sending" | "success" | "error";

function getFormValue(formData: FormData, fieldName: string) {
  return String(formData.get(fieldName) ?? "");
}

function hasPlaceholderConfig() {
  return (
    EMAILJS_PLACEHOLDERS.has(EMAILJS_CONFIG.serviceId) ||
    EMAILJS_PLACEHOLDERS.has(EMAILJS_CONFIG.templateId) ||
    EMAILJS_PLACEHOLDERS.has(EMAILJS_CONFIG.publicKey)
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    const form = formRef.current;
    const data = new FormData(form);
    const submittedFieldNames = Array.from(data.keys());
    const templateParams = {
      [EMAILJS_FIELD_NAMES.fromName]: getFormValue(
        data,
        EMAILJS_FIELD_NAMES.fromName,
      ),
      [EMAILJS_FIELD_NAMES.fromEmail]: getFormValue(
        data,
        EMAILJS_FIELD_NAMES.fromEmail,
      ),
      [EMAILJS_FIELD_NAMES.phone]: getFormValue(data, EMAILJS_FIELD_NAMES.phone),
      [EMAILJS_FIELD_NAMES.message]: getFormValue(
        data,
        EMAILJS_FIELD_NAMES.message,
      ),
    };
    const payloadFieldNames = Object.keys(templateParams);

    console.debug(
      `[EmailJS] Submitted form field names: ${JSON.stringify(submittedFieldNames)}`,
    );
    console.debug(
      `[EmailJS] Template payload field names: ${JSON.stringify(payloadFieldNames)}`,
    );

    if (hasPlaceholderConfig()) {
      console.error(
        "[EmailJS] Missing configuration. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY before submitting the form.",
      );
      setStatus("error");
      return;
    }

    try {
      const response = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        {
          publicKey: EMAILJS_CONFIG.publicKey,
        },
      );

      if (response.status < 200 || response.status >= 300) {
        throw response;
      }

      console.debug(
        `[EmailJS] Success response: ${JSON.stringify({
          status: response.status,
          text: response.text,
        })}`,
      );

      setStatus("success");
      form.reset();
    } catch (err) {
      if (err instanceof EmailJSResponseStatus) {
        console.error(
          `[EmailJS] Response error: ${JSON.stringify({
            status: err.status,
            text: err.text,
            serviceId: EMAILJS_CONFIG.serviceId,
            templateId: EMAILJS_CONFIG.templateId,
            payloadFieldNames,
          })}`,
        );
      } else {
        console.error("[EmailJS] Unexpected error:", err);
      }
      setStatus("error");
    }
  }

  const isSending = status === "sending";

  return (
    <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>
      <div className="field-grid">
        <div className="field">
          <label htmlFor={EMAILJS_FIELD_NAMES.fromName}>Name</label>
          <input
            id={EMAILJS_FIELD_NAMES.fromName}
            name={EMAILJS_FIELD_NAMES.fromName}
            type="text"
            placeholder="Your full name"
            required
            disabled={isSending}
          />
        </div>
        <div className="field">
          <label htmlFor={EMAILJS_FIELD_NAMES.fromEmail}>Email</label>
          <input
            id={EMAILJS_FIELD_NAMES.fromEmail}
            name={EMAILJS_FIELD_NAMES.fromEmail}
            type="email"
            placeholder="you@example.com"
            required
            disabled={isSending}
          />
        </div>
      </div>

      <div className="field-grid">
        <div className="field">
          <label htmlFor={EMAILJS_FIELD_NAMES.phone}>Phone</label>
          <input
            id={EMAILJS_FIELD_NAMES.phone}
            name={EMAILJS_FIELD_NAMES.phone}
            type="tel"
            placeholder="813-252-5559"
            disabled={isSending}
          />
        </div>
        <div className="field">
          <label htmlFor={EMAILJS_FIELD_NAMES.message}>Message</label>
          <textarea
            id={EMAILJS_FIELD_NAMES.message}
            name={EMAILJS_FIELD_NAMES.message}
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
