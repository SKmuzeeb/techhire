"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, CreditCard, Database, FileText, Mail, MoveHorizontal, Play, Receipt, Undo2, X } from "lucide-react";

/* Everything drawn here is an example made for this page. None of it is client work, and each display says so. */

export type ShowcaseItems = ReadonlyArray<readonly [title: string, copy: string]>;

export type PicName = "still" | "stairs" | "lamp" | "fan" | "dunes" | "tower";

export function Pic({ name, className }: { name: PicName; className?: string }) {
  return <Image className={className} src={`/images/examples/${name}.webp`} alt="" width={1600} height={1200} />;
}

/** On a phone the display can be off the screen when an item is chosen: bring it back. */
function bringIntoView(display: HTMLElement | null) {
  if (!display) return;
  const { top, bottom } = display.getBoundingClientRect();
  if (bottom < 260 || top > window.innerHeight - 200) display.scrollIntoView({ block: "center", behavior: "instant" });
}

/** The written points under a display. */
export function Points({ items }: { items: ShowcaseItems }) {
  return <ul className="points">{items.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ul>;
}

export function Tabs({ label, options, value, onChange }: { label: string; options: readonly string[]; value: number; onChange: (index: number) => void }) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {options.map((name, index) => <button key={name} type="button" aria-pressed={index === value} onClick={() => onChange(index)}>{name}</button>)}
    </div>
  );
}

/** A small company website, used wherever a page needs to show a site. */
function CompanySite({ stage = "live", version = 1 }: { stage?: "plan" | "design" | "live"; version?: 1 | 2 }) {
  return (
    <div className="cs" data-stage={stage} data-version={version} aria-hidden="true">
      <span className="cs-nav"><b>Your Company</b><i>Work</i><i>Services</i><i>Contact</i></span>
      <span className="cs-text">
        <strong>{version === 1 ? "Rooms made for daylight." : "Built higher. Lived in better."}</strong>
        <em>We plan, draw and build homes that feel calm all year.</em>
        <span className="cs-button">Book a visit</span>
      </span>
      <span className="cs-main"><Pic name={version === 1 ? "stairs" : "tower"} /></span>
      <span className="cs-row"><span><Pic name="still" /></span><span><Pic name="tower" /></span><span><Pic name="lamp" /></span></span>
    </div>
  );
}

const portfolios = [
  ["Photographer", "Light, before anything else.", ["dunes", "stairs", "still"]],
  ["Architect", "Rooms that hold the daylight.", ["stairs", "tower", "still"]],
  ["Product designer", "Objects you keep.", ["lamp", "still", "fan"]],
  ["Studio", "Loud ideas. Clean edges.", ["fan", "lamp", "dunes"]],
] as const;

function PortfolioSite({ index }: { index: number }) {
  const [, line, pics] = portfolios[index];
  return (
    <div key={index} className={`pf pf-${index}`}>
      <Pic name={pics[0]} className="pf-main" />
      <span className="pf-nav"><b>Your Name</b><i>Work</i><i>About</i><i>Contact</i></span>
      <strong>{line}</strong>
      <Pic name={pics[1]} className="pf-a" />
      <Pic name={pics[2]} className="pf-b" />
    </div>
  );
}

export function PortfolioShow({ items }: { items: ShowcaseItems }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="show-folio">
      <Tabs label="Example portfolio" options={portfolios.map(([name]) => name)} value={index} onChange={setIndex} />
      <div className="folio-stage" aria-hidden="true">
        <div className="frame-laptop"><PortfolioSite index={index} /></div>
        <div className="frame-phone"><PortfolioSite index={index} /></div>
      </div>
      <div className="pic-store" aria-hidden="true">{portfolios.map(([name, , pics]) => <Pic key={name} name={pics[0]} />)}</div>
      <p className="show-note">Example layouts made for this page. Yours is designed around your own work.</p>
      <Points items={items} />
    </div>
  );
}

const screens = ["Today", "Order 2041", "People", "Enquiries", "Who can do what", "Connections"];

function AppScreen({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="ui-dash">
        {[["Open requests", "18"], ["Waiting for approval", "4"], ["Finished this week", "31"]].map(([name, value]) => <div key={name}><span>{name}</span><b>{value}</b></div>)}
        <div className="ui-chart">
          <span>Finished per day</span>
          <svg viewBox="0 0 600 170" preserveAspectRatio="none">
            <path className="ui-area" d="M0 130C60 120 80 70 140 78s80 46 140 30 80-74 140-66 80 40 180-22V170H0Z" />
            <path className="ui-line" pathLength={1} d="M0 130C60 120 80 70 140 78s80 46 140 30 80-74 140-66 80 40 180-22" />
          </svg>
        </div>
        <ul>{[["Replace broken sign", "Today"], ["Approve supplier", "Today"], ["Send handover notes", "Tomorrow"]].map(([name, due]) => <li key={name}><i />{name}<span>{due}</span></li>)}</ul>
      </div>
    );
  if (index === 1)
    return (
      <div className="ui-portal">
        <ol>{["Received", "Checked", "Being made", "On its way"].map((name, step) => <li key={name} data-done={step < 3}><i>{step < 3 && <Check size={15} strokeWidth={3} />}</i>{name}</li>)}</ol>
        <div><span>Your documents</span>{["Written price.pdf", "Drawings, version 2.pdf", "Invoice.pdf"].map((name) => <p key={name}><FileText size={19} />{name}<b>Open</b></p>)}</div>
        <div className="ui-talk"><span>Messages</span><p>Can it arrive before Friday?</p><p>Yes. It leaves on Wednesday.</p></div>
      </div>
    );
  if (index === 2)
    return (
      <div className="ui-table">
        <div><span>Name</span><span>Role</span><span>Can sign in</span></div>
        {[["Reception", "Editor", 1], ["Accounts", "Finance", 1], ["Warehouse", "Viewer", 1], ["Summer intern", "Viewer", 0], ["Owner", "Admin", 1]].map(([name, role, on]) => <div key={name}><b>{name}</b><em data-role={role}>{role}</em><i data-on={Boolean(on)} /></div>)}
      </div>
    );
  if (index === 3)
    return (
      <div className="ui-board">
        {([["New", ["Website for a clinic", "Repair request"]], ["Talking", ["Online shop", "Company portal", "Domain move"]], ["Agreed", ["Booking system"]]] as const).map(([name, cards]) => <div key={name}><span>{name}<b>{cards.length}</b></span>{cards.map((card) => <p key={card}>{card}<i /></p>)}</div>)}
      </div>
    );
  if (index === 4)
    return (
      <div className="ui-roles">
        <div><span /><b>View</b><b>Edit</b><b>Approve</b><b>Delete</b></div>
        {([["Staff", [1, 1, 0, 0]], ["Manager", [1, 1, 1, 0]], ["Owner", [1, 1, 1, 1]]] as const).map(([name, rights]) => <div key={name}><span>{name}</span>{rights.map((yes, right) => <i key={right} data-yes={Boolean(yes)}>{yes ? <Check size={18} strokeWidth={3} /> : <X size={18} />}</i>)}</div>)}
        <p><b>10:42</b> Manager approved the supplier</p><p><b>10:15</b> Staff changed the delivery date</p>
      </div>
    );
  return (
    <div className="ui-links">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">{["M20 20 50 50", "M80 20 50 50", "M20 80 50 50", "M80 80 50 50"].map((line) => <path key={line} d={line} vectorEffect="non-scaling-stroke" />)}</svg>
      <b>Your app</b>
      <span><CreditCard size={22} />Payments</span><span><Mail size={22} />Email</span><span><Receipt size={22} />Accounting</span><span><Database size={22} />Your old system</span>
    </div>
  );
}

export function AppShow({ items }: { items: ShowcaseItems }) {
  const [index, setIndex] = useState(0);
  const display = useRef<HTMLDivElement>(null);
  return (
    <div className="show-app">
      <ul>
        {items.map(([title, copy], item) => (
          <li key={title} data-on={item === index}>
            <h3><button type="button" aria-pressed={item === index} onClick={() => { setIndex(item); bringIntoView(display.current); }}>{title}</button></h3>
            <p>{copy}</p>
          </li>
        ))}
      </ul>
      <div className="app-side">
        <div ref={display} className="app-window" aria-hidden="true">
          <p><b>Your app</b><span>{screens[index]}</span><i>You</i></p>
          <div key={index} className="app-screen"><AppScreen index={index} /></div>
        </div>
        <p className="show-note">Example screens with made-up entries. Choose a part on the list to open it.</p>
      </div>
    </div>
  );
}

const releaseSteps = ["Build the new version", "Try it on a private copy", "Run every check", "Publish"];

export function ReleaseShow({ items }: { items: ShowcaseItems }) {
  const [step, setStep] = useState(0);
  const [version, setVersion] = useState<1 | 2>(1);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const running = step > 0 && step < 5;

  const run = () => {
    timers.current.forEach(clearTimeout);
    setStep(1);
    timers.current = [2, 3, 4, 5].map((next, index) => window.setTimeout(() => {
      setStep(next);
      if (next === 5) setVersion(2);
    }, (index + 1) * 800));
  };
  const undo = () => { setVersion(1); setStep(0); };
  const status = running ? "Releasing. Visitors still see the old version." : version === 2 ? "Version 2 is live. Version 1 is kept, just in case." : "Version 1 is live.";

  return (
    <div className="show-release">
      <div className="release-desk">
        <div className="release-steps">
          <p role="status"><i data-busy={running} />{status}</p>
          <ol>{releaseSteps.map((name, index) => <li key={name} data-state={step > index + 1 ? "done" : step === index + 1 ? "now" : "wait"}><i aria-hidden="true">{step > index + 1 && <Check size={17} strokeWidth={3} />}</i>{name}</li>)}</ol>
          {version === 2
            ? <button type="button" onClick={undo}><Undo2 aria-hidden="true" size={19} />Undo the release</button>
            : <button type="button" onClick={run} disabled={running}><Play aria-hidden="true" size={19} />{running ? "Releasing" : "Release version 2"}</button>}
        </div>
        <div className="release-site">
          <p aria-hidden="true"><s /><s /><s /><span>yourcompany.com</span><b>Version {version}</b></p>
          <div key={version} className="release-view"><CompanySite version={version} /></div>
        </div>
      </div>
      <p className="show-note">An example release. Press the button: the live site changes only after every step has passed.</p>
      <Points items={items} />
    </div>
  );
}

// Days of an example month, in the same order as the written points.
const careDays: ReadonlyArray<readonly number[]> = [[3, 10, 17, 24], [5, 19], [7, 14, 21, 28], [], [4, 12, 18, 26], [30]];
const careNames = ["Updates", "Security", "Backup", "Monitoring", "Content", "Monthly note"];

export function MonthShow({ items }: { items: ShowcaseItems }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const display = useRef<HTMLDivElement>(null);
  return (
    <div className="show-month">
      <div ref={display} className="month-card" aria-hidden="true" data-chosen={chosen ?? "all"}>
        <p><b>Your website this month</b><span>Watched every day</span></p>
        <ol>
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <li key={day} className="month-name">{day}</li>)}
          {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => (
            <li key={day} data-watch={chosen === 3}>
              <b>{day}</b>
              {careDays.map((days, kind) => days.includes(day) && <span key={kind} data-kind={kind} data-dim={chosen !== null && chosen !== kind}>{careNames[kind]}</span>)}
            </li>
          ))}
        </ol>
      </div>
      <ul>
        {items.map(([title, copy], index) => (
          <li key={title} data-on={chosen === index}>
            <h3><button type="button" aria-pressed={chosen === index} onClick={() => { setChosen(chosen === index ? null : index); bringIntoView(display.current); }}><i data-kind={index} aria-hidden="true" />{title}</button></h3>
            <p>{copy}</p>
          </li>
        ))}
      </ul>
      <p className="show-note">An example month. Choose a job to see its days. Your own plan is agreed in writing.</p>
    </div>
  );
}

export function RepairShow({ items }: { items: ShowcaseItems }) {
  const [split, setSplit] = useState(52);
  return (
    <div className="show-repair">
      <div className="repair-view" style={{ "--x": `${split}%` } as CSSProperties}>
        <CompanySite />
        <div className="repair-broken" aria-hidden="true">
          <div>
            <span className="rb-alert">Warning: database connection failed on line 214</span>
            <span className="rb-nav">Home | Work | Services | Contact | Home (2)</span>
            <strong>Rooms made for dayligh</strong>
            <em>We plan, draw and build homes that feel calm all yearBook a visit</em>
            <span className="rb-image"><X size={22} />image_final_2.jpg</span>
            <span className="rb-form">Your message could not be sent.<b>Submit</b></span>
            <span className="rb-image rb-small"><X size={22} /></span><span className="rb-image rb-small"><X size={22} /></span>
          </div>
        </div>
        <span className="repair-tag" aria-hidden="true">Before</span><span className="repair-tag repair-after" aria-hidden="true">After</span>
        <span className="repair-handle" aria-hidden="true"><i><MoveHorizontal size={26} /></i></span>
        <input type="range" min={4} max={96} value={split} onChange={(event) => setSplit(Number(event.target.value))} aria-label="Compare the broken website with the repaired one" />
      </div>
      <p className="show-note">An example repair. Drag the handle to compare.</p>
      <Points items={items} />
    </div>
  );
}

export function LandingShow({ items }: { items: ShowcaseItems }) {
  const [active, setActive] = useState(0);
  const second = active === 5;
  const display = useRef<HTMLDivElement>(null);
  return (
    <div className="show-landing">
      <div ref={display} className="lp" aria-hidden="true" data-active={active}>
        <div className="lp-page">
          <span className="lp-top"><b>Your Brand</b></span>
          <span className="lp-offer" data-part="0"><strong>{second ? "Read in bed without waking anyone." : "A lamp that knows when to dim."}</strong><em>Ordered today, on your table this week.</em></span>
          <span className="lp-picture"><Pic name="lamp" /></span>
          <span className="lp-order" data-part="1"><i>Promise</i><i>Proof</i><i>Details</i><i>Questions</i></span>
          <span className="lp-form" data-part="2"><i>Your email</i><b>{second ? "Send me one" : "Order the lamp"}</b></span>
        </div>
        <span className="lp-float lp-speed" data-part="3"><i /><b>Opens quickly</b>on mobile data</span>
        <span className="lp-float lp-count" data-part="4"><i /><i /><i /><b>Visit, click, order</b></span>
        <span className="lp-float lp-version" data-part="5"><b data-on={!second}>A</b><b data-on={second}>B</b>{second ? "Second version" : "First version"}</span>
      </div>
      <ol>
        {items.map(([title, copy], index) => (
          <li key={title} data-on={index === active}>
            <h3><button type="button" aria-pressed={index === active} onClick={() => { setActive(index); bringIntoView(display.current); }}>{title}</button></h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
      <p className="show-note">An example page for a product that does not exist. Choose a part to see where it sits.</p>
    </div>
  );
}

const buildStages = ["plan", "design", "live"] as const;

export function BuildShow({ items }: { items: ShowcaseItems }) {
  const [index, setIndex] = useState(2);
  const stage = buildStages[index];
  return (
    <div className="show-build">
      <Tabs label="Stage of the website" options={["1. Plan", "2. Design", "3. Live"]} value={index} onChange={setIndex} />
      <div className="build-stage" aria-hidden="true">
        <div className="frame-laptop"><CompanySite stage={stage} /></div>
        <div className="frame-tablet"><CompanySite stage={stage} /></div>
        <div className="frame-phone"><CompanySite stage={stage} /></div>
      </div>
      <p className="show-note">An example website at three stages, on three screens.</p>
      <Points items={items} />
    </div>
  );
}
