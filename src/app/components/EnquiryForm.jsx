"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../../lib/site-config";

export default function EnquiryForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("website")) return;
    if (!siteConfig.contact.email) {
      setMessage(
        "The enquiry form is not active yet. Please add a verified business email in src/lib/site-config.js before publishing.",
      );
      return;
    }

    const subject = encodeURIComponent(
      `Business enquiry from ${formData.get("name")}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.get("name")}`,
        `Email: ${formData.get("email")}`,
        `Enquiry: ${formData.get("enquiry")}`,
        "",
        formData.get("message"),
      ].join("\n"),
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setMessage("Your email app should open with the enquiry ready to review.");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm font-semibold text-slate-700">
        Your name
        <input
          name="name"
          autoComplete="name"
          required
          className="h-12 rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-[#24645f] focus:ring-2 focus:ring-[#24645f]/15"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-12 rounded-lg border border-slate-300 px-3 font-normal outline-none transition focus:border-[#24645f] focus:ring-2 focus:ring-[#24645f]/15"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">
        Enquiry type
        <select
          name="enquiry"
          className="h-12 rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none transition focus:border-[#24645f] focus:ring-2 focus:ring-[#24645f]/15"
        >
          <option>General business enquiry</option>
          <option>RAO TRADE product enquiry</option>
          <option>Wholesale enquiry</option>
          <option>Request for quotation</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">
        Message
        <textarea
          name="message"
          rows={4}
          required
          className="resize-y rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none transition focus:border-[#24645f] focus:ring-2 focus:ring-[#24645f]/15"
        />
      </label>
      <label aria-hidden="true" className="hidden">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#173c47] px-5 text-sm font-bold text-white transition hover:bg-[#245662] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173c47]"
      >
        Prepare enquiry <ArrowRight size={16} />
      </button>
      <p className="text-xs leading-5 text-slate-500">
        {siteConfig.contact.email
          ? "This static-site form prepares a message in your email app; the website does not send or store your information."
          : "This form is not active until an official business email is configured. It does not send or store your information."}
      </p>
      {message && (
        <p role="status" className="text-sm leading-6 text-amber-800">
          {message}
        </p>
      )}
    </form>
  );
}
