"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CornerDownRight, Globe, Lock, Mail, RotateCcw, Search, ShieldCheck, Sparkles, TriangleAlert } from "lucide-react";
import { Pic, Points, Tabs, type PicName, type ShowcaseItems } from "@/components/sections/showcases";

/** Steps that follow each other on a timer. The last step stays until it is started again. */
function useSteps(last: number, pace: number, initial = 0) {
  const [step, setStep] = useState(initial);
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);
  const start = () => {
    clearInterval(timer.current);
    let current = 0;
    setStep(0);
    timer.current = window.setInterval(() => {
      current += 1;
      setStep(current);
      if (current >= last) clearInterval(timer.current);
    }, pace);
  };
  return [step, start] as const;
}

const visitors: ReadonlyArray<{ who: string; asks: string; page: string; title: string; links: [string, string]; pic: PicName }> = [
  { who: "Customer", asks: "Can you help with my problem, and what does it cost?", page: "Services", title: "What we do for you", links: ["All services", "Ask for a price"], pic: "tower" },
  { who: "Partner", asks: "How would we work together?", page: "Partners", title: "Build something with us", links: ["How it works", "Become a partner"], pic: "stairs" },
  { who: "Candidate", asks: "What is it like to work there?", page: "Careers", title: "Your next good job", links: ["Open roles", "How we hire"], pic: "lamp" },
  { who: "Journalist", asks: "Who can I quote, and where are the pictures?", page: "News", title: "Facts, people, pictures", links: ["Press kit", "Press contact"], pic: "fan" },
];

export function CompanyShow({ items }: { items: ShowcaseItems }) {
  const [index, setIndex] = useState(0);
  const visitor = visitors[index];
  return (
    <div className="show-company">
      <Tabs label="Who is visiting" options={visitors.map(({ who }) => who)} value={index} onChange={setIndex} />
      <div className="company-desk" aria-hidden="true">
        <div key={`ask-${index}`} className="company-ask">
          <span>{visitor.who}</span>
          <b>{visitor.asks}</b>
          <p><i>Home</i><ArrowRight size={18} /><i>{visitor.page}</i><ArrowRight size={18} /><i>{visitor.links[1]}</i></p>
        </div>
        <div className="frame-laptop">
          <div className="cp">
            <span className="cp-nav"><b>Your Company</b>{visitors.map(({ page }) => <i key={page} data-on={page === visitor.page}>{page}</i>)}</span>
            <div key={index} className="cp-body">
              <Pic name={visitor.pic} />
              <strong>{visitor.title}</strong>
              <span className="cp-links">{visitor.links.map((link) => <i key={link}>{link}<ArrowRight /></i>)}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="pic-store" aria-hidden="true">{visitors.map(({ pic }) => <Pic key={pic} name={pic} />)}</div>
      <p className="show-note">An example company website. Choose a visitor: each one finds an answer in two clicks.</p>
      <Points items={items} />
    </div>
  );
}

const records = [
  ["A", "yourname.com", "Your website"],
  ["CNAME", "shop.yourname.com", "Your online shop"],
  ["MX", "you@yourname.com", "Your inbox"],
  ["TXT", "SPF, DKIM, DMARC", "Only you may send as you"],
  ["SSL", "https", "The padlock, renewed on time"],
] as const;

export function DomainShow({ items }: { items: ShowcaseItems }) {
  const [step, start] = useSteps(records.length, 550, records.length);
  const done = step >= records.length;
  return (
    <div className="show-domain">
      <div className="domain-desk">
        <div className="domain-name">
          <Globe aria-hidden="true" size={42} strokeWidth={1.5} />
          <b aria-hidden="true">yourname<em>.com</em></b>
          <p role="status">{done ? "Everything is connected." : `Checking ${records[step][1]}`}</p>
          <button type="button" onClick={start} disabled={!done}><RotateCcw aria-hidden="true" size={19} />{done ? "Check the connections" : "Checking"}</button>
        </div>
        <ul aria-hidden="true">
          {records.map(([type, name, target], index) => (
            <li key={type} data-state={step > index ? "ok" : step === index ? "now" : "wait"}>
              <i>{type}</i><span>{name}</span><s /><b>{target}</b><em>{step > index && <Check size={17} strokeWidth={3} />}</em>
            </li>
          ))}
        </ul>
      </div>
      <p className="show-note">An example domain and where each record leads.</p>
      <Points items={items} />
    </div>
  );
}

const searches = [
  { label: "A repair", query: "website repair for small business", path: "yourcompany.com › repair", title: "Website repair for small businesses", copy: "Blank page, broken form or a hacked site? Send the address and get a written price before any work starts.", asks: ["How much does a repair cost?", "Can you fix a site you did not build?"] },
  { label: "A portfolio", query: "portfolio website for architects", path: "yourcompany.com › portfolios", title: "Portfolio websites for architects", copy: "Large pictures, short texts and one clear way to get in touch. See example layouts for studios and solo architects.", asks: ["How many projects should I show?", "Can I add projects myself?"] },
  { label: "A shop", query: "who can speed up my online shop", path: "yourcompany.com › shop-speed", title: "Make a slow online shop faster", copy: "We find what is heavy, fix that first and show you the measurements before and after.", asks: ["Why is my shop slow on phones?", "Will I lose orders during the work?"] },
];

export function SearchShow({ items }: { items: ShowcaseItems }) {
  const [index, setIndex] = useState(0);
  const { query, path, title, copy, asks } = searches[index];
  return (
    <div className="show-search">
      <Tabs label="Example search" options={searches.map(({ label }) => label)} value={index} onChange={setIndex} />
      <div className="search-desk" aria-hidden="true">
        <p><Search size={26} /><span key={index}>{query}</span></p>
        <div className="search-list">
          <div className="search-ghost"><i /><i /><i /></div>
          <div key={index} className="search-hit">
            <span>{path}</span>
            <b>{title}</b>
            <p>{copy}</p>
            <ul>{asks.map((ask) => <li key={ask}><CornerDownRight size={18} />{ask}</li>)}</ul>
          </div>
          <div className="search-ghost"><i /><i /><i /></div>
        </div>
        <ol>
          <li><b>The address</b>says where the page belongs</li>
          <li><b>The title</b>uses the words people typed</li>
          <li><b>The description</b>answers before the click</li>
          <li><b>The questions</b>come from real customers</li>
        </ol>
      </div>
      <p className="show-note">An example of how a page can introduce itself. Search engines decide what is shown, and in which order.</p>
      <Points items={items} />
    </div>
  );
}

const fields = [["Supplier", "Paper & Co", true], ["Amount", "1,240.00", true], ["Due date", "30 June", true], ["Order number", "20?7", false]] as const;

export function AssistantShow({ items }: { items: ShowcaseItems }) {
  const [step, start] = useSteps(fields.length, 600);
  const [begun, setBegun] = useState(false);
  const [approved, setApproved] = useState(false);
  const read = begun && step >= fields.length;
  const run = () => { setBegun(true); setApproved(false); start(); };
  const status = approved ? "Saved to accounting. A person approved it." : read ? "Three answers are certain. One needs your eyes." : begun ? "Reading the invoice." : "An invoice has arrived.";
  return (
    <div className="show-assistant">
      <div className="assistant-desk">
        <div className="assistant-mail" aria-hidden="true" data-reading={begun && !read}>
          <p><Mail size={20} />Invoice from Paper &amp; Co</p>
          <span>Hello,</span><span>please find our invoice for your last order.</span>
          <div><b>INVOICE</b><i /><i /><i /><i /><strong>1,240.00</strong></div>
        </div>
        <div className="assistant-read" aria-hidden="true">
          <Sparkles size={26} />
          {fields.map(([name, value, sure], index) => {
            const shown = begun && step > index;
            const fixed = approved && !sure;
            return <p key={name} data-shown={shown} data-sure={sure || fixed}><span>{name}</span><b>{shown ? (fixed ? "2017" : value) : ""}</b><em>{shown && (sure || fixed ? <Check size={17} strokeWidth={3} /> : <TriangleAlert size={17} />)}</em></p>;
          })}
        </div>
        <div className="assistant-you">
          {approved ? <ShieldCheck aria-hidden="true" size={40} strokeWidth={1.6} /> : <Lock aria-hidden="true" size={40} strokeWidth={1.6} />}
          <p role="status">{status}</p>
          {read && !approved
            ? <button type="button" onClick={() => setApproved(true)}>Correct it and approve</button>
            : <button type="button" onClick={run} disabled={begun && !read}>{approved ? "Show it again" : begun ? "Reading" : "Let it read"}</button>}
        </div>
      </div>
      <p className="show-note">A scripted example with a made-up invoice. Nothing is sent until a person approves.</p>
      <Points items={items} />
    </div>
  );
}
