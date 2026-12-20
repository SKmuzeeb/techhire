"use client";

import { useState } from "react";
import { CalendarCheck, CreditCard, PencilLine, ShoppingBag } from "lucide-react";
import { PageSheets } from "@/components/sections/pricing-sheets";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { pricing } from "@/config/site";
import { rupees, typeMessage } from "@/lib/contact";

const [standard, premium, custom] = pricing.types;
const small = standard.pages ?? 0;
const large = premium.pages ?? 0;
const most = 20;

const wishes = [
  { id: "edit", text: "I want to change text and photos myself", Icon: PencilLine },
  { id: "pay", text: "People should be able to pay online", Icon: CreditCard },
  { id: "shop", text: "I want to sell products, with a cart and orders", Icon: ShoppingBag },
  { id: "book", text: "I need booking, billing or something special", Icon: CalendarCheck },
] as const;
type Wish = (typeof wishes)[number]["id"];

/** Chooses the smallest type that covers what was asked for, and says why. */
function choose(pages: number, wanted: ReadonlySet<Wish>) {
  if (wanted.has("shop")) return { type: custom, why: "A cart, stock and orders are planned around your products." };
  if (wanted.has("book")) return { type: custom, why: "Booking, billing and special features are planned around how you work." };
  if (pages > large) return { type: custom, why: `${premium.name} covers up to ${large} pages. You need more.` };
  if (wanted.has("pay")) return { type: premium, why: "Online payments with one payment provider are included." };
  if (wanted.has("edit")) return { type: premium, why: "The admin panel to change text and photos is included." };
  if (pages > small) return { type: premium, why: `${standard.name} covers up to ${small} pages. ${premium.name} covers up to ${large}.` };
  return { type: standard, why: `Up to ${small} pages is enough, and nothing special is needed.` };
}

export function PriceFinder() {
  const [pages, setPages] = useState(4);
  const [wanted, setWanted] = useState<ReadonlySet<Wish>>(new Set());
  const { type, why } = choose(pages, wanted);
  const toggle = (id: Wish) => {
    const next = new Set(wanted);
    if (!next.delete(id)) next.add(id);
    setWanted(next);
  };
  return (
    <div className="finder">
      <div className="finder-ask">
        <label htmlFor="finder-pages">How many pages do you need? <output htmlFor="finder-pages">{pages}</output></label>
        <input id="finder-pages" type="range" min={1} max={most} value={pages} onChange={(event) => setPages(Number(event.target.value))} style={{ "--at": `${((pages - 1) / (most - 1)) * 100}%` } as React.CSSProperties} />
        <PageSheets count={pages} total={most} />
        <p>Home, About, Services, Gallery and Contact are 5 pages.</p>
        <div role="group" aria-label="What else do you need?">
          {wishes.map(({ id, text, Icon }) => (
            <button key={id} type="button" aria-pressed={wanted.has(id)} onClick={() => toggle(id)}><Icon aria-hidden="true" size={24} strokeWidth={1.8} />{text}<i aria-hidden="true" /></button>
          ))}
        </div>
      </div>
      <div className="finder-answer" data-type={type.id}>
        <div role="status">
          <span>This one fits</span>
          <b key={type.id}>{type.name}</b>
          <strong>{type.price ? rupees(type.price) : "Fixed price after a short call"}</strong>
          <p>{why}</p>
        </div>
        <WhatsAppButton message={typeMessage(type)} variant="secondary">{type.price ? `Ask about ${type.name}` : "Discuss it with us"}</WhatsAppButton>
      </div>
    </div>
  );
}
