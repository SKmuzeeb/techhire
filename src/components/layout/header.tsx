"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { CTAButton } from "@/components/ui/cta-button";
import { Logo } from "@/components/ui/logo";

const describe = (href: string) => [...services, ...industries].find(({ slug }) => href.endsWith(`/${slug}`))?.summary;

/** Marks the section the visitor is in. Separate, so that only this part waits for the address. */
function Current({ href, onChange }: { href: string; onChange: (element: HTMLElement | null, current: boolean) => void }) {
  const pathname = usePathname();
  const marker = useRef<HTMLSpanElement>(null);
  const current = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  useEffect(() => onChange(marker.current?.parentElement ?? null, current), [current, onChange]);
  return <span ref={marker} hidden />;
}

const mark = (element: HTMLElement | null, current: boolean) => {
  if (!element) return;
  element.dataset.current = String(current);
  if (element instanceof HTMLAnchorElement) {
    if (current) element.setAttribute("aria-current", "page");
    else element.removeAttribute("aria-current");
  }
};

export function Header() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const openedByHover = useRef(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMegaOpen(false);
      openedByHover.current = false;
      if (servicesRef.current?.contains(document.activeElement)) servicesButton.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [megaOpen]);

  // A modal <dialog> gives focus containment, Escape and focus restoration natively.
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (panelOpen && !element.open) element.showModal();
    if (!panelOpen && element.open) element.close();
    document.documentElement.style.overflow = panelOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [panelOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setPanelOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const hoverOpen = useCallback((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    openedByHover.current = true;
    setMegaOpen(true);
  }, []);
  const hoverClose = useCallback((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    openedByHover.current = false;
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  }, []);
  // With a mouse, hover has already opened the menu. The first click keeps it open; the next one closes it.
  const toggleMega = () => {
    const keepOpen = openedByHover.current;
    openedByHover.current = false;
    setMegaOpen((open) => keepOpen || !open);
  };
  const closePanel = () => setPanelOpen(false);

  return (
    <header className="head">
      <div className="head-in">
        <Logo />

        <nav className="head-nav" aria-label="Primary">
          {siteConfig.navigation.map((item) =>
            item.children ? (
              <div
                key={item.label}
                ref={servicesRef}
                className="head-services"
                onPointerEnter={hoverOpen}
                onPointerLeave={hoverClose}
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
                }}
              >
                <button
                  ref={servicesButton}
                  type="button"
                  className="head-link"
                  aria-expanded={megaOpen}
                  aria-controls="services-menu"
                  onClick={toggleMega}
                >
                  {item.label}
                  <ChevronDown aria-hidden="true" size={15} />
                  <Suspense fallback={null}><Current href="/services" onChange={mark} /></Suspense>
                </button>
                <div id="services-menu" className="mega" hidden={!megaOpen}>
                  <div className="mega-in" data-lenis-prevent>
                    {item.children.map((group) => (
                      <div key={group.label}>
                        <p className="mega-label">{group.label}</p>
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link href={link.href} onClick={() => setMegaOpen(false)}>
                                <b>{link.label}</b>
                                <span>{describe(link.href)}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link className="mega-all" href="/services" onClick={() => setMegaOpen(false)}>
                      All services
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link className="head-link" href={item.href} key={item.label}>
                {item.label}
                <Suspense fallback={null}><Current href={item.href} onChange={mark} /></Suspense>
              </Link>
            ),
          )}
        </nav>

        <CTAButton href="/get-a-quote" className="head-cta" arrow={false}>
          Get a Price
        </CTAButton>
        <button type="button" className="head-toggle" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setPanelOpen(true)}>
          <Menu aria-hidden="true" size={22} />
        </button>
      </div>

      <dialog ref={dialog} className="panel" aria-label="Menu" data-lenis-prevent onClose={closePanel}>
        <div className="panel-top">
          <Logo onClick={closePanel} />
          <button type="button" className="head-toggle" aria-label="Close menu" onClick={closePanel}>
            <X aria-hidden="true" size={22} />
          </button>
        </div>
        <nav aria-label="Mobile">
          {siteConfig.navigation.map((item) =>
            item.children ? (
              <details key={item.label}>
                <summary>
                  {item.label}
                  <ChevronDown aria-hidden="true" size={20} />
                </summary>
                <div>
                  <Link href="/services" onClick={closePanel}>All services</Link>
                  {item.children.map((group) => (
                    <div key={group.label} className="panel-group">
                      <p>{group.label}</p>
                      {group.links.map((link) => (
                        <Link key={link.href} href={link.href} onClick={closePanel}>{link.label}</Link>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={item.label} className="panel-link" href={item.href} onClick={closePanel}>{item.label}</Link>
            ),
          )}
        </nav>
        <div className="panel-cta" onClick={closePanel}>
          <CTAButton href="/get-a-quote">Get a Price</CTAButton>
        </div>
      </dialog>
    </header>
  );
}
