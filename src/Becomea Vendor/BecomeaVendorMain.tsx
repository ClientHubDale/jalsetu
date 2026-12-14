import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BecomeaVendorForm from "./BecomeaVendorForm";

const benefits = [
  {
    title: "Free listing",
    description: "No commission and no fees at launch. Customers pay you directly by cash or UPI.",
    icon: "store",
  },
  {
    title: "New customers",
    description: "Everyone in your delivery area can discover your shop and prices.",
    icon: "people",
  },
  {
    title: "Order records",
    description: "Every order, payment and empty jar is recorded automatically.",
    icon: "records",
  },
  {
    title: "Your shop QR",
    description: "Share your shop link or QR sticker so customers can order in one tap.",
    icon: "qr",
  },
] as const;

const documents = [
  { title: "Aadhaar card (front)", required: true, icon: "document" },
  { title: "Aadhaar card (back)", required: true, icon: "document" },
  { title: "Water supply licence / certificate", required: true, icon: "document" },
  { title: "Shop photo (front)", required: true, icon: "photo" },
  { title: "Shop photo (inside)", required: true, icon: "photo" },
  { title: "Owner photo", required: true, icon: "photo" },
  { title: "UPI ID or QR", required: true, icon: "qr" },
  { title: "GST certificate", required: false, icon: "document" },
] as const;

function BenefitIcon({ name }: { name: (typeof benefits)[number]["icon"] }) {
  if (name === "store") {
    return (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 10h16l-1.5-6h-13L4 10Zm1 0v10h14V10M9 20v-6h6v6" />
        <path d="M4 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1m1-14a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 5v1" />
      </svg>
    );
  }
  if (name === "records") {
    return (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zm5 0h2m-7 5h2m3-2v4" />
    </svg>
  );
}

function DocumentIcon({ name }: { name: (typeof documents)[number]["icon"] }) {
  if (name === "photo") {
    return (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 7h3l1.5-2h7L17 7h3v12H4V7Z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
    );
  }
  if (name === "qr") {
    return <BenefitIcon name="qr" />;
  }
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 3h9l4 4v14H6V3Z" />
      <path d="M14 3v5h5m-9 4h4m-4 4h4" />
    </svg>
  );
}

export default function BecomeaVendorMain() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <section
          id="become-a-vendor"
          className="relative isolate overflow-hidden bg-gradient-to-br from-[#105087] via-[#0c416b] to-[#08283d] px-4 py-14 text-white sm:px-6 sm:py-16"
          aria-labelledby="vendor-hero-title"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="mx-auto max-w-[1048px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold">
              <BenefitIcon name="store" />
              Free listing
            </span>
            <h1
              id="vendor-hero-title"
              className="mt-5 max-w-[600px] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
            >
              Become a JalSetu vendor
            </h1>
            <p className="mt-4 max-w-[620px] text-base leading-relaxed text-blue-100 sm:text-lg">
              Get discovered by every home and office in your delivery area.
              <br className="hidden sm:block" /> Free to join.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#vendor-registration"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#075a99] transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Register now
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
              <a
                href="#vendor-documents"
                className="inline-flex min-h-11 items-center rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Registering a shop
              </a>
            </div>
          </div>
        </section>

        <section
          className="px-4 py-12 sm:px-6 sm:py-14"
          aria-labelledby="vendor-benefits-title"
        >
          <div className="mx-auto max-w-[1048px]">
            <h2
              id="vendor-benefits-title"
              className="text-center text-3xl font-extrabold tracking-tight text-[var(--text)]"
            >
              Why vendors join
            </h2>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="flex min-h-[142px] gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--page)] text-[#69bfff]">
                    <BenefitIcon name={benefit.icon} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text)]">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="vendor-documents"
          className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--surface)] px-4 py-12 sm:px-6 sm:py-14"
          aria-labelledby="vendor-documents-title"
        >
          <div className="mx-auto max-w-[1048px]">
            <h2
              id="vendor-documents-title"
              className="text-center text-3xl font-extrabold tracking-tight text-[var(--text)]"
            >
              Documents you need
            </h2>
            <p className="mt-2 text-center text-sm text-[var(--muted)] sm:text-base">
              Keep these ready on your phone before you start registration.
            </p>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {documents.map((document) => (
                <li
                  key={document.title}
                  className="flex min-h-[78px] items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--page)] p-3.5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#123a5b] text-[#68baf8]">
                    <DocumentIcon name={document.icon} />
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-[var(--text)]">
                    {document.title}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${
                      document.required
                        ? "bg-[#123a5b] text-[#6abaff]"
                        : "bg-[#273545] text-[#adbdcb]"
                    }`}
                  >
                    {document.required ? "Required" : "Optional"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <BecomeaVendorForm />
      </main>
      <Footer />
    </div>
  );
}
