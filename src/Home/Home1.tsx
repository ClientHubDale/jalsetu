import type { ReactNode } from "react";
import Link from "next/link";
import AreaCheckForm from "../components/AreaCheckForm";

const vendors = [
  { name: "Shree Balaji Water", area: "Indirapuram", rating: "4.8", price: "₹30", accent: "#27b878" },
  { name: "Sai Ram Water Supply", area: "Vaishali", rating: "4.7", price: "₹34", accent: "#258ee8" },
  { name: "Ganga Aqua Suppliers", area: "Noida", rating: "4.9", price: "₹35", accent: "#f28b43" },
];

type IconName = "drop" | "search" | "pin" | "star" | "home" | "orders" | "jar" | "profile" | "check" | "truck" | "wallet" | "store" | "arrow" | "play" | "download";
type IconSize = "sm" | "md" | "lg" | "xl" | "2xl";

const iconSizePixels: Record<IconSize, number> = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 22,
  "2xl": 24,
};

function Icon({ name, size, className = "" }: { name: IconName; size?: IconSize; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    drop: <path d="M12 2.5S5 10 5 15.5a7 7 0 0 0 14 0C19 10 12 2.5 12 2.5Z" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z" fill="currentColor" stroke="none" />,
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />,
    orders: <><path d="M6 3h12v18l-6-3-6 3V3Z" /><path d="M9 8h6m-6 4h6" /></>,
    jar: <><path d="M9 3h6v3l2 2v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8l2-2V3Z" /><path d="M9 6h6m-8 5h10" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    truck: <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7.5" cy="18" r="1.5" /><circle cx="17.5" cy="18" r="1.5" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18m-5 5h2" /></>,
    store: <><path d="M3 10h18l-2-6H5l-2 6Z" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    play: <path d="m7 4 13 8-13 8V4Z" fill="currentColor" stroke="none" />,
    download: <><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" /></>,
  };

  return (
    <svg aria-hidden="true" className={className} style={size ? { width: iconSizePixels[size], height: iconSizePixels[size] } : undefined} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function PhonePreview() {
  return (
    <div className="phone-wrap" aria-label="JalSetu app preview">
      <div className="phone-glow" />
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-topbar">
            <div className="phone-brand"><span className="phone-brand-mark"><Icon name="drop" /></span><span>Good morning, Rahul</span></div>
            <span className="phone-avatar">R</span>
          </div>
          <div className="phone-location"><Icon name="pin" /><span>Shakti Khand, Indirapuram</span><span className="phone-chevron">⌄</span></div>
          <div className="phone-title">Find water near you</div>
          <div className="phone-search"><Icon name="search" /><span>Search vendors by name</span></div>
          <div className="phone-results-label">NEARBY VENDORS <span>See all</span></div>
          <div className="phone-vendors">
            {vendors.map((vendor, index) => (
              <div className="phone-vendor" key={vendor.name}>
                <div className="phone-vendor-icon" style={{ background: `${vendor.accent}22`, color: vendor.accent }}><Icon name="drop" /></div>
                <div className="phone-vendor-info"><strong>{vendor.name}</strong><span><Icon name="star" /> {vendor.rating} <i>·</i> {vendor.area}</span></div>
                <div className="phone-price"><strong>{vendor.price}</strong><span>/ jar</span>{index === 0 && <small>BEST PRICE</small>}</div>
              </div>
            ))}
          </div>
          <div className="phone-nav">
            <span className="selected"><Icon name="home" />Home</span><span><Icon name="orders" />Orders</span><span><Icon name="jar" />Jars</span><span><Icon name="profile" />Me</span>
          </div>
        </div>
      </div>
      <div className="phone-float-card"><span className="float-check"><Icon name="check" /></span><span><strong>On the way!</strong><small>Your water is arriving soon</small></span><span className="float-drop"><Icon name="drop" /></span></div>
    </div>
  );
}

const stats = [
  { value: "10", label: "Live vendors" },
  { value: "1,000", label: "Happy customers" },
  { value: "5,413", label: "Jars delivered" },
  { value: "16", label: "Areas served" },
];

export default function Home1() {
  return (
    <>
      <section className="hero-section" id="home">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow"><span className="eyebrow-dot" /> Now delivering in Ghaziabad, Noida & Delhi</div>
            <h1>Water jars from nearby vendors, <span>at the best price.</span></h1>
            <p className="hero-description">Compare every verified 20-litre jar vendor who delivers to your door, order in a few taps, track the delivery and pay cash or UPI when the jars arrive</p>
            <div className="hero-actions">
              <a className="store-button" href="#download"><span className="store-icon"><Icon name="play" /></span><span><small>GET IT ON</small><strong>Google Play</strong></span></a>
              <a className="store-button" href="#download"><span className="store-icon apple-icon">A</span><span><small>Download on the</small><strong>App Store</strong></span></a>
            </div>
            <div className="hero-tools">
              <AreaCheckForm />
              <div className="qr-card">
                <div className="qr-art" aria-hidden="true">
                  <div className="qr-finder qr-finder-tl"><i /></div><div className="qr-finder qr-finder-tr"><i /></div><div className="qr-finder qr-finder-bl"><i /></div>
                  <span className="qr-noise" />
                  <span className="qr-logo"><Icon name="drop" /></span>
                </div>
                <div><strong>Scan to download</strong><span>Point your phone camera at the code to get the JalSetu app.</span></div>
              </div>
            </div>
          </div>
          <PhonePreview />
        </div>
      </section>

      <div className="stats-wrap" aria-label="JalSetu at a glance">
        {stats.map((stat) => <div className="stat-card" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
      </div>

      <section className="why-section section-shell" id="about-us">
        <div className="section-heading"><span className="section-kicker">A better way to get water</span><h2>Why JalSetu</h2><p>One app that works for the family ordering water and for the vendor delivering it.</p></div>
        <div className="why-grid">
          <article className="audience-card customer-card">
            <span className="card-eyebrow blue-eyebrow ">For customers</span>
            <h3>Water jars from nearby vendors, at the best price</h3>
            <p>Find the right water supplier for your home without calling around.</p>

            <ul className="benefit-list">
              <p className="font-semibold text-lg mb-[-0.5rem] " >Compare prices</p>
              <p className="font-semibold text-gray-500"> Price per jar shown upfront. The cheapest vendor is always on top and bulk discounts apply automatically. </p>
              <p className="font-semibold text-lg mb-[-0.5rem]">No phone numbers needed</p>
              <p className="font-semibold text-gray-500">  Order, chat and call inside the app. Your number stays private.</p>
              <p className="font-semibold text-lg mb-[-0.5rem]">Track every delivery</p>
              <p className="font-semibold text-gray-500">Live status, a 4-digit delivery OTP and a full bill for every order.</p>
              <p className="font-semibold text-lg mb-[-0.5rem]">Jar & deposit records</p>
              <p className="font-semibold text-gray-500">See how many jars you hold and the deposit you paid, vendor by vendor.</p>
            </ul>
            <a
              className="flex h-10 w-50 items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-xl font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              href="#how-it-works"
            >
              <span className="text-sm">How it works</span>
              <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 8 14" fill="none">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 13 5.7-5.326a.909.909 0 0 0 0-1.348L1 1" />
              </svg>
            </a>
            <div className="card-decoration customer-decoration"><Icon name="drop" /></div>
          </article>
          <article className="audience-card vendor-card" id="become-a-vendor">
            <span className="card-eyebrow teal-eyebrow">For vendors</span>
            <h3>Become a JalSetu vendor</h3>
            <p>Bring your water business online and reach more customers in your area.</p>
            <ul className="benefit-list"><li><span><Icon size="2xl" name="store" /></span><p className="font-semibold text-lg mb-[-0.5rem]">Free listing</p></li>
              <p className="font-semibold text-gray-500 ml-9">No commission and no fees at launch. Customers pay you directly by cash or UPI.</p>
              <li><span><Icon size="2xl" name="store" /></span><p className="font-semibold text-lg mb-[-0.5rem]">New customers</p></li> <p className="font-semibold text-gray-500 ml-9">Everyone in your delivery area can discover your shop and price.</p>
              <li><span><Icon size="md" name="wallet" /></span><p className="font-semibold text-lg mb-[-0.5rem]">Order records</p></li>
              <p className="font-semibold text-gray-500 ml-9">Every order, payment and empty jar recorded automatically. No more notebooks.</p>
              <li><span><Icon size="md" name="wallet" /></span><p className="font-semibold text-lg mb-[-0.5rem]">Your shop QR</p></li>
              <p className="font-semibold text-gray-500 ml-9">Share your shop link or QR sticker so existing customers order in one tap.</p>
            </ul>
            {/* <a className="text-link teal-link" href="#contact-us">Start selling <Icon name="arrow" /></a> */}
            <Link
              href="/become-a-vendor"
              className="flex h-10 w-60  items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-xl font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"

            >
              <span className="text-sm">Become a vendor </span>
              <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 8 14" fill="none">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 13 5.7-5.326a.909.909 0 0 0 0-1.348L1 1" />
              </svg>
            </Link>
            <div className="card-decoration vendor-decoration"><Icon name="store" /></div>
          </article>
        </div>
      </section>

    </>
  );
}
