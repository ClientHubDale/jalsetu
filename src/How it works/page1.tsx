"use client";

import { useState } from "react";

type Audience = "customers" | "vendors";
type IllustrationKind =
  | "location"
  | "prices"
  | "jars"
  | "delivery"
  | "documents"
  | "approved"
  | "service-area"
  | "orders";

type Step = {
  title: string;
  description: string;
  illustration: IllustrationKind;
};

const steps: Record<Audience, Step[]> = {
  customers: [
    {
      title: "Allow location",
      description: "The app finds your address, or you can move a pin on the map.",
      illustration: "location",
    },
    {
      title: "Compare vendors and prices",
      description:
        "See every vendor who delivers to you, cheapest first, with ratings and discounts.",
      illustration: "prices",
    },
    {
      title: "Order jars",
      description:
        "Pick the number of jars, deliver now or schedule a slot. Pay on delivery.",
      illustration: "jars",
    },
    {
      title: "Track and receive",
      description:
        "Follow the order live, share the OTP at the door and hand over empty jars.",
      illustration: "delivery",
    },
  ],
  vendors: [
    {
      title: "Register with documents",
      description:
        "Fill your shop details and upload Aadhaar, licence and shop photos from your phone.",
      illustration: "documents",
    },
    {
      title: "Get approved",
      description: "Our team checks your documents, usually within 24 hours.",
      illustration: "approved",
    },
    {
      title: "Set area and price",
      description:
        "Choose where you deliver, your price per jar, discounts and timings.",
      illustration: "service-area",
    },
    {
      title: "Receive orders",
      description:
        "Go online. New orders ring loudly: accept, deliver and get paid directly.",
      illustration: "orders",
    },
  ],
};

function StepIllustration({ kind }: { kind: IllustrationKind }) {
  return (
    <div className="relative flex h-[136px] items-center justify-center overflow-hidden rounded-xl bg-[#17283a]">
      <svg
        aria-hidden="true"
        viewBox="0 0 240 136"
        className="h-full w-full"
        fill="none"
      >
        {kind === "location" && (
          <>
            <circle cx="120" cy="68" r="52" fill="#123d5e" />
            <circle cx="120" cy="68" r="34" fill="#0c594d" />
            <path
              d="M120 34c-14 0-25 11-25 25 0 19 25 45 25 45s25-26 25-45c0-14-11-25-25-25Z"
              fill="#0879c9"
            />
            <circle cx="120" cy="59" r="9" fill="white" />
            <ellipse cx="120" cy="105" rx="18" ry="5" fill="#0879c9" opacity=".3" />
          </>
        )}
        {kind === "prices" && (
          <>
            <rect x="34" y="12" width="172" height="112" rx="21" fill="#10443f" />
            {[28, 62, 96].map((y, index) => (
              <g key={y}>
                <rect
                  x="52"
                  y={y}
                  width="136"
                  height="27"
                  rx="8"
                  fill={index === 0 ? "#122d3d" : "#101c2a"}
                />
                <rect x="59" y={y + 5} width="12" height="17" rx="3" fill="#46b9ec" />
                <path
                  d={`M80 ${y + 9}h50M80 ${y + 17}h32`}
                  stroke="#38566d"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <text
                  x="165"
                  y={y + 18}
                  fill={index === 0 ? "#51e49a" : "#e8f1f8"}
                  fontSize="11"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {index === 0 ? "₹30" : index === 1 ? "₹35" : "₹42"}
                </text>
              </g>
            ))}
            <rect x="134" y="13" width="46" height="13" rx="6" fill="#19a56a" />
            <text x="157" y="22" fill="white" fontSize="7" fontWeight="700" textAnchor="middle">
              LOWEST
            </text>
          </>
        )}
        {kind === "jars" && (
          <>
            <circle cx="120" cy="65" r="52" fill="#123d5e" />
            <rect x="91" y="39" width="25" height="52" rx="6" fill="#52b9ed" />
            <rect x="97" y="32" width="13" height="9" rx="3" fill="#d9efff" />
            <rect x="126" y="50" width="23" height="41" rx="6" fill="#47a8dc" />
            <rect x="131" y="44" width="13" height="8" rx="3" fill="#d9efff" />
            <rect x="83" y="99" width="75" height="22" rx="11" fill="#0879c9" />
            <text x="120" y="114" fill="white" fontSize="11" fontWeight="700" textAnchor="middle">
              + 2 JARS
            </text>
          </>
        )}
        {kind === "delivery" && (
          <>
            <rect x="37" y="10" width="166" height="116" rx="19" fill="#12362f" />
            <path
              d="M56 100c39-7 58-43 92-47 18-2 26-11 38-25"
              stroke="#0879c9"
              strokeWidth="3"
              strokeDasharray="6 6"
            />
            <path d="M63 91h57l-14 12H68Z" fill="#0879c9" />
            <circle cx="77" cy="106" r="5" fill="#a5bdd0" />
            <circle cx="109" cy="106" r="5" fill="#a5bdd0" />
            <rect x="149" y="84" width="47" height="29" rx="7" fill="#10243a" />
            <text x="172" y="96" fill="#9babbc" fontSize="6" textAnchor="middle">
              OTP
            </text>
            <text x="172" y="106" fill="#56b5ff" fontSize="9" fontWeight="700" textAnchor="middle">
              4821
            </text>
            <circle cx="187" cy="31" r="10" fill="#16965d" />
            <path d="m182 31 4 4 7-8" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {kind === "documents" && (
          <>
            <circle cx="120" cy="68" r="52" fill="#123d5e" />
            <rect x="83" y="22" width="67" height="88" rx="9" fill="#10243a" stroke="#31516c" strokeWidth="3" />
            <path d="M96 42h40M96 57h35M96 72h40" stroke="#38566d" strokeWidth="5" strokeLinecap="round" />
            <circle cx="151" cy="93" r="21" fill="#0879c9" />
            <path d="M151 81v13l8 5" stroke="white" strokeWidth="4" strokeLinecap="round" />
          </>
        )}
        {kind === "approved" && (
          <>
            <circle cx="120" cy="68" r="52" fill="#123c35" />
            <path
              d="m120 25 12 7 14-1 6 13 12 8-3 14 5 13-11 10-4 14-14 2-11 9-12-8-14 1-6-13-12-8 3-14-5-13 11-10 4-14 14-2Z"
              fill="#18855a"
            />
            <path d="m101 68 13 13 27-29" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m65 35-7-7m124 0-7 7M65 101l-8 3m126-3 8 3" stroke="#10b6ae" strokeWidth="4" strokeLinecap="round" />
          </>
        )}
        {kind === "service-area" && (
          <>
            <path d="M44 0v136M105 0v136M166 0v136M0 39h240M0 91h240" stroke="#294258" strokeWidth="5" />
            <path d="M16 95c50-13 91-6 136-14 26-5 53-2 88 8" stroke="#6b633d" strokeWidth="8" />
            <circle cx="120" cy="67" r="39" fill="#0879c9" fillOpacity=".15" stroke="#14b6c4" strokeWidth="2" strokeDasharray="5 5" />
            <circle cx="120" cy="57" r="10" fill="#0879c9" />
            <rect x="147" y="18" width="65" height="27" rx="8" fill="#10243a" stroke="#0879c9" strokeWidth="2" />
            <text x="180" y="35" fill="#56b5ff" fontSize="11" fontWeight="700" textAnchor="middle">
              ₹35/jar
            </text>
          </>
        )}
        {kind === "orders" && (
          <>
            <circle cx="120" cy="69" r="52" fill="#123c3c" />
            <rect x="91" y="17" width="58" height="103" rx="15" fill="#10243a" stroke="#0879c9" strokeWidth="4" />
            <rect x="99" y="34" width="42" height="34" rx="7" fill="#16885d" />
            <text x="120" y="55" fill="white" fontSize="10" fontWeight="700" textAnchor="middle">
              NEW
            </text>
            <path d="M103 81h34M103 94h28" stroke="#38566d" strokeWidth="7" strokeLinecap="round" />
            <path d="m163 32 7-13m3 29 13-5m-8 19 13 1" stroke="#cf872c" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function Page1() {
  const [audience, setAudience] = useState<Audience>("customers");
  const audienceSteps = steps[audience];

  return (
    <>
      <section
        className="px-4 pb-16 pt-6 sm:px-6 sm:pb-20"
        aria-labelledby="how-it-works-title"
      >
        <div className="mx-auto max-w-[1040px] text-center">
          <span className="mb-3 inline-flex rounded-full border border-[#1c5858] bg-[#103434] px-4 py-1.5 text-xs font-semibold text-[#75e2d5]">
            SIMPLE, EVERY STEP OF THE WAY
          </span>
          <h1
            id="how-it-works-title"
            className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            How JalSetu works
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
            Four simple steps for customers and four for vendors.
          </p>

          <div
            className="mx-auto mt-7 inline-flex rounded-xl bg-[#14283a] p-1"
            role="tablist"
            aria-label="Choose how to use JalSetu"
          >
            {(["customers", "vendors"] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                id={`${option}-tab`}
                aria-selected={audience === option}
                aria-controls="how-it-works-steps"
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold capitalize transition ${
                  audience === option
                    ? "bg-[#102235] text-[#63b8ff] shadow-sm"
                    : "text-[#a9bbcc] hover:text-white"
                }`}
                onClick={() => setAudience(option)}
              >
                {option === "customers" ? (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 10h18M5 10V5h14v5m-13 0v9h12v-9M9 19v-5h6v5" />
                  </svg>
                )}
                {option}
              </button>
            ))}
          </div>

          <div
            id="how-it-works-steps"
            role="tabpanel"
            aria-labelledby={`${audience}-tab`}
            className="mt-5 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4"
          >
            {audienceSteps.map((step, index) => (
              <article
                key={step.title}
                className="relative rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-lg shadow-black/10"
              >
                <span className="absolute left-3.5 top-3.5 z-10 grid h-7 w-7 place-items-center rounded-full bg-[#0879c9] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <StepIllustration kind={step.illustration} />
                <h2 className="mt-3 text-base font-bold leading-snug text-[var(--text)]">
                  {step.title}
                </h2>
                <p className="mt-1 text-sm leading-[1.55] text-[var(--muted)]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <a
              href="#detailed-guide"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-bold text-[var(--text)] transition hover:border-[#3a719a]"
            >
              Read the detailed guide
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>
            <a
              href={audience === "customers" ? "/#download" : "/#become-a-vendor"}
              className={`inline-flex min-h-10 items-center rounded-xl px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 ${
                audience === "customers"
                  ? "bg-gradient-to-r from-sky-500 to-blue-600"
                  : "bg-gradient-to-r from-teal-500 to-cyan-600"
              }`}
            >
              {audience === "customers" ? "Download App" : "Register now"}
            </a>
          </div>
        </div>
      </section>

     
    </>
  );
}
