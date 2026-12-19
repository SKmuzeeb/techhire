import Link from "next/link";
import { siteConfig } from "@/config/site";
import { markPieces } from "./logo-mark";

export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      {markPieces.map(({ x, y, w, h, link }) => (
        <rect key={x} x={x} y={y} width={w} height={h} rx="1.7" fill={link ? "var(--sky)" : "currentColor"} />
      ))}
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="logo" href="/" aria-label={`${siteConfig.name} home`} onClick={onClick}>
      <LogoMark />
      <span>{siteConfig.logo.wordmark}</span>
    </Link>
  );
}

/** Shown on a full page load only: the four pieces meet, then the page is revealed. Pure CSS, so it can never get stuck. */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <LogoMark size={84} />
      <b>{siteConfig.logo.wordmark}</b>
    </div>
  );
}
