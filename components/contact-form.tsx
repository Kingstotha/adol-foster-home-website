"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(initialState);
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(
      "This form is staged for EmailJS integration. For immediate help, please use the phone or email links on the page.",
    );
    setFormData(initialState);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {/* Add your EmailJS service ID, template ID, public key, and send logic here when live form delivery is ready. */}
      <div className="field-grid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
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
            value={formData.phone}
            onChange={handleChange}
            placeholder="813-252-5559"
          />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us how we can help."
            rows={5}
            required
          />
        </div>
      </div>

      <div className="form-meta">
        <p className="helper-text">
          The form layout is ready for a future EmailJS connection.
        </p>
        <button className="button button-solid" type="submit">
          Send Message
        </button>
      </div>

      {statusMessage ? (
        <p className="status-message" aria-live="polite">
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
