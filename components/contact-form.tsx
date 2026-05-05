"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { organization, type Location } from "@/lib/site-content";

type ContactFormProps = {
  locations: Location[];
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  location: string;
  message: string;
};

const NOT_SURE_VALUE = "not-sure";

function getLocationLabel(locations: Location[], locationId: string) {
  if (locationId === NOT_SURE_VALUE) {
    return "Not sure yet";
  }

  const location = locations.find((item) => item.id === locationId);

  if (!location) {
    return "Not selected";
  }

  return `${location.name}, ${location.city}`;
}

function buildMessageBody(formData: FormState, locationLabel: string) {
  return [
    `Name: ${formData.name}`,
    `Email: ${formData.email}`,
    formData.phone ? `Phone: ${formData.phone}` : "Phone: Not provided",
    `Preferred location: ${locationLabel}`,
    "",
    "Message:",
    formData.message,
  ].join("\n");
}

function buildInitialState(): FormState {
  return {
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  };
}

export function ContactForm({ locations }: ContactFormProps) {
  const [formData, setFormData] = useState<FormState>(buildInitialState);
  const [statusMessage, setStatusMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const locationLabel = getLocationLabel(locations, formData.location);
    const subject = `Website inquiry - ${locationLabel}`;
    const body = buildMessageBody(formData, locationLabel);
    const nextMailtoHref = `mailto:${organization.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setMailtoHref(nextMailtoHref);
    setStatusMessage(
      "Your email app should open with your message ready to send. If it does not open, use the email link below.",
    );
    window.location.href = nextMailtoHref;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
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
          <label htmlFor="location">
            Which location are you interested in?
          </label>
          <select
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select a location
            </option>
            {locations.map((location) => (
              <option key={location.id} value={location.id}>
                {location.name}, {location.city}
              </option>
            ))}
            <option value={NOT_SURE_VALUE}>Not sure yet</option>
          </select>
        </div>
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

      <div className="form-meta">
        <p className="helper-text">
          We&rsquo;ll reply as soon as possible. For urgent questions, please
          call or email directly.
        </p>
        <button className="button button-solid" type="submit">
          Send Message
        </button>
      </div>

      {statusMessage ? (
        <p className="status-message" aria-live="polite">
          {statusMessage}
          {mailtoHref ? (
            <>
              {" "}
              <a href={mailtoHref}>Open the prepared email.</a>
            </>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}
