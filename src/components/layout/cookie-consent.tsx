"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export const consentKey = "techhire-cookie-consent";

/** Asks about analytics, so it appears only when analytics are set up. */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const consent = window.localStorage.getItem(consentKey);
      setVisible(!consent && Boolean(process.env.NEXT_PUBLIC_GA_ID));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const accept = (value: "accepted" | "essential") => {
    window.localStorage.setItem(consentKey, value);
    window.dispatchEvent(new Event("consent-change"));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="cookie-consent" role="region" aria-label="Cookie consent">
      <p>
        We use essential storage to keep this website working and optional
        analytics only where consent is given.
      </p>
      <div>
        <Link href="/cookie-policy">Cookie policy</Link>
        <button type="button" className="cookie-button cookie-button-muted" onClick={() => accept("essential")}>
          Essential only
        </button>
        <button type="button" className="cookie-button" onClick={() => accept("accepted")}>
          Accept optional
        </button>
      </div>
    </aside>
  );
}
