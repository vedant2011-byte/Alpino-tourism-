"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  countryCodes,
  serviceLabel,
  validateBooking,
  vehicleLabel,
  type BookingInput,
  type ValidationErrors,
} from "@/lib/booking";
import { fleet } from "@/lib/fleet";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const initialState: BookingInput = {
  fullName: "",
  email: "",
  countryCode: "+39",
  phone: "",
  pickup: "",
  dropoff: "",
  date: "",
  time: "",
  passengers: "2",
  service: "",
  vehicle: "no-preference",
  message: "",
  company: "",
};

function todayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${`${now.getMonth() + 1}`.padStart(
    2,
    "0",
  )}-${`${now.getDate()}`.padStart(2, "0")}`;
}

export default function BookingForm() {
  const [values, setValues] = useState<BookingInput>(initialState);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [notConfigured, setNotConfigured] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const submitting = useRef(false);
  const alertRef = useRef<HTMLDivElement | null>(null);
  const successRef = useRef<HTMLHeadingElement | null>(null);
  const minDate = useMemo(todayISO, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const vehicle = params.get("vehicle");
    setValues((current) => ({
      ...current,
      service: service && services.some((s) => s.slug === service) ? service : current.service,
      vehicle:
        vehicle && fleet.some((v) => v.slug === vehicle) ? vehicle : current.vehicle,
    }));
  }, []);

  useEffect(() => {
    if (status === "error" && alertRef.current) {
      alertRef.current.focus();
    }
    if (status === "success" && successRef.current) {
      successRef.current.focus();
    }
  }, [status]);

  const update = (field: keyof BookingInput, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const fieldProps = (field: keyof BookingInput) => ({
    id: `booking-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `booking-${field}-error` : undefined,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => update(field, event.target.value),
  });

  const mailtoFallback = () => {
    const body = [
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.countryCode} ${values.phone}`,
      `Service: ${serviceLabel(values.service)}`,
      `Vehicle: ${vehicleLabel(values.vehicle)}`,
      `Pickup: ${values.pickup}`,
      `Drop-off: ${values.dropoff}`,
      `Date: ${values.date}`,
      `Time: ${values.time}`,
      `Passengers: ${values.passengers}`,
      "",
      values.message,
    ].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(
      "Booking request — Alpine Tourismo",
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const found = validateBooking(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      setServerMessage("Please check the highlighted fields.");
      setNotConfigured(false);
      return;
    }

    submitting.current = true;
    setStatus("submitting");
    setServerMessage(null);
    setNotConfigured(false);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: ValidationErrors;
        reference?: string;
        code?: string;
      };

      if (response.ok && payload.ok) {
        setReference(payload.reference ?? null);
        setStatus("success");
        return;
      }

      if (payload.errors) setErrors(payload.errors);
      setNotConfigured(payload.code === "not_configured");
      setServerMessage(
        payload.message ||
          "We could not send your request. Please try again in a moment.",
      );
      setStatus("error");
    } catch {
      setServerMessage(
        "Your connection dropped before the request was sent. Please check your internet and try again.",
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
          <span className="pill">Request received</span>
          <h3 ref={successRef} tabIndex={-1}>
            Thank you, {values.fullName.split(" ")[0] || "traveller"}.
          </h3>
          <p>
            Your request has reached our team. We will reply to{" "}
            <strong style={{ color: "var(--white)" }}>{values.email}</strong> with
            availability and a quotation. Your booking is confirmed once you
            receive that confirmation from us — not before.
          </p>
          {reference && (
            <p>
              <span className="success-ref">Reference {reference}</span>
            </p>
          )}
          <p>
            {serviceLabel(values.service)} · {values.date} at {values.time} ·
            Pickup: {values.pickup}
          </p>
          <div className="form-actions" style={{ borderTop: 0, paddingTop: 0 }}>
            <a
              href={`mailto:${site.email}`}
              className="btn btn--sm"
            >
              Email our team
            </a>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm"
            >
              Message on WhatsApp
            </a>
            <button
              type="button"
              className="btn btn--gold btn--sm"
              onClick={() => {
                setValues(initialState);
                setReference(null);
                setStatus("idle");
              }}
            >
              Make another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-shell">
      <p className="form-lead">
        Share your journey and we will reply with availability and a quotation.
        Fields marked <span className="gold">*</span> are required.
      </p>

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
              You can reach us directly at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>,{" "}
              <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{" "}
              or{" "}
              <a href="tel:+393297798518">+39 329 779 8518</a>.{" "}
              <a href={mailtoFallback()}>Send these details by email instead</a>.
            </>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="booking-fullName">
              Full name <span className="req">*</span>
            </label>
            <input
              {...fieldProps("fullName")}
              className="input"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              required
            />
            {errors.fullName && (
              <span className="field__error" id="booking-fullName-error">
                {errors.fullName}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-email">
              Email address <span className="req">*</span>
            </label>
            <input
              {...fieldProps("email")}
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
            {errors.email && (
              <span className="field__error" id="booking-email-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field field--full">
            <label htmlFor="booking-phone">
              Phone number <span className="req">*</span>
            </label>
            <div className="phone-row">
              <select
                aria-label="Country code"
                className="select"
                value={values.countryCode}
                onChange={(event) => update("countryCode", event.target.value)}
                name="countryCode"
              >
                {countryCodes.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.label}
                  </option>
                ))}
              </select>
              <input
                id="booking-phone"
                name="phone"
                className="input"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Phone number"
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                required
              />
            </div>
            {errors.phone && (
              <span className="field__error" id="booking-phone-error">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-pickup">
              Pickup location <span className="req">*</span>
            </label>
            <input
              {...fieldProps("pickup")}
              className="input"
              type="text"
              placeholder="Airport, hotel or address"
              autoComplete="off"
              required
            />
            {errors.pickup && (
              <span className="field__error" id="booking-pickup-error">
                {errors.pickup}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-dropoff">
              Drop-off location <span className="req">*</span>
            </label>
            <input
              {...fieldProps("dropoff")}
              className="input"
              type="text"
              placeholder="Where your journey ends"
              autoComplete="off"
              required
            />
            {errors.dropoff && (
              <span className="field__error" id="booking-dropoff-error">
                {errors.dropoff}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-date">
              Pickup date <span className="req">*</span>
            </label>
            <input
              {...fieldProps("date")}
              className="input"
              type="date"
              min={minDate}
              required
            />
            {errors.date && (
              <span className="field__error" id="booking-date-error">
                {errors.date}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-time">
              Pickup time <span className="req">*</span>
            </label>
            <input
              {...fieldProps("time")}
              className="input"
              type="time"
              required
            />
            {errors.time && (
              <span className="field__error" id="booking-time-error">
                {errors.time}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-passengers">
              Number of passengers <span className="req">*</span>
            </label>
            <input
              {...fieldProps("passengers")}
              className="input"
              type="number"
              inputMode="numeric"
              min={1}
              max={60}
              required
            />
            {errors.passengers ? (
              <span className="field__error" id="booking-passengers-error">
                {errors.passengers}
              </span>
            ) : (
              <span className="field__hint">
                Tell us if you are also travelling with children.
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-service">
              Selected service <span className="req">*</span>
            </label>
            <select {...fieldProps("service")} className="select" required>
              <option value="">Choose a service</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.name}
                </option>
              ))}
            </select>
            {errors.service && (
              <span className="field__error" id="booking-service-error">
                {errors.service}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="booking-vehicle">Preferred vehicle</label>
            <select {...fieldProps("vehicle")} className="select">
              <option value="no-preference">No preference — advise me</option>
              {fleet.map((vehicle) => (
                <option key={vehicle.slug} value={vehicle.slug}>
                  {vehicle.name}
                </option>
              ))}
            </select>
            {errors.vehicle ? (
              <span className="field__error" id="booking-vehicle-error">
                {errors.vehicle}
              </span>
            ) : (
              <span className="field__hint">
                We will confirm the best vehicle for your group and luggage.
              </span>
            )}
          </div>

          <div className="field field--full">
            <label htmlFor="booking-message">Additional message</label>
            <textarea
              {...fieldProps("message")}
              className="textarea"
              placeholder="Flight or cruise details, luggage, child seats, stops or anything else we should know."
            />
            {errors.message && (
              <span className="field__error" id="booking-message-error">
                {errors.message}
              </span>
            )}
          </div>

          <div className="honeypot" aria-hidden="true">
            <label htmlFor="booking-company">Company</label>
            <input
              id="booking-company"
              name="company"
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
                Sending request
              </>
            ) : (
              "Request a quotation"
            )}
          </button>
          <p className="form-note">
            No payment is taken on this website. We confirm availability and
            pricing before anything is agreed. See our{" "}
            <Link
              href="/terms-and-conditions"
              style={{ color: "var(--gold-light)" }}
            >
              booking terms
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
