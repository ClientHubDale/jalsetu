"use client";

import { useState } from "react";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

type Audience = "customers" | "vendors";

type Question = {
  question: string;
  answer: string;
};

const questions: Record<Audience, Question[]> = {
  customers: [
    {
      question: "How do I pay for my jars?",
      answer:
        "Pay your vendor directly by cash or UPI when your jars arrive. The vendor's price is shown before you place the order.",
    },
    {
      question: "What is the jar deposit?",
      answer:
        "The app tracks any jar deposit you pay, vendor by vendor. Check the order details for the amount and the vendor's instructions.",
    },
    {
      question: "What if the vendor does not accept my order?",
      answer:
        "An order is not confirmed until the vendor accepts it. You can compare another nearby vendor or try a different delivery time.",
    },
    {
      question: "Why do I need a delivery OTP?",
      answer:
        "The one-time password confirms that your order reached you. Share it with the vendor after your delivery arrives.",
    },
    {
      question: "Can I set up daily or weekly delivery?",
      answer:
        "Yes. Choose a repeat plan in the app to arrange daily or weekly deliveries, subject to the vendor's available schedule.",
    },
    {
      question: "Can I cancel an order?",
      answer:
        "Open the order details to check whether cancellation is available. If the vendor has already started delivery, contact them as soon as possible.",
    },
  ],
  vendors: [
    {
      question: "How do I register my shop?",
      answer:
        "Open the Become a Vendor page and complete the shop registration form. The onboarding team will review your details and get in touch.",
    },
    {
      question: "Which documents do I need?",
      answer:
        "Keep the front and back of your Aadhaar card, water supply licence or certificate, shop photos, owner photo, and UPI ID or QR ready. A GST certificate is optional.",
    },
    {
      question: "Is there a fee or commission?",
      answer:
        "Listing is free, with no commission or fees at launch. Customers pay you directly by cash or UPI.",
    },
    {
      question: "How do I receive orders and payments?",
      answer:
        "Go online to receive customer orders. After delivery, customers pay you directly by cash or UPI, and the app keeps an order record.",
    },
  ],
};

function QuestionMarkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.3 2.3 0 1 1 3.9 1.7c-1.1 1-1.7 1.3-1.7 2.8M12 17h.01" strokeLinecap="round" />
    </svg>
  );
}

export default function FAQsMain() {
  const [audience, setAudience] = useState<Audience>("customers");
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filteredQuestions = questions[audience].filter(({ question, answer }) =>
    `${question} ${answer}`.toLocaleLowerCase().includes(normalizedSearch),
  );

  return (
    <div className="app-shell">
      <Navbar />
      <main
        id="faqs"
        className="min-h-[560px] px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8"
      >
        <section
          className="mx-auto max-w-[732px]"
          aria-labelledby="faq-title"
        >
          <header className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#103b40] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#45d8d0]">
              <QuestionMarkIcon />
              FAQs
            </span>
            <h1
              id="faq-title"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Frequently asked questions
            </h1>
            <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
              Quick answers for customers and vendors.
            </p>
          </header>

          <div
            className="mx-auto mt-7 inline-flex w-full justify-center"
            role="tablist"
            aria-label="Choose who the questions are for"
          >
            <div className="inline-flex rounded-xl bg-[#14283a] p-1">
              {(["customers", "vendors"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  id={`${option}-faq-tab`}
                  aria-selected={audience === option}
                  aria-controls="faq-question-list"
                  onClick={() => setAudience(option)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold capitalize transition ${
                    audience === option
                      ? "bg-[#102235] text-[#63b8ff] shadow-sm"
                      : "text-[#a9bbcc] hover:text-white"
                  }`}
                >
                  {option === "customers" ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3 20v-1a6 6 0 0 1 12 0v1m1-15a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 5v1" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M3 10h18M5 10V5h14v5m-13 0v9h12v-9M9 19v-5h6v5" />
                    </svg>
                  )}
                  {option}
                  <span className="rounded-full bg-[#20364a] px-1.5 py-0.5 text-[10px] text-[#9bb1c4]">
                    {questions[option].length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <label className="mt-5 flex h-[38px] items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-[var(--muted)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search questions"
              aria-label="Search questions and answers"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
            />
          </label>

          <div
            id="faq-question-list"
            role="tabpanel"
            aria-labelledby={`${audience}-faq-tab`}
            className="mt-3 space-y-2"
          >
            {filteredQuestions.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-[15px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-bold text-[var(--text)] [&::-webkit-details-marker]:hidden">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#123a5b] text-[#68baf8]">
                    <QuestionMarkIcon />
                  </span>
                  <span className="flex-1">{question}</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 text-[#9bb1c4] transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="ml-11 mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {answer}
                </p>
              </details>
            ))}
            {filteredQuestions.length === 0 && (
              <p
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm text-[var(--muted)]"
                role="status"
              >
                No matching questions found. Try a different search.
              </p>
            )}
          </div>

          <div className="mt-5 text-center">
            <Link
              href="/contact-us"
              className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text)] transition hover:border-[#3a719a]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              Ask us a question
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}