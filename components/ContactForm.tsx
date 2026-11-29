"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/site";

type Values = {
  name: string;
  email: string;
  phone: string;
  message: string;
  company: string;
};

const empty: Values = { name: "", email: "", phone: "", message: "", company: "" };

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [notConfigured, setNotConfigured] = useState(false);
  const submitting = useRef(false);
  const alertRef = useRef<HTMLDivElement | null>(null);

  const update = (field: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const found: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) found.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(values.email.trim())) {
      found.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 10) {
      found.message = "Please add a little more detail.";
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    submitting.current = true;
    setStatus("submitting");
    setServerMessage(null);
    setNotConfigured(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: Partial<Record<keyof Values, string>>;
        code?: string;
      };

      if (response.ok && payload.ok) {
        setStatus("success");
        setValues(empty);
        return;
      }

      if (payload.errors) setErrors(payload.errors);
      setNotConfigured(payload.code === "not_configured");
      setServerMessage(
        payload.message || "We could not send your message. Please try again.",
      );
      setStatus("error");
      window.setTimeout(() => alertRef.current?.focus(), 40);
    } catch {
      setServerMessage(
        "Your connection dropped before the message was sent. Please try again.",
      );
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  if (status === "success") {
    return (
      <div className="form-shell">
        <div className="success-panel" role="status">
          <span className="pill">Message received</span>
          <h3>Thank you for writing to us.</h3>
          <p>
            Your message has reached our team. We will reply as soon as we can.
            For urgent travel arrangements, calling or messaging us on WhatsApp
            is the fastest route.
          </p>
          <div className="form-actions" style={{ borderTop: 0, paddingTop: 0 }}>
            <a href={`tel:+393297798518`} className="btn btn--sm">
              Call +39 329 779 8518
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold btn--sm"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-shell">
      {status === "error" && serverMessage && (
        <div
          className="alert alert--error"
          role="alert"
          tabIndex={-1}
          ref={alertRef}
        >
          {serverMessage}
          {notConfigured && (
            <>
              {" "}
              Please email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a> or message us on{" "}
              <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              .
            </>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="contact-name">
              Name <span className="req">*</span>
            </label>
            <input
              id="contact-name"
              className="input"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              required
            />
            {errors.name && (
              <span className="field__error" id="contact-name-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="contact-email">
              Email <span className="req">*</span>
            </label>
            <input
              id="contact-email"
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              required
            />
            {errors.email && (
              <span className="field__error" id="contact-email-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field field--full">
            <label htmlFor="contact-phone">Phone (optional)</label>
            <input
              id="contact-phone"
              className="input"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Include your country code"
              value={values.phone}
              onChange={(event) => update("phone", event.target.value)}
            />
          </div>

          <div className="field field--full">
            <label htmlFor="contact-message">
              How can we help? <span className="req">*</span>
            </label>
            <textarea
              id="contact-message"
              className="textarea"
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              placeholder="Routes, dates, passenger numbers or a question about a service."
              required
            />
            {errors.message && (
              <span className="field__error" id="contact-message-error">
                {errors.message}
              </span>
            )}
          </div>

          <div className="honeypot" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(event) => update("company", event.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn--gold"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Sending
              </>
            ) : (
              "Send message"
            )}
          </button>
          <p className="form-note">
            We use your details only to answer your enquiry. Read our{" "}
            <a href="/privacy-policy" style={{ color: "var(--gold-light)" }}>
              privacy policy
            </a>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
