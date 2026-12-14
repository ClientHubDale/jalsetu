"use client";
import { useState, useSyncExternalStore } from "react";
import StoreBadge from "./StoreBadge";

type ThemeMode = "dark" | "light" | "system";

const themeStorageKey = "jalsetu-theme";
const themeChangeEvent = "jalsetu-theme-change";

function subscribeToThemeMode(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getThemeMode(): ThemeMode {
  const storedTheme = localStorage.getItem(themeStorageKey);

  return storedTheme === "dark" ||
    storedTheme === "light" ||
    storedTheme === "system"
    ? storedTheme
    : "dark";
}

function getServerThemeMode(): ThemeMode {
  return "dark";
}

function ThemeSelector({
  mode,
  onChange,
}: {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}) {
  const nextMode = mode === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--nav-border)] text-[var(--nav-text)] transition hover:bg-[var(--nav-hover)]"
      aria-label={`Switch to ${nextMode} theme`}
      title={`Switch to ${nextMode} theme`}
      onClick={() => onChange(nextMode)}
    >
      {mode === "dark" ? (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

type FooterLinkGroup = {
  title: string;
  id?: string;
  links: { label: string; href: string }[];
};

const linkGroups: FooterLinkGroup[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "How to use", href: "#how-to-use" },
      { label: "Areas served", href: "#areas-served" },
      { label: "FAQs", href: "#faqs" },
    ],
  },
  {
    title: "Vendors",
    links: [
      { label: "Become a Vendor", href: "#become-a-vendor" },
      { label: "Register now", href: "#become-a-vendor" },
      { label: "Registering a shop", href: "#become-a-vendor" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about-us" },
      { label: "Contact us", href: "#contact-us" },
      { label: "Admin login", href: "#contact-us" },
    ],
  },
  {
    title: "Legal",
    id: "footer-legal",
    links: [
      { label: "Terms & conditions", href: "#footer-legal" },
      { label: "Privacy policy", href: "#footer-legal" },
      { label: "Cancellation policy", href: "#footer-legal" },
      { label: "Account deletion policy", href: "#footer-legal" },
    ],
  },
];


   const languages = [
    "English",
    "Hindi",
    "Bengali",
    "Punjabi",
    "Marathi",
    "Tamil",
    "Telugu",
    "Gujarati",
    "Kannada",
    "Malayalam",
    "Urdu",
  ];

function SocialLinks() {
  return (
    <div className="footer-socials" aria-label="Social media">
      <a href="#contact-us" aria-label="Facebook"><span aria-hidden="true">f</span></a>
      <a href="#contact-us" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg></a>
      <a href="#contact-us" aria-label="X"><span aria-hidden="true">𝕏</span></a>
      <a href="#contact-us" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" /></svg></a>
      <a href="#contact-us" aria-label="LinkedIn"><span aria-hidden="true">in</span></a>
    </div>
  );
}

export default function Footer() {
  const [language, setLanguage] = useState("English");
  const [isOpen, setIsOpen] = useState(false);
  const themeMode = useSyncExternalStore(
    subscribeToThemeMode,
    getThemeMode,
    getServerThemeMode,
  );

  const changeTheme = (mode: ThemeMode) => {
    localStorage.setItem(themeStorageKey, mode);
    const resolvedTheme =
      mode === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : mode;
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.style.colorScheme = resolvedTheme;
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  return (
    <>
      

      <footer className="full-footer" id="contact-us">
        <div className="footer-content">
          <div className="footer-overview">
            <a href="#home" className="footer-brand">
              <span className="footer-logo-mark" aria-hidden="true">
                <svg viewBox="0 0 40 44">
                  <path d="M20 2C15 10 5 19 5 28a15 15 0 0 0 30 0C35 19 25 10 20 2Z" fill="#0879c9" />
                  <text x="20" y="33" fill="white" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700" textAnchor="middle">J</text>
                </svg>
              </span>
              <span>JalSetu</span>
            </a>
            <p>Water jars from nearby vendors, at the best price.</p>
            <StoreBadge store="play" />
            <StoreBadge store="apple" />
            <SocialLinks />
          </div>

          {linkGroups.map((group) => (
            <nav className="footer-link-column" key={group.title} id={group.id} aria-label={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} 2026 JalSetu. All rights reserved. · Made for India 🇮🇳</span>
          <span>support@jalsetu.in</span>
           <div className="relative hidden md:block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-11 items-center gap-2 rounded-xl border border-[var(--nav-border)] px-4 text-sm font-medium text-[var(--nav-text)] transition hover:bg-[var(--nav-hover)]"
      >
        {language}
        <span className="text-xs">
          <svg className="w-6 h-2 text-gray-800 dark:text-white light:text-black" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 8">
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 5.326 5.7a.909.909 0 0 0 1.348 0L13 1"/>
    </svg> 
          </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-44 overflow-hidden rounded-xl border border-[var(--nav-border)] bg-white py-2 shadow-lg">
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => {
                setLanguage(lang);
                setIsOpen(false);
              }}
              className={`block w-full px-4 py-2 text-left text-sm transition hover:bg-gray-100 ${
                language === lang
                  ? "bg-gray-100 font-semibold text-blue-600"
                  : "text-gray-700"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      )}
    </div>

          {/* THEME SELECTOR */}
          <ThemeSelector
            mode={themeMode}
            onChange={changeTheme}
          />

        </div>
      </footer>
    </>
  );
}
