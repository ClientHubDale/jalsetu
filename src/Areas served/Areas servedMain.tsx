"use client";

import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

type ServiceArea = {
  id: string;
  name: string;
  city: string;
  pincode: string;
  vendorText: string;
  status: "live" | "coming-soon";
  x: number;
  y: number;
};

const serviceAreas: ServiceArea[] = [
  { id: "connaught-place", name: "Connaught Place", city: "Delhi", pincode: "110001", vendorText: "1 vendor", status: "live", x: 535, y: 145 },
  { id: "karol-bagh", name: "Karol Bagh", city: "Delhi", pincode: "110005", vendorText: "Coming soon", status: "coming-soon", x: 470, y: 180 },
  { id: "lajpat-nagar", name: "Lajpat Nagar", city: "Delhi", pincode: "110092", vendorText: "Vendors joining", status: "live", x: 600, y: 340 },
  { id: "laxmi-nagar", name: "Laxmi Nagar", city: "Delhi", pincode: "110092", vendorText: "1 vendor", status: "live", x: 655, y: 275 },
  { id: "preet-vihar", name: "Preet Vihar", city: "Delhi", pincode: "110092", vendorText: "1 vendor", status: "live", x: 680, y: 315 },
  { id: "mayur-vihar", name: "Mayur Vihar", city: "Delhi", pincode: "110091", vendorText: "Vendors joining", status: "live", x: 620, y: 280 },
  { id: "indirapuram", name: "Indirapuram", city: "Ghaziabad", pincode: "201014", vendorText: "5 vendors", status: "live", x: 790, y: 250 },
  { id: "vaishali", name: "Vaishali", city: "Ghaziabad", pincode: "201010", vendorText: "5 vendors", status: "live", x: 740, y: 220 },
  { id: "vasundhara", name: "Vasundhara", city: "Ghaziabad", pincode: "201012", vendorText: "5 vendors", status: "live", x: 845, y: 205 },
  { id: "raj-nagar-extension", name: "Raj Nagar Extension", city: "Ghaziabad", pincode: "201017", vendorText: "Vendors joining", status: "live", x: 900, y: 140 },
  { id: "kavi-nagar", name: "Kavi Nagar", city: "Ghaziabad", pincode: "201002", vendorText: "1 vendor", status: "live", x: 840, y: 315 },
  { id: "crossings-republik", name: "Crossings Republik", city: "Ghaziabad", pincode: "201016", vendorText: "Vendors joining", status: "live", x: 940, y: 355 },
  { id: "sector-18", name: "Sector 18", city: "Noida", pincode: "201301", vendorText: "1 vendor", status: "live", x: 500, y: 365 },
  { id: "sector-62", name: "Sector 62", city: "Noida", pincode: "201309", vendorText: "Vendors joining", status: "live", x: 640, y: 165 },
  { id: "sector-50", name: "Sector 50", city: "Noida", pincode: "201301", vendorText: "2 vendors", status: "live", x: 560, y: 300 },
  { id: "sector-76", name: "Sector 76", city: "Noida", pincode: "201304", vendorText: "1 vendor", status: "live", x: 595, y: 390 },
  { id: "greater-noida-west", name: "Greater Noida West", city: "Noida", pincode: "201318", vendorText: "Vendors joining", status: "live", x: 705, y: 430 },
  { id: "sector-137", name: "Sector 137", city: "Noida", pincode: "201305", vendorText: "Coming soon", status: "coming-soon", x: 390, y: 455 },
];

const cities = ["Delhi", "Ghaziabad", "Noida"] as const;
const initialSelectedArea =
  serviceAreas.find((area) => area.id === "mayur-vihar") ?? serviceAreas[0];

function AreaMap({ area }: { area: ServiceArea }) {
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[#172635] sm:min-h-[400px]">
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-labelledby="area-map-title area-map-description"
        preserveAspectRatio="xMidYMid slice"
      >
        <title id="area-map-title">Service area map preview</title>
        <desc id="area-map-description">
          Illustrative map preview centered on {area.name}, {area.city}. The
          drawing is not to scale.
        </desc>
        <defs>
          <pattern id="map-grid" width="82" height="82" patternUnits="userSpaceOnUse">
            <path d="M82 0H0V82" fill="none" stroke="#293b4b" strokeWidth="3" />
          </pattern>
        </defs>
        <rect width="1000" height="500" fill="#192a38" />
        <rect width="1000" height="500" fill="url(#map-grid)" />
        <path
          d="M-20 23h1060M-20 104h1060M-20 191h1060M-20 276h1060M-20 366h1060M-20 452h1060"
          stroke="#223646"
          strokeWidth="11"
          opacity=".7"
        />
        <path
          d="M95-20v550M205-20v550M318-20v550M428-20v550M538-20v550M648-20v550M758-20v550M868-20v550"
          stroke="#223646"
          strokeWidth="10"
          opacity=".65"
        />
        <path
          d="M180-30c-12 124 30 156 7 274s17 159-9 286M365-30c25 126-20 177 13 281s-12 165 12 278M735-30c-23 142 30 194 0 308s23 156-2 251"
          stroke="#315979"
          strokeWidth="29"
          opacity=".78"
        />
        <path
          d="M-10 130c177 32 270-40 415 3s267 30 605-24M-10 414c169-44 288 8 432-16s284-26 592 37"
          stroke="#5b5236"
          strokeWidth="9"
          opacity=".9"
        />
        <path d="M45 30c60-23 117-2 143 37s14 90-35 111-120 9-145-32S-7 51 45 30Z" fill="#163a2b" />
        <path d="M743 318c47-37 117-26 141 17s-3 100-53 111-116-8-120-54 9-58 32-74Z" fill="#183c2b" />
        <path d="M265 313c39-30 98-18 113 20s-9 75-54 77-90-12-88-48 12-36 29-49Z" fill="#183b2c" />
        <text x="90" y="286" fill="#92a8ba" fontSize="27" fontWeight="700">Delhi</text>
        <text x="780" y="123" fill="#92a8ba" fontSize="24" fontWeight="700">Ghaziabad</text>
        <text x="370" y="467" fill="#92a8ba" fontSize="25" fontWeight="700">Noida</text>
        <g transform={`translate(${area.x} ${area.y})`}>
          <circle r="66" fill="#00b6c4" fillOpacity=".08" stroke="#00b6c4" strokeWidth="2" />
          <rect x="-112" y="-75" width="224" height="36" rx="18" fill="#e47720" />
          <text
            x="0"
            y="-51"
            fill="white"
            fontSize="21"
            fontWeight="700"
            textAnchor="middle"
          >
            {area.name}
          </text>
          <path
            d="M0 17c-14-17-23-27-23-40a23 23 0 1 1 46 0C23-10 14 0 0 17Z"
            fill="#f08a32"
            stroke="white"
            strokeWidth="4"
          />
          <circle cy="-23" r="8" fill="white" />
        </g>
      </svg>
    </div>
  );
}

export default function AreasServedMain() {
  const [query, setQuery] = useState("");
  const [selectedArea, setSelectedArea] =
    useState<ServiceArea>(initialSelectedArea);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredAreas = serviceAreas.filter((area) =>
    `${area.name} ${area.city} ${area.pincode} ${area.vendorText}`
      .toLocaleLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <div className="app-shell">
      <Navbar />
      <main className="px-4 pb-14 pt-9 sm:px-6 sm:pt-11">
        <section className="mx-auto max-w-[1048px]" aria-labelledby="areas-title">
          <header className="mb-7 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#103b40] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#45d8d0]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3V6Z" />
                <path d="M9 3v15m6-12v15" />
              </svg>
              Areas served
            </span>
            <h1
              id="areas-title"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Cities and areas we serve
            </h1>
            <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
              JalSetu is live in 16 areas across Ghaziabad, Noida and Delhi,
              and growing every month.
            </p>
          </header>

          <div className="grid items-start gap-4 lg:grid-cols-[303px_minmax(0,1fr)]">
            <section aria-label="Search and browse service areas">
              <label className="flex h-[38px] items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-[var(--muted)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search your area"
                  aria-label="Search areas by area, city, or PIN code"
                  className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
                />
              </label>

              <div className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Availability summary">
                <span className="rounded-full bg-[#123a2e] px-2.5 py-1 text-[11px] font-bold text-[#4cda9c]">Live · 16</span>
                <span className="rounded-full bg-[#433317] px-2.5 py-1 text-[11px] font-bold text-[#f5b346]">Coming soon · 2</span>
                <span className="rounded-full bg-[#18344c] px-2.5 py-1 text-[11px] font-bold text-[#68baf8]">Cities · 3</span>
              </div>

              <div className="mt-2 space-y-3">
                {cities.map((city) => {
                  const cityAreas = filteredAreas.filter((area) => area.city === city);
                  if (cityAreas.length === 0) return null;

                  return (
                    <section key={city} aria-label={`${city} areas`}>
                      <h2 className="mb-1.5 flex items-center gap-2 px-0.5 text-sm font-bold text-[var(--text)]">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--muted)]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        {city}
                        <span className="rounded-full bg-[#20364a] px-2 py-0.5 text-[10px] text-[#91a9bd]">
                          {cityAreas.length}
                        </span>
                      </h2>
                      <ul className="space-y-1.5">
                        {cityAreas.map((area) => {
                          const isSelected = selectedArea.id === area.id;
                          return (
                            <li key={area.id}>
                              <button
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setSelectedArea(area)}
                                className={`flex min-h-[56px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${
                                  isSelected
                                    ? "border-[#3483b8] bg-[#162b3e]"
                                    : "border-[var(--line)] bg-[var(--surface)] hover:border-[#3a719a]"
                                }`}
                              >
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-bold text-[var(--text)]">
                                    {area.name}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-[var(--muted)]">
                                    {area.pincode} · {area.vendorText}
                                  </span>
                                </span>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${
                                    area.status === "live"
                                      ? "bg-[#123a2e] text-[#4cda9c]"
                                      : "bg-[#433317] text-[#f5b346]"
                                  }`}
                                >
                                  {area.status === "live" ? "Live" : "Coming soon"}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  );
                })}
                {filteredAreas.length === 0 && (
                  <p className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm text-[var(--muted)]" role="status">
                    No matching area found. Try a city name or PIN code.
                  </p>
                )}
              </div>
            </section>

            <aside className="lg:sticky lg:top-28">
              <AreaMap area={selectedArea} />
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-xl border border-t-0 border-[var(--line)] bg-[var(--surface)] px-3 py-2.5">
                <div>
                  <p className="text-sm font-bold text-[var(--text)]">
                    {selectedArea.name} · {selectedArea.city} {selectedArea.pincode}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {selectedArea.vendorText === "Coming soon"
                      ? "Coming soon"
                      : selectedArea.vendorText}
                  </p>
                </div>
                <a
                  href="#download"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-3 text-xs font-bold text-white transition hover:brightness-110"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download App
                </a>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-[11px] text-[var(--muted)]">
                <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#1688d2]" />Live</span>
                <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#8999a8]" />Coming soon</span>
                <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#087c83]" />Areas served</span>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
