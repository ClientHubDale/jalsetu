"use client";

import { useState, type FormEvent } from "react";

export default function ContactMessageForm() {
  const [showNotSentMessage, setShowNotSentMessage] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowNotSentMessage(true);
  };

  return (
    <form
      className="rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-5"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-x-3.5 gap-y-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
          Full name <span className="sr-only">(required)</span>
          <input
            name="fullName"
            autoComplete="name"
            required
            className="h-[38px] w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
          />
        </label>
        <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
          Email <span className="sr-only">(required)</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-[38px] w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
          />
        </label>
        <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
          Phone <span className="font-medium text-[var(--muted)]">(Optional)</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="h-[38px] w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
          />
        </label>
        <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
          Topic <span className="sr-only">(required)</span>
          <select
            name="topic"
            defaultValue=""
            required
            className="h-[38px] w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
          >
            <option value="" disabled>
              Choose...
            </option>
            <option value="order">Order help</option>
            <option value="payment">Payment or jar deposit</option>
            <option value="vendor">Vendor registration</option>
            <option value="feedback">App feedback</option>
            <option value="other">Something else</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)] sm:col-span-2">
          Message <span className="sr-only">(required)</span>
          <textarea
            name="message"
            rows={4}
            required
            className="w-full resize-y rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 py-2 text-sm text-[var(--text)]"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Send message
      </button>

      <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
        Online message submission is not connected yet. For support, email{" "}
        <a
          href="mailto:support@jalsetu.in"
          className="font-semibold text-[#61b9f8] hover:underline"
        >
          support@jalsetu.in
        </a>
        .
      </p>
      {showNotSentMessage && (
        <p className="mt-2 text-sm font-semibold text-amber-300" role="alert">
          Your message was not sent. Please email support@jalsetu.in instead.
        </p>
      )}
    </form>
  );
}
