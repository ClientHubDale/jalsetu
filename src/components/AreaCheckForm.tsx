"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const servedAreas = [
  "ghaziabad",
  "indirapuram",
  "vaishali",
  "noida",
  "delhi",
  "crossings republik",
  "vasundhara",
  "raj nagar",
  "shipra",
];

export default function AreaCheckForm() {
  const [area, setArea] = useState("");
  const [result, setResult] = useState("");
  const [isServed, setIsServed] = useState<boolean | null>(null);

  function checkArea(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedArea = area.trim().toLocaleLowerCase();

    if (!normalizedArea) {
      setIsServed(false);
      setResult("Enter your area to check availability.");
      return;
    }

    const available = servedAreas.some((servedArea) => normalizedArea.includes(servedArea));
    setIsServed(available);
    setResult(
      available
        ? `Great news — JalSetu is available in ${area.trim()}.`
        : `We’re not in ${area.trim()} yet. We’re adding more areas soon.`,
    );
  }

  return (
    <form className="area-check" onSubmit={checkArea}>
      <div className="area-input-wrap">
        <input
          aria-label="Enter your area"
          value={area}
          onChange={(event) => {
            setArea(event.target.value);
            setResult("");
          }}
          placeholder="Enter your area, e.g. Indirapuram"
        />
      </div>
      <button type="submit" className="area-check-button">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
        Check my area
      </button>
      <p className={`area-result${isServed === null ? "" : isServed ? " success" : " error"}`} aria-live="polite">{result}</p>
    </form>
  );
}
