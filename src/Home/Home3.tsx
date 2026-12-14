const workflowSteps = [
  {
    title: "Allow location",
    description: "The app finds your address, or you can move a pin on the map.",
    artwork: "location",
  },
  {
    title: "Compare vendors and prices",
    description: "See every vendor who delivers to you, cheapest first, with ratings and discounts.",
    artwork: "compare",
  },
  {
    title: "Order jars",
    description: "Pick the number of jars, deliver now or schedule a slot. Pay on delivery.",
    artwork: "jars",
  },
  {
    title: "Track and receive",
    description: "Follow the order live, share the OTP at the door and hand over empty jars.",
    artwork: "delivery",
  },
] as const;

function StepArtwork({ kind }: { kind: (typeof workflowSteps)[number]["artwork"] }) {
  if (kind === "location") {
    return (
      <svg viewBox="0 0 280 190" aria-hidden="true">
        <circle cx="140" cy="95" r="76" fill="#17334c" />
        <circle cx="140" cy="95" r="52" fill="#123a3b" />
        <ellipse cx="140" cy="151" rx="27" ry="7" fill="#0a4d51" />
        <path d="M140 41c-22 0-39 17-39 39 0 29 39 70 39 70s39-41 39-70c0-22-17-39-39-39Z" fill="#0b70b7" />
        <circle cx="140" cy="81" r="13" fill="#fff" />
      </svg>
    );
  }

  if (kind === "compare") {
    return (
      <svg viewBox="0 0 280 190" aria-hidden="true">
        <rect x="38" y="17" width="204" height="156" rx="22" fill="#123e3c" />
        {[0, 1, 2].map((row) => {
          const y = 40 + row * 43;
          return (
            <g key={row}>
              <rect x="59" y={y} width="162" height="34" rx="11" fill="#0e1c2a" stroke={row === 0 ? "#18bd7c" : "#294056"} strokeWidth={row === 0 ? "2" : "1"} />
              <rect x="69" y={y + 7} width="12" height="21" rx="3" fill="#60c5eb" />
              <rect x="72" y={y + 3} width="6" height="5" rx="2" fill="#1683bb" />
              <path d={`M91 ${y + 12}h45M91 ${y + 21}h32`} stroke="#344c63" strokeWidth="5" strokeLinecap="round" />
              <text x="205" y={y + 23} fill={row === 0 ? "#30d994" : "#e4eef7"} fontSize="14" fontWeight="700" textAnchor="end">₹{[30, 35, 42][row]}</text>
            </g>
          );
        })}
        <rect x="162" y="28" width="56" height="15" rx="7.5" fill="#17945e" />
        <text x="190" y="39" fill="white" fontSize="8" fontWeight="700" textAnchor="middle">LOWEST</text>
      </svg>
    );
  }

  if (kind === "jars") {
    return (
      <svg viewBox="0 0 280 190" aria-hidden="true">
        <circle cx="140" cy="92" r="74" fill="#17334c" />
        <g fill="#5fc4e8" stroke="#a5e9ff" strokeWidth="2">
          <path d="M97 48h29v8l7 8v66a8 8 0 0 1-8 8h-27a8 8 0 0 1-8-8V64l7-8Z" />
          <path d="M102 42h19v7h-19z" fill="#1579b7" stroke="none" />
          <path d="M150 64h25v7l6 7v52a7 7 0 0 1-7 7h-23a7 7 0 0 1-7-7V78l6-7Z" />
          <path d="M155 58h16v7h-16z" fill="#1579b7" stroke="none" />
        </g>
        <path d="M103 69v54m52 20V83" stroke="#d0f6ff" strokeWidth="3" strokeLinecap="round" opacity=".72" />
        <rect x="91" y="151" width="98" height="25" rx="12.5" fill="#086cb4" />
        <text x="140" y="168" fill="white" fontSize="13" fontWeight="700" textAnchor="middle">+ 2 JARS</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 190" aria-hidden="true">
      <rect x="37" y="18" width="206" height="154" rx="22" fill="#103c30" />
      <path d="M61 142c32-8 35-31 67-32 28-1 38-15 53-34 11-13 18-19 34-25" fill="none" stroke="#1388c9" strokeWidth="4" strokeDasharray="8 7" />
      <g transform="translate(69 104)">
        <circle cx="17" cy="27" r="7" fill="#1a2634" stroke="#7591a8" strokeWidth="3" />
        <circle cx="55" cy="27" r="7" fill="#1a2634" stroke="#7591a8" strokeWidth="3" />
        <path d="M8 21h46l-8-13H27l-8 8H8Z" fill="#0ea4ac" />
        <path d="M27 8v-7h13v7m9 5h9l5 8" fill="none" stroke="#42d0da" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="25" y="-8" width="12" height="18" rx="3" fill="#63c4e9" />
        <rect x="27" y="-12" width="8" height="5" rx="2" fill="#197cb7" />
      </g>
      <circle cx="214" cy="51" r="13" fill="#159869" />
      <path d="m208 51 4 4 8-9" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="158" y="118" width="66" height="35" rx="10" fill="#10253a" stroke="#23465a" />
      <text x="191" y="131" fill="#9aafc2" fontSize="7" textAnchor="middle">OTP</text>
      <text x="191" y="145" fill="#1685df" fontSize="13" fontWeight="700" letterSpacing="2" textAnchor="middle">4821</text>
    </svg>
  );
}

export default function Home3() {
  return (
    <section className="workflow-section" id="how-it-works" aria-labelledby="workflow-title">
      <div className="workflow-shell">
        <span id="how-to-use" className="workflow-anchor" aria-hidden="true" />
        <div className="workflow-heading">
          <h2 id="workflow-title">How JalSetu works</h2>
          <p>Four simple steps for customers and four for vendors.</p>
        </div>
        <div className="workflow-grid flex flex-col gap-8 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:gap-8 mb-14">
          {workflowSteps.map((step, index) => (
            <article className="workflow-card" key={step.title}>
              <span className="workflow-number">{index + 1}</span>
              <div className={`workflow-art workflow-art-${step.artwork}`}>
                <StepArtwork kind={step.artwork} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
          
        </div>
        <div className="flex justify-center mb-[-24]">
          {/* <a
              className="flex h-10 w-50 items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-xl font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              href="/how-it-works "
            >
              <span className="text-sm workflow ">How it works</span>
              <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 14 8" fill="none">
                  
                <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 8 14">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 13 5.7-5.326a.909.909 0 0 0 0-1.348L1 1" />
                </svg>
              </svg>
            </a> */}
            <a
               href="/how-it-works "
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-bold text-[var(--text)] transition hover:border-[#3a719a]"
            >
              How to works
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>
        </div>
      </div>
    </section>
  );
}
