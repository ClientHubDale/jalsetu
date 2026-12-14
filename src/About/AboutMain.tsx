import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Home4 from "../Home/Home4";

const values = [
  {
    title: "Trust",
    description: "Verified vendors, delivery OTP and clear bills.",
    icon: "shield",
    color: "bg-[#153650] text-[#61b9f8]",
  },
  {
    title: "Fair prices",
    description: "Prices upfront and the cheapest vendor on top.",
    icon: "tag",
    color: "bg-[#123b30] text-[#45d395]",
  },
  {
    title: "Local first",
    description: "Free for neighbourhood vendors; no commission at launch.",
    icon: "store",
    color: "bg-[#123c3c] text-[#3fd1cb]",
  },
  {
    title: "Respect",
    description: "Private phone numbers and fair rules for both sides.",
    icon: "heart",
    color: "bg-[#342342] text-[#c889f1]",
  },
] as const;

const team = [
  { initials: "AK", name: "Aarti Kapoor", role: "Founder & CEO", color: "bg-[#e77d1d]" },
  { initials: "RM", name: "Rahul Mehra", role: "Head of Operations", color: "bg-[#e77d1d]" },
  { initials: "NJ", name: "Neha Joshi", role: "Customer Support", color: "bg-[#15915f]" },
  { initials: "VS", name: "Vikram Singh", role: "Product & Technology", color: "bg-[#7540a5]" },
] as const;

function ValueIcon({ name }: { name: (typeof values)[number]["icon"] }) {
  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3 19 6v5c0 4.7-3 8-7 10-4-2-7-5.3-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "tag") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M20 13 13 20 4 11V4h7l9 9Z" />
        <circle cx="8" cy="8" r="1.3" />
      </svg>
    );
  }
  if (name === "store") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 10h16l-1.5-6h-13L4 10Zm1 0v10h14V10M9 20v-6h6v6" />
        <path d="M4 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.4Z" />
    </svg>
  );
}

function DeliveryIllustration() {
  return (
    <div className="overflow-hidden rounded-[18px] bg-[#123e40] p-4 sm:p-6">
      <svg
        viewBox="0 0 500 250"
        className="h-auto w-full"
        role="img"
        aria-labelledby="delivery-art-title"
      >
        <title id="delivery-art-title">Water jars delivered by a local vendor</title>
        <ellipse cx="258" cy="224" rx="190" ry="12" fill="#0c3437" />
        <path d="M26 179h80" stroke="#90aabe" strokeWidth="8" strokeLinecap="round" />
        <path d="M32 202h52" stroke="#90aabe" strokeWidth="8" strokeLinecap="round" />
        <path d="M112 149h139l61 39h114l27-81h-43l-40 56H234l-42-34h-80Z" fill="#11a8b4" />
        <path d="M368 113 394 56h55" stroke="#3d3249" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="448" cy="90" r="15" fill="#ffca55" />
        <rect x="101" y="71" width="72" height="93" rx="19" fill="#54b6e6" />
        <rect x="110" y="59" width="42" height="17" rx="6" fill="#0879c9" />
        <rect x="112" y="84" width="8" height="58" rx="4" fill="#c6efff" opacity=".8" />
        <rect x="181" y="70" width="71" height="94" rx="19" fill="#54b6e6" />
        <rect x="195" y="58" width="43" height="17" rx="6" fill="#0879c9" />
        <rect x="192" y="84" width="8" height="58" rx="4" fill="#c6efff" opacity=".8" />
        <path d="M88 164h182v20H88z" fill="#9a7652" />
        <rect x="238" y="144" width="107" height="22" rx="11" fill="#0879c9" />
        <circle cx="194" cy="197" r="38" fill="#293849" />
        <circle cx="194" cy="197" r="15" fill="#b9c9d6" />
        <circle cx="444" cy="197" r="38" fill="#293849" />
        <circle cx="444" cy="197" r="15" fill="#b9c9d6" />
      </svg>
    </div>
  );
}

export default function AboutMain() {
  return (
    <div className="app-shell">
      <Navbar />
      <main
        id="about-us"
        className="px-4 pb-14 pt-9 sm:px-6 sm:pb-16 sm:pt-11"
      >
        <header className="mx-auto mb-7 max-w-[1048px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#103b40] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#45d8d0]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 2.5S5.5 10 5.5 15.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5Z" />
            </svg>
            About us
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
            About JalSetu
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
            A water bridge between local vendors and the families they serve.
          </p>
        </header>

        <div className="mx-auto max-w-[1048px]">
          <section className="grid items-start gap-4 lg:grid-cols-2" aria-label="Our story and mission">
            <article className="rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-[var(--text)]">Our story</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                <p>
                  JalSetu (&quot;water bridge&quot;) helps homes, offices and shops
                  order 20-litre water jars from nearby vendors at the best price.
                </p>
                <p>
                  We started in Ghaziabad in 2026 after seeing families save
                  vendor numbers in their phones and wait on calls for every jar.
                </p>
                <p>
                  Today local vendors in Ghaziabad, Noida and Delhi use JalSetu
                  to get discovered, keep order and jar records, and grow — for free.
                </p>
              </div>
            </article>

            <div className="grid gap-3">
              <article className="rounded-[18px] border border-[var(--line)] bg-[var(--surface-2)] p-5 sm:p-6">
                <h2 className="text-base font-extrabold text-[var(--text)]">Our mission</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Make ordering safe drinking water as easy as ordering anything
                  else, and help local water vendors grow without paying
                  middlemen.
                </p>
              </article>
              <DeliveryIllustration />
            </div>
          </section>

          <section className="mt-6" aria-labelledby="our-values-title">
            <h2
              id="our-values-title"
              className="mb-3 text-center text-xl font-extrabold text-[var(--text)]"
            >
              Our values
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-4"
                >
                  <span className={`grid h-9 w-9 place-items-center rounded-xl ${value.color}`}>
                    <ValueIcon name={value.icon} />
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[var(--text)]">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-6" aria-labelledby="team-title">
            <h2
              id="team-title"
              className="mb-3 text-center text-xl font-extrabold text-[var(--text)]"
            >
              The team
            </h2>
            <ul className="mx-auto grid max-w-[740px] grid-cols-2 gap-4 sm:grid-cols-4">
              {team.map((person) => (
                <li key={person.initials} className="flex flex-col items-center text-center">
                  <span className={`grid h-16 w-16 place-items-center rounded-full text-2xl font-extrabold text-white ${person.color}`}>
                    {person.initials}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[var(--text)]">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {person.role}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Home4/>
      <Footer />
    </div>
  );
}
