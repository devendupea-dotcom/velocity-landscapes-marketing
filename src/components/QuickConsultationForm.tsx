"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/src/siteConfig";

export function QuickConsultationForm() {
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
      zip: String(formData.get("cityZip") || ""),
      service: String(formData.get("service") || ""),
      details: String(formData.get("details") || ""),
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
    <form className="contact-form quick-consultation-form" onSubmit={handleSubmit}>
      <div className="quick-form-grid">
        <div className="quick-form-field">
          <label className="t-label" htmlFor="quick-name">
            Name
          </label>
          <input id="quick-name" name="name" type="text" autoComplete="name" required />
        </div>

        <div className="quick-form-field">
          <label className="t-label" htmlFor="quick-phone">
            Phone
          </label>
          <input id="quick-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>

        <div className="quick-form-field">
          <label className="t-label" htmlFor="quick-city-zip">
            City / ZIP
          </label>
          <input id="quick-city-zip" name="cityZip" type="text" autoComplete="postal-code" required />
        </div>

        <div className="quick-form-field">
          <label className="t-label" htmlFor="quick-service">
            Project Type
          </label>
          <select id="quick-service" name="service" defaultValue="" required>
            <option value="" disabled>
              Select project type
            </option>
            <option value="Retaining Walls">Retaining Walls</option>
            <option value="Concrete Driveways, Patios and Walkways">Concrete Driveways, Patios and Walkways</option>
            <option value="Paver Patios and Walkways">Paver Patios and Walkways</option>
            <option value="Full Landscape Renovation">Full Landscape Renovation</option>
            <option value="New Construction Landscape">New Construction Landscape</option>
            <option value="Property Enhancement and Site Work">Property Enhancement and Site Work</option>
          </select>
        </div>

        <div className="quick-form-field quick-form-field-full">
          <label className="t-label" htmlFor="quick-details">
            Message
          </label>
          <textarea
            id="quick-details"
            name="details"
            rows={4}
            placeholder="Project details, timeline, and any questions you have."
            required
          />
        </div>
      </div>

      <label className="form-consent" htmlFor="quick-sms-consent">
        <input id="quick-sms-consent" name="smsConsent" type="checkbox" required />
        <span>
          By submitting, you agree to receive text messages about your request. Message frequency varies. Message and
          data rates may apply. Reply STOP to opt out and HELP for help. Terms:{" "}
          <Link href="/terms/sms">/terms/sms</Link>
        </span>
      </label>

      <button className="btn btn-primary final-cta-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Schedule a Consultation"}
      </button>

      {status === "success" ? (
        <p className="lp-form-success t-helper">
          Consultation request received. We&apos;ll follow up shortly with next steps.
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
