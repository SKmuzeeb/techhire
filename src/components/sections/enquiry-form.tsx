"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Bot, BriefcaseBusiness, Building2, Check, Gauge, Globe, Images, LayoutDashboard, MousePointerClick, Paintbrush, Rocket, Search, Send, ShoppingBag, Wrench, type LucideIcon } from "lucide-react";
import { pricing, siteConfig } from "@/config/site";
import { rupees } from "@/lib/contact";
import { services, type Service } from "@/data/services";
import "@/styles/enquiry.css";

const icons: Record<Service["slug"], LucideIcon> = {
  "website-development": BriefcaseBusiness,
  "corporate-websites": Building2,
  "portfolio-websites": Images,
  "landing-pages": MousePointerClick,
  "ecommerce-websites": ShoppingBag,
  "website-redesign": Paintbrush,
  "custom-web-applications": LayoutDashboard,
  "domain-management": Globe,
  "hosting-deployment": Rocket,
  "website-maintenance": Gauge,
  "technical-support": Wrench,
  "seo-optimization": Search,
  "ai-automation": Bot,
};
const budgets = ["Not sure yet", ...pricing.types.map(({ name, price }) => (price ? `${name}, ${rupees(price)}` : name))];
const timelines = ["As soon as possible", "Within a month", "1 to 3 months", "No fixed date"];

/** Ticks the service named in the address, for example /get-a-quote?service=landing-pages. */
function ServicePicker() {
  const wanted = useSearchParams().get("service");
  return <ServiceOptions key={wanted} wanted={wanted} />;
}

function ServiceOptions({ wanted }: { wanted?: string | null }) {
  return (
    <div className="pick">
      {services.map(({ slug, title, summary }) => {
        const Icon = icons[slug];
        return (
          <label key={slug}>
            <input type="checkbox" name="services" value={title} defaultChecked={slug === wanted} />
            <span><Icon aria-hidden="true" size={24} strokeWidth={1.8} /><b>{title}</b><small>{summary}</small><i aria-hidden="true"><Check size={14} strokeWidth={3.5} /></i></span>
          </label>
        );
      })}
    </div>
  );
}

type MessageProps = { full: boolean; note?: string | null };
const Message = ({ full, note }: MessageProps) => (
  <textarea required name="message" key={note} rows={full ? 5 : 7} maxLength={6000} defaultValue={note ? `${note.slice(0, 200)}. ` : ""} placeholder={full ? "What should it do, and who is it for? A rough idea is enough." : ""} />
);
const NotedMessage = () => <Message full note={useSearchParams().get("note")} />;

const Choices = ({ name, label, options }: { name: string; label: string; options: string[] }) => (
  <fieldset className="chips">
    <legend>{label} <em>optional</em></legend>
    <div>{options.map((option) => <label key={option}><input type="radio" name={name} value={option} /><span>{option}</span></label>)}</div>
  </fieldset>
);

/** The enquiry form. `full` adds the service selection, budget and timing used on the quote page. */
export function EnquiryForm({ full = false }: { full?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const result = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  // On smaller screens the WhatsApp button steps aside while it would sit on the form.
  useEffect(() => {
    const element = form.current;
    if (!element) return;
    const page = document.documentElement;
    const watch = new IntersectionObserver(([entry]) => page.toggleAttribute("data-form", entry.isIntersecting), { rootMargin: "-82% 0px 0px 0px" });
    watch.observe(element);
    return () => {
      watch.disconnect();
      page.removeAttribute("data-form");
    };
  }, [state]);

  const submit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), services: data.getAll("services") }),
      });
      const answer = await response.json().catch(() => null);
      if (!response.ok || !answer?.ok) throw new Error(answer?.error);
      setState("sent");
    } catch (problem) {
      setState("idle");
      setError(problem instanceof TypeError || !(problem instanceof Error) || !problem.message ? "Your message was not sent. Check your connection and try again." : problem.message);
    }
    requestAnimationFrame(() => result.current?.focus());
  };

  if (state === "sent") {
    return (
      <div className="ask ask-sent" ref={result} tabIndex={-1} role="status">
        <i aria-hidden="true"><Check size={34} strokeWidth={3} /></i>
        <h2>Your message is with us.</h2>
        <p>An engineer will read it and reply to the email address you gave.</p>
        <button type="button" className="button button-secondary" onClick={() => setState("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="ask" onSubmit={submit} ref={form}>
      {full && (
        <fieldset>
          <legend>What do you need? <em>choose one or more</em></legend>
          <Suspense fallback={<ServiceOptions />}><ServicePicker /></Suspense>
        </fieldset>
      )}
      <fieldset className="ask-fields">
        <legend>{full ? "About you" : "Write to us"}</legend>
        <label>Your name<input required name="name" autoComplete="name" maxLength={120} /></label>
        <label>Email<input required type="email" name="email" autoComplete="email" maxLength={200} /></label>
        <label><span>Phone <em>optional</em></span><input type="tel" name="phone" autoComplete="tel" maxLength={40} /></label>
        <label><span>Company <em>optional</em></span><input name="company" autoComplete="organization" maxLength={160} /></label>
        {!full && <label className="ask-wide">Subject<input required name="subject" maxLength={160} /></label>}
        <label className="ask-wide">{full ? "Tell us about it" : "Message"}
          {full ? <Suspense fallback={<Message full />}><NotedMessage /></Suspense> : <Message full={false} />}
        </label>
        <label className="ask-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </fieldset>
      {full && <div className="ask-two"><Choices name="budget" label="Which price type fits?" options={budgets} /><Choices name="timeline" label="When do you need it?" options={timelines} /></div>}
      <div className="ask-end">
        <button type="submit" className="button button-primary" disabled={state === "sending"}>
          <span>{state === "sending" ? "Sending" : full ? "Send my request" : "Send message"}</span><Send aria-hidden="true" size={17} />
        </button>
        <p>We use your details only to answer you.</p>
      </div>
      <div className="ask-error" ref={result} tabIndex={-1} role="alert">
        {error && <p>{error} <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>}
      </div>
    </form>
  );
}
