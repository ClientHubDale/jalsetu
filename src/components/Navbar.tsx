
"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type ThemeMode = "dark" | "light" | "system";

const themeStorageKey = "jalsetu-theme";
const themeChangeEvent = "jalsetu-theme-change";

const navItems = [
  "Home",
  "How it works",
  "How to use",
  "Become a Vendor",
  "Areas served",
  "FAQs",
  "About us",
  "Contact us",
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

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === "dark") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (mode === "light") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect
        x="3"
        y="4"
        width="18"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8 21h8m-4-4v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ThemeSelector({
  mode,
  onChange,
}: {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nav-border)] text-[var(--nav-text)] transition hover:bg-[var(--nav-hover)]"
        aria-label={`Color theme: ${mode}`}
        aria-expanded={isOpen}
        aria-controls={menuId}
        title={`Color theme: ${mode}`}
        onClick={() => setIsOpen((open) => !open)}
      >
        <ThemeIcon mode={mode} />
      </button>

      {isOpen && (
        <div
          id={menuId}
          className="absolute right-0 top-full z-[100] mt-2 w-44 rounded-xl border border-[var(--nav-border)] bg-[var(--nav-dropdown)] p-2 text-[var(--nav-text)] shadow-xl"
        >
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide opacity-60">
            Select Theme
          </p>

          {(["system", "light", "dark"] as const).map((theme) => (
            <button
              key={theme}
              type="button"
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm capitalize transition hover:bg-[var(--nav-hover)] ${
                mode === theme ? "bg-[var(--nav-hover)]" : ""
              }`}
              aria-pressed={mode === theme}
              onClick={() => {
                onChange(theme);
                setIsOpen(false);
              }}
            >
              <ThemeIcon mode={theme} />
              {theme}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [language, setLanguage] = useState("English");
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const currentActiveItem =
    pathname === "/contact-us"
      ? "Contact us"
      : pathname === "/areas-served"
        ? "Areas served"
        : pathname === "/about-us"
          ? "About us"
          : pathname === "/faqs"
            ? "FAQs"
            : pathname === "/become-a-vendor"
              ? "Become a Vendor"
              : pathname === "/how-it-works"
                ? "How it works"
                : activeItem;

  const themeMode = useSyncExternalStore(
    subscribeToThemeMode,
    getThemeMode,
    getServerThemeMode
  );

  // Apply dark / light theme
  useEffect(() => {
    const systemTheme = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const applyTheme = () => {
      const resolvedTheme =
        themeMode === "system"
          ? systemTheme.matches
            ? "dark"
            : "light"
          : themeMode;

      document.documentElement.dataset.theme = resolvedTheme;
      document.documentElement.style.colorScheme = resolvedTheme;
    };

    applyTheme();

    if (themeMode === "system") {
      systemTheme.addEventListener("change", applyTheme);

      return () => {
        systemTheme.removeEventListener("change", applyTheme);
      };
    }
  }, [themeMode]);

  const changeTheme = (mode: ThemeMode) => {
    localStorage.setItem(themeStorageKey, mode);
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  const handleNavigation = (item: string) => {
    setActiveItem(item);
    setIsMenuOpen(false);
  };

  return (
    <header className="app-navbar sticky top-0 z-50 w-full border-b border-[var(--nav-border)] bg-[var(--nav-bg)] text-[var(--nav-text)] shadow-sm transition-colors duration-300">

      {/* NAVBAR MAIN CONTAINER */}
      <div className="mx-auto flex min-h-[84px] max-w-[1456px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

        {/* LOGO */}
        <button
          type="button"
          className="app-brand flex shrink-0 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left sm:gap-3"
          onClick={() => handleNavigation("Home")}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 40 44"
            className="h-9 w-8 sm:h-10 sm:w-9"
          >
            <path
              d="M20 2C15 10 5 19 5 28a15 15 0 0 0 30 0C35 19 25 10 20 2Z"
              fill="#0879c9"
            />
            <text
              x="20"
              y="33"
              fill="white"
              fontFamily="Arial, sans-serif"
              fontSize="18"
              fontWeight="700"
              textAnchor="middle"
            >
              J
            </text>
          </svg>

          <span className="text-xl font-bold tracking-tight sm:text-2xl">
            JalSetu
          </span>
        </button>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 2xl:flex">
          {navItems.map((item) =>
            item === "Home" ? (
              <Link
                key={item}
                href="/#home"
                onClick={() => handleNavigation(item)}
                className={`app-nav-link whitespace-nowrap rounded-xl px-2 py-2.5 text-[13px] font-medium transition-all duration-300 2xl:px-2.5 2xl:text-[15px] ${
                  currentActiveItem === item
                    ? "app-nav-link-active bg-[#153c5b] text-[#77c3ff]"
                    : "text-[var(--nav-muted)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-text)]"
                }`}
              >
                {item}
              </Link>
            ) : item === "How it works" ||
              item === "Become a Vendor" ||
              item === "Areas served" ||
              item === "FAQs" ||
              item === "About us" ||
              item === "Contact us" ? (
              <Link
                key={item}
                href={
                  item === "How it works"
                    ? "/how-it-works"
                    : item === "Become a Vendor"
                      ? "/become-a-vendor"
                      : item === "Areas served"
                        ? "/areas-served"
                        : item === "FAQs"
                          ? "/faqs"
                          : item === "About us"
                            ? "/about-us"
                            : "/contact-us"
                }
                onClick={() => handleNavigation(item)}
                className={`app-nav-link whitespace-nowrap rounded-xl px-2 py-2.5 text-[13px] font-medium transition-all duration-300 2xl:px-2.5 2xl:text-[15px] ${
                  currentActiveItem === item
                    ? "app-nav-link-active bg-[#153c5b] text-[#77c3ff]"
                    : "text-[var(--nav-muted)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-text)]"
                }`}
              >
                {item}
              </Link>
            ) : (
              <button
                type="button"
                key={item}
                onClick={() => handleNavigation(item)}
                className={`app-nav-link cursor-pointer border-0 bg-transparent whitespace-nowrap rounded-xl px-2 py-2.5 text-[13px] font-medium transition-all duration-300 2xl:px-2.5 2xl:text-[15px] ${
                  currentActiveItem === item
                    ? "app-nav-link-active bg-[#153c5b] text-[#77c3ff]"
                    : "text-[var(--nav-muted)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-text)]"
                }`}
              >
                {item}
              </button>
            ),
          )}
        </nav>

        {/* RIGHT SIDE CONTROLS */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* LANGUAGE */}
           <div className="relative hidden md:block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-11 items-center gap-2 rounded-xl border border-[var(--nav-border)] px-4 text-sm font-medium text-[var(--nav-text)] transition hover:bg-[var(--nav-hover)]"
      >
        {language}
        <span className="text-xs">
          <svg className="w-6 h-2 text-gray-800 dark:text-white light:text-black" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 8">
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 5.326 5.7a.909.909 0 0 0 1.348 0L13 1"/>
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

          {/* DOWNLOAD APP */}
          <button
            type="button"
            className="hidden cursor-pointer items-center gap-2 rounded-xl border-0 bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:brightness-110 2xl:flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download App
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--nav-border)] text-[var(--nav-text)] transition hover:bg-[var(--nav-hover)] 2xl:hidden"
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE / TABLET NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`grid transition-all duration-300 ease-in-out 2xl:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-1 border-t border-[var(--nav-border)] bg-[var(--nav-bg)] px-4 pb-4 pt-3 sm:px-6 lg:px-8">

            {navItems.map((item) =>
              item === "Home" ? (
                <Link
                  key={item}
                  href="/#home"
                  onClick={() => handleNavigation(item)}
                  className={`app-nav-link rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    currentActiveItem === item
                      ? "app-nav-link-active bg-[#153c5b] text-[#77c3ff]"
                      : "text-[var(--nav-muted)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-text)]"
                  }`}
                >
                  {item}
                </Link>
              ) : item === "How it works" ||
                item === "Become a Vendor" ||
                item === "Areas served" ||
                item === "FAQs" ||
                item === "About us" ||
                item === "Contact us" ? (
                <Link
                  key={item}
                  href={
                    item === "How it works"
                      ? "/how-it-works"
                      : item === "Become a Vendor"
                        ? "/become-a-vendor"
                        : item === "Areas served"
                          ? "/areas-served"
                          : item === "FAQs"
                            ? "/faqs"
                            : item === "About us"
                              ? "/about-us"
                              : "/contact-us"
                  }
                  onClick={() => handleNavigation(item)}
                  className={`app-nav-link rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    currentActiveItem === item
                      ? "app-nav-link-active bg-[#153c5b] text-[#77c3ff]"
                      : "text-[var(--nav-muted)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-text)]"
                  }`}
                >
                  {item}
                </Link>
              ) : (
                <button
                  type="button"
                  key={item}
                  onClick={() => handleNavigation(item)}
                  className={`app-nav-link cursor-pointer border-0 bg-transparent text-left rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    activeItem === item
                      ? "app-nav-link-active bg-[#153c5b] text-[#77c3ff]"
                      : "text-[var(--nav-muted)] hover:bg-[var(--nav-hover)] hover:text-[var(--nav-text)]"
                  }`}
                >
                  {item}
                </button>
              ),
            )}

            {/* MOBILE DOWNLOAD BUTTON */}
            <button
              type="button"
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-0 bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Download App
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
