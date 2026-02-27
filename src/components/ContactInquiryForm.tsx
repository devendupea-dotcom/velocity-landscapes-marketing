"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/src/siteConfig";

export function ContactInquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      service: String(formData.get("service") || ""),
      details: String(formData.get("message") || ""),
      sourcePath: typeof window !== "undefined" ? window.location.pathname : "",
      smsConsent: formData.get("smsConsent") === "on",
    };

    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus("error");
      setErrorMessage(errorBody?.error || "Unable to send your request right now.");
      return;
    }

    form.reset();
    setStatus("success");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="t-label" htmlFor="contact-name">
        Name
      </label>
      <input id="contact-name" name="name" type="text" required />

      <label className="t-label" htmlFor="contact-phone">
        Phone
      </label>
      <input id="contact-phone" name="phone" type="tel" required />

      <label className="t-label" htmlFor="contact-email">
        Email
      </label>
      <input id="contact-email" name="email" type="email" required />

      <label className="t-label" htmlFor="contact-service">
        Service Needed
      </label>
      <select id="contact-service" name="service" defaultValue="">
        <option value="" disabled>
          Select service
        </option>
        <option value="Paver Patios and Driveways">Paver Patios and Driveways</option>
        <option value="Retaining Walls">Retaining Walls</option>
        <option value="Commercial Landscaping">Commercial Landscaping</option>
        <option value="Weekly Maintenance">Weekly Maintenance</option>
        <option value="Artificial Turf">Artificial Turf</option>
      </select>

      <label className="t-label" htmlFor="contact-message">
        Project Details
      </label>
      <textarea id="contact-message" name="message" rows={5} required />

      <label className="form-consent" htmlFor="contact-sms-consent">
        <input id="contact-sms-consent" name="smsConsent" type="checkbox" required />
        <span>
          By submitting, you agree to receive text messages about your request. Message frequency varies. Message and
          data rates may apply. Reply STOP to opt out and HELP for help. Terms: <Link href="/terms/sms">/terms/sms</Link>
        </span>
      </label>

      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send Request"}
      </button>

      <p className="lp-subtle t-helper">Consent is not a condition of purchase.</p>
      {status === "success" ? (
        <p className="lp-form-success t-helper">
          Thanks. We received your request and will follow up shortly. For text updates, reply STOP to opt out or HELP
          for help.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="lp-form-error t-helper">
          {errorMessage} Contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      ) : null}
    </form>
  );
}
