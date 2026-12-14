"use client";

import { useState, type FormEvent } from "react";

export default function BecomeaVendorForm() {
  const [showNotSentMessage, setShowNotSentMessage] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowNotSentMessage(true);
  };

  return (
    <section
      id="vendor-registration"
      className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14"
      aria-labelledby="vendor-registration-title"
    >
      <div className="mx-auto max-w-[732px]">
        <h2
          id="vendor-registration-title"
          className="text-center text-3xl font-extrabold tracking-tight text-[var(--text)]"
        >
          Tell us about your shop
        </h2>
        <p className="mx-auto mt-2 max-w-[640px] text-center text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Prefer a call first? Leave your details and our onboarding team will
          call you within one working day.
        </p>

        <form
          className="mt-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
              Full name <span className="sr-only">(required)</span>
              <input
                autoComplete="name"
                name="fullName"
                required
                className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
              Shop / business name <span className="sr-only">(required)</span>
              <input
                autoComplete="organization"
                name="businessName"
                required
                className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
              Mobile number <span className="sr-only">(required)</span>
              <input
                autoComplete="tel"
                inputMode="tel"
                name="mobileNumber"
                pattern="[0-9+\-\s()]{10,15}"
                placeholder="10-digit mobile number"
                required
                className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
              City <span className="sr-only">(required)</span>
              <select
                name="city"
                required
                defaultValue=""
                className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
              >
                <option value="" disabled>
                  Choose...
                </option>
                <option value="Delhi">Delhi</option>
                <option value="Noida">Noida</option>
                <option value="Ghaziabad">Ghaziabad</option>
                <option value="Gurugram">Gurugram</option>
                <option value="Faridabad">Faridabad</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
              Area / locality <span className="sr-only">(required)</span>
              <input
                autoComplete="address-level3"
                name="area"
                required
                className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)]">
              Jars per day <span className="font-medium text-[var(--muted)]">(Optional)</span>
              <input
                name="jarsPerDay"
                type="number"
                min="1"
                inputMode="numeric"
                className="h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 text-sm text-[var(--text)]"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-[var(--nav-muted)] sm:col-span-2">
              Message <span className="font-medium text-[var(--muted)]">(Optional)</span>
              <textarea
                name="message"
                rows={4}
                className="w-full resize-y rounded-lg border border-[var(--line)] bg-[var(--page)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </label>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2 text-xs font-semibold leading-relaxed text-[var(--nav-muted)]">
            <input
              name="contactConsent"
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 accent-[#1689d8]"
            />
            <span>
              I agree that JalSetu may call or WhatsApp me about joining as a
              vendor.
            </span>
          </label>

          <button
            type="submit"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Send my details
          </button>

          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
            Online form submission is not connected yet. Your details will not
            be sent or stored.
          </p>
          {showNotSentMessage && (
            <p className="mt-2 text-sm font-semibold text-amber-300" role="alert">
              Your details were not sent. Online registration is not available
              yet.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
