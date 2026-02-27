"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/src/siteConfig";

type Props = {
  formId: string;
  serviceLabel: string;
  ctaLabel: string;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function LandingEstimateForm({ formId, serviceLabel, ctaLabel }: Props) {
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
      zip: String(formData.get("zip") || ""),
      service: String(formData.get("service") || serviceLabel),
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

    if (typeof window !== "undefined") {
      window.gtag?.("event", "generate_lead", {
        event_category: "landing_page",
        event_label: serviceLabel,
      });

      // Replace send_to with your production Google Ads conversion id.
      window.gtag?.("event", "conversion", {
        send_to: "AW-REPLACE_ME/REPLACE_ME",
      });

      window.fbq?.("track", "Lead", {
        service: serviceLabel,
      });
    }

    form.reset();
    setStatus("success");
  };

  return (
    <form id={formId} className="lp-form" onSubmit={handleSubmit}>
      <label className="t-label" htmlFor={`${formId}-name`}>
        Full Name
      </label>
      <input id={`${formId}-name`} name="name" type="text" autoComplete="name" required />

      <label className="t-label" htmlFor={`${formId}-phone`}>
        Phone
      </label>
      <input id={`${formId}-phone`} name="phone" type="tel" autoComplete="tel" required />

      <label className="t-label" htmlFor={`${formId}-email`}>
        Email
      </label>
      <input id={`${formId}-email`} name="email" type="email" autoComplete="email" required />

      <label className="t-label" htmlFor={`${formId}-zip`}>
        Project ZIP
      </label>
      <input id={`${formId}-zip`} name="zip" type="text" inputMode="numeric" required />

      <label className="t-label" htmlFor={`${formId}-details`}>
        Project Details
      </label>
      <textarea
        id={`${formId}-details`}
        name="details"
        rows={4}
        placeholder="Project, timeline, and any current grade or drainage concerns"
        required
      />

      <input type="hidden" name="service" value={serviceLabel} />

      <label className="form-consent" htmlFor={`${formId}-sms-consent`}>
        <input id={`${formId}-sms-consent`} name="smsConsent" type="checkbox" required />
        <span>
          By submitting, you agree to receive text messages about your request. Message frequency varies. Message and
          data rates may apply. Reply STOP to opt out and HELP for help. Terms:{" "}
          <Link href="/terms/sms">/terms/sms</Link>
        </span>
      </label>

      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : ctaLabel}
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
