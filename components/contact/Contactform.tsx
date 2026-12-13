"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const fieldClassName =
  "mt-2 w-full rounded-md border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#666666]";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "The form is ready, but message delivery has not been connected yet.",
    );
  }

  return (
    <form className="mt-8" id="contact-form" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-[#1A1A1A]">
          Name <span aria-hidden="true">*</span>
          <input
            autoComplete="name"
            className={fieldClassName}
            name="name"
            placeholder="Your full name"
            required
          />
        </label>
        <label className="text-sm font-medium text-[#1A1A1A]">
          Email <span aria-hidden="true">*</span>
          <input
            autoComplete="email"
            className={fieldClassName}
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
        <label className="text-sm font-medium text-[#1A1A1A]">
          Company <span className="font-normal text-[#666666]">(optional)</span>
          <input
            autoComplete="organization"
            className={fieldClassName}
            name="company"
            placeholder="Your company"
          />
        </label>
        <label className="text-sm font-medium text-[#1A1A1A]">
          Subject
          <select className={fieldClassName} defaultValue="" name="subject">
            <option disabled value="">
              Select a topic
            </option>
            <option value="trekking">Trekking</option>
            <option value="expedition">Expedition</option>
            <option value="other">Other question</option>
          </select>
        </label>
      </div>

      <label className="mt-5 block text-sm font-medium text-[#1A1A1A]">
        Message <span aria-hidden="true">*</span>
        <textarea
          className={`${fieldClassName} min-h-28 resize-y`}
          name="message"
          placeholder="Tell us a little about the trip you have in mind..."
          required
          rows={4}
        />
      </label>

      <button
        className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#1A1A1A] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333]"
        type="submit"
      >
        Send message
        <ArrowRight aria-hidden="true" size={17} />
      </button>
      {status && (
        <p className="mt-3 text-sm text-[#666666]" role="status">
          {status}
        </p>
      )}
    </form>
  );
}
