import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ContactMessageForm from "./ContactMessageForm";

type ContactDetail = {
  label: string;
  value: string;
  icon: "email" | "phone" | "hours" | "location";
  href?: string;
};

const contactDetails: ContactDetail[] = [
  {
    label: "Email",
    value: "support@jalsetu.in",
    icon: "email",
    href: "mailto:support@jalsetu.in",
  },
  {
    label: "Support",
    value: "1800-120-4567",
    icon: "phone",
    href: "tel:18001204567",
  },
  {
    label: "Support hours",
    value: "8:00 AM – 10:00 PM, all days",
    icon: "hours",
  },
  {
    label: "Office",
    value: "3rd Floor, Shipra Mall, Indirapuram, Ghaziabad 201014",
    icon: "location",
  },
];

function ContactIcon({ name }: { name: ContactDetail["icon"] }) {
  if (name === "email") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z" />
      </svg>
    );
  }
  if (name === "hours") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function OfficeMap() {
  return (
    <div className="mt-3 overflow-hidden rounded-[16px] border border-[var(--line)] bg-[#192a38]">
      <svg
        viewBox="0 0 508 200"
        className="h-[196px] w-full"
        role="img"
        aria-labelledby="office-map-title"
        preserveAspectRatio="xMidYMid slice"
      >
        <title id="office-map-title">
          Illustrative map showing the JalSetu office in Indirapuram
        </title>
        <defs>
          <pattern id="office-map-grid" width="82" height="66" patternUnits="userSpaceOnUse">
            <path d="M82 0H0V66" fill="none" stroke="#293b4b" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="508" height="200" fill="#192a38" />
        <rect width="508" height="200" fill="url(#office-map-grid)" />
        <path d="M0 49h508M0 111h508M0 171h508M86 0v200M177 0v200M276 0v200M375 0v200M463 0v200" stroke="#233748" strokeWidth="7" />
        <path d="M384-15c-7 54 15 81 7 119s12 64 6 115" stroke="#315979" strokeWidth="20" />
        <path d="M0 151c112-24 173 18 261 0s157-19 257 5" stroke="#5b5236" strokeWidth="6" />
        <path d="M364 167c28-23 74-18 91 8s-2 49-36 53-73-7-74-30 7-24 19-31Z" fill="#183c2b" />
        <text x="35" y="45" fill="#9db0c0" fontSize="16" fontWeight="700">Vaishali</text>
        <text x="209" y="142" fill="#d0dce5" fontSize="15" fontWeight="700">Indirapuram</text>
        <rect x="220" y="90" width="86" height="24" rx="12" fill="#e47720" />
        <text x="263" y="106" fill="white" fontSize="13" fontWeight="700" textAnchor="middle">JalSetu</text>
        <path d="M263 148c-12-14-20-23-20-34a20 20 0 1 1 40 0c0 11-8 20-20 34Z" fill="#f08a32" stroke="white" strokeWidth="3" />
        <circle cx="263" cy="113" r="6" fill="white" />
      </svg>
    </div>
  );
}

export default function ContactusMain() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="px-4 pb-14 pt-9 sm:px-6 sm:pb-16 sm:pt-11">
        <header className="mx-auto mb-7 max-w-[840px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#103b40] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#45d8d0]">
            <ContactIcon name="email" />
            Contact us
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Questions, feedback or a problem with an order? Write to us — we
            reply within one working day.
          </p>
        </header>

        <div className="mx-auto grid max-w-[1048px] items-start gap-4 lg:grid-cols-2">
          <ContactMessageForm />
          <aside aria-label="JalSetu contact details">
            <section className="rounded-[18px] border border-[var(--line)] bg-[var(--surface)] px-5 py-4">
              <dl className="divide-y divide-[var(--line)]">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-center gap-3 py-2.5 first:pt-1 last:pb-1"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#153650] text-[#61b9f8]">
                      <ContactIcon name={detail.icon} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-[var(--muted)]">
                        {detail.label}
                      </dt>
                      <dd className="mt-0.5 break-words text-sm font-bold text-[var(--text)]">
                        {detail.href ? (
                          <a
                            href={detail.href}
                            className="transition hover:text-[#61b9f8]"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          detail.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </section>
            <OfficeMap />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
