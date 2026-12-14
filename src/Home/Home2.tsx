const updates = [
  {
    title: "Free listing for vendors",
    description: "Know a water vendor? Invite them to JalSetu.",
    action: "Become a Vendor",
    href: "#become-a-vendor",
    color: "blue",
  },
  {
    title: "Set a repeat plan",
    description: "Daily or weekly jars, confirmed automatically.",
    action: "How it works",
    href: "#how-it-works",
    color: "purple",
  },
  {
    title: "Now in Noida & Delhi",
    description: "Sector 18 to Laxmi Nagar — check your area.",
    action: "See areas",
    href: "#areas-served",
    color: "teal",
  },
] as const;

function ChevronRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function Home2() {
  return (
    <section className="updates-section" aria-labelledby="updates-title">
      <div className="updates-shell">
        <h2 id="updates-title">What&apos;s new</h2>
        <div className="updates-grid">
          {updates.map((update) => (
            <article className={`update-card update-card-${update.color}`} id={update.color === "teal" ? "areas-served" : undefined} key={update.title}>
              <div className="update-card-copy">
                <h3>{update.title}</h3>
                <p>{update.description}</p>
                <a href={update.href}>
                  {update.action}
                  <ChevronRight />
                </a>
              </div>
              <span className="update-card-orb" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
