"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { consentKey } from "./cookie-consent";

const id = process.env.NEXT_PUBLIC_GA_ID;
const subscribe = (changed: () => void) => {
  window.addEventListener("consent-change", changed);
  return () => window.removeEventListener("consent-change", changed);
};

/** Google Analytics. Loads only when NEXT_PUBLIC_GA_ID is set and the visitor has accepted it. */
export function Analytics() {
  const accepted = useSyncExternalStore(subscribe, () => window.localStorage.getItem(consentKey) === "accepted", () => false);
  if (!id || !/^G-[A-Z0-9]+$/.test(id) || !accepted) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <Script id="analytics">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${id}")`}</Script>
    </>
  );
}
