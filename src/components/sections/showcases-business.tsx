"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Bell, Check, Minus, Plus, RotateCcw, Scissors, Send, ShoppingBag, Truck } from "lucide-react";
import { Points, Tabs, type ShowcaseItems } from "@/components/sections/showcases";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import { rupees } from "@/lib/contact";

/* Small working examples for one kind of business each. Names, prices and dates are made up, nothing is sent, and each one says so. */

type ArtName = "hall" | "dosa" | "idli" | "biryani" | "cake" | "coffee" | "samosa" | "saree1" | "saree2" | "saree3" | "saree4" | "saree5" | "saree6" | "salon" | "mug" | "vase" | "bag" | "candle" | "clock" | "plant";
const Art = ({ name, className }: { name: ArtName; className?: string }) => <Image className={className} src={`/images/examples/${name}.webp`} alt="" width={900} height={900} />;

/** The message the owner would receive, shown the way a chat shows it. */
function ChatPreview({ text, sent, onSend, action = "Send" }: { text: string; sent: boolean; onSend: () => void; action?: string }) {
  return (
    <div className="chat">
      <p className="chat-who"><WhatsAppIcon size={20} />What the owner receives</p>
      <p className="chat-text" key={text}>{text}</p>
      <button type="button" onClick={onSend}>{sent ? <Check aria-hidden="true" size={19} strokeWidth={3} /> : <Send aria-hidden="true" size={18} />}{sent ? "Done. This was only an example" : action}</button>
    </div>
  );
}

const events = ["Wedding", "Reception", "Birthday", "Meeting"] as const;
const booked = new Set([5, 6, 13, 14, 20, 21, 27]);
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const halls = [["Small hall", 250], ["Main hall", 700]] as const;

const nth = (day: number) => `${day}${day > 3 && day < 21 ? "th" : ["th", "st", "nd", "rd"][day % 10] ?? "th"}`;

/** A hall website: pick a date and a number of guests, and see what the owner gets. */
export function HallShow() {
  const [day, setDay] = useState(12);
  const [event, setEvent] = useState(0);
  const [guests, setGuests] = useState(450);
  const [sent, setSent] = useState(false);
  const change = (update: () => void) => { update(); setSent(false); };
  const hall = halls.find(([, seats]) => guests <= seats);
  const near = [1, -1, 2, -2, 3, -3].map((step) => day + step).filter((option) => option > 0 && option < 29 && !booked.has(option)).slice(0, 2).sort((a, b) => a - b);
  const taken = booked.has(day);
  return (
    <div className="show-hall">
      <div className="hall-photo">
        <Art name="hall" />
        <p><b>Your Function Hall</b>Two halls. Parking. Power backup.</p>
      </div>
      <div className="hall-desk">
        <div className="hall-days" role="group" aria-label="Choose a date in the example month">
          <p><b>Example month</b><span><i /> booked</span></p>
          {weekdays.map((name) => <span key={name} aria-hidden="true">{name}</span>)}
          {Array.from({ length: 28 }, (_, index) => index + 1).map((date) => (
            <button key={date} type="button" aria-pressed={day === date} data-booked={booked.has(date)} aria-label={`${date}, ${booked.has(date) ? "booked" : "free"}`} onClick={() => change(() => setDay(date))}>{date}</button>
          ))}
        </div>
        <div className="hall-ask">
          <div className="hall-events" role="group" aria-label="Type of event">
            {events.map((name, index) => <button key={name} type="button" aria-pressed={event === index} onClick={() => change(() => setEvent(index))}>{name}</button>)}
          </div>
          <label htmlFor="hall-guests">Guests <output htmlFor="hall-guests">{guests}</output></label>
          <input id="hall-guests" type="range" min={50} max={1000} step={50} value={guests} onChange={(input) => change(() => setGuests(Number(input.target.value)))} />
          <p className="hall-fit" role="status" data-ok={!taken && Boolean(hall)}>
            {taken ? `The ${nth(day)} is booked. Nearest free dates: ${near.map(nth).join(" and ")}.` : hall ? `Fits in the ${hall[0].toLowerCase()}, for up to ${hall[1]} guests.` : `Too many for one hall. The main hall takes ${halls[1][1]}.`}
          </p>
        </div>
        <ChatPreview text={`Is the ${nth(day)} free for a ${events[event].toLowerCase()} with about ${guests} guests?`} sent={sent} onSend={() => setSent(true)} action="Send the enquiry" />
      </div>
      <p className="show-note">Example. The hall, the dates and the numbers are made up, and nothing is sent. A date enquiry fits the Standard type. A live calendar is a Custom feature.</p>
    </div>
  );
}

type Dish = { name: string; price: number; art: ArtName; note: string; veg?: boolean };
const menu: Array<{ group: string; dishes: Dish[] }> = [
  { group: "Breakfast", dishes: [
    { name: "Ghee roast dosa", price: 90, art: "dosa", note: "Two chutneys and sambar", veg: true },
    { name: "Idli and vada", price: 70, art: "idli", note: "Three idli, one vada", veg: true },
    { name: "Filter coffee", price: 30, art: "coffee", note: "In a steel tumbler", veg: true },
  ] },
  { group: "Meals", dishes: [
    { name: "Dum biryani", price: 280, art: "biryani", note: "With egg and raita" },
    { name: "Samosa plate", price: 60, art: "samosa", note: "Three pieces, two chutneys", veg: true },
  ] },
  { group: "Bakery", dishes: [
    { name: "Chocolate drip cake", price: 750, art: "cake", note: "1 kg, ready the same evening" },
    { name: "Coffee to take away", price: 40, art: "coffee", note: "Hot, large", veg: true },
  ] },
];
const dishes = menu.flatMap(({ dishes: list }) => list);

/** The phone menu behind a table QR code. */
export function MenuShow() {
  const [group, setGroup] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({ "Ghee roast dosa": 2 });
  const [table, setTable] = useState(true);
  const [sent, setSent] = useState(false);
  const add = (name: string, by: number) => { setSent(false); setCart((now) => ({ ...now, [name]: Math.max(0, (now[name] ?? 0) + by) })); };
  const chosen = dishes.filter(({ name }) => cart[name]);
  const total = chosen.reduce((sum, { name, price }) => sum + price * cart[name], 0);
  const text = chosen.length ? `${table ? "Table 6" : "Pickup at 7:30 pm"}: ${chosen.map(({ name }) => `${cart[name]} × ${name}`).join(", ")}. Total ${rupees(total)}.` : "Choose a dish, and the order is written here.";
  return (
    <div className="show-menu">
      <div className="menu-qr">
        <Image src="/images/examples/menu-qr.svg" alt="QR code that opens this page" width={320} height={320} />
        <p><b>Table 6</b>Scan for the menu</p>
        <small>A real code. It opens this page on your phone.</small>
      </div>
      <div className="menu-phone">
        <p className="menu-name"><b>Your Restaurant</b><span>Example menu</span></p>
        <div className="menu-tabs" role="group" aria-label="Part of the menu">
          {menu.map(({ group: name }, index) => <button key={name} type="button" aria-pressed={group === index} onClick={() => setGroup(index)}>{name}</button>)}
        </div>
        <ul key={group}>
          {menu[group].dishes.map(({ name, price, art, note, veg }) => (
            <li key={name}>
              <Art name={art} />
              <div><b>{name}</b><span><i data-veg={Boolean(veg)} />{veg ? "Veg" : "Non-veg"} · {note}</span><strong>{rupees(price)}</strong></div>
              <p>
                {cart[name] ? <><button type="button" aria-label={`One ${name} less`} onClick={() => add(name, -1)}><Minus size={18} /></button><em>{cart[name]}</em></> : null}
                <button type="button" aria-label={`Add ${name}`} onClick={() => add(name, 1)}><Plus size={18} /></button>
              </p>
            </li>
          ))}
        </ul>
        <p className="menu-total"><span>{chosen.reduce((sum, { name }) => sum + cart[name], 0)} items</span><b>{rupees(total)}</b></p>
      </div>
      <div className="menu-side">
        <div className="menu-where" role="group" aria-label="Where to serve">
          <button type="button" aria-pressed={table} onClick={() => { setTable(true); setSent(false); }}>At the table</button>
          <button type="button" aria-pressed={!table} onClick={() => { setTable(false); setSent(false); }}>Pick up</button>
        </div>
        <ChatPreview text={text} sent={sent} onSend={() => setSent(chosen.length > 0)} action="Send the order" />
      </div>
      <p className="show-note">Example. Dishes and prices are made up, and nothing is sent. A menu page with a QR code fits the Standard type. A cart with orders like this one is a Custom feature.</p>
    </div>
  );
}

type Piece = { name: string; art: ArtName; price: number; cloth: string; for: "Wedding" | "Festival" | "Everyday" };
const pieces: Piece[] = [
  { name: "Ruby silk", art: "saree1", price: 8400, cloth: "Silk, gold border", for: "Wedding" },
  { name: "Emerald check", art: "saree2", price: 6900, cloth: "Silk cotton, pink border", for: "Wedding" },
  { name: "Mustard stripe", art: "saree5", price: 3200, cloth: "Soft silk, plum border", for: "Festival" },
  { name: "Night dots", art: "saree6", price: 2900, cloth: "Georgette, silver work", for: "Festival" },
  { name: "Blue ikat", art: "saree3", price: 1800, cloth: "Handloom cotton", for: "Everyday" },
  { name: "Rose garden", art: "saree4", price: 1500, cloth: "Printed cotton", for: "Everyday" },
];
const occasions = ["All", "Wedding", "Festival", "Everyday"] as const;
const salonServices = [["Haircut", 45], ["Colour", 120], ["Bridal trial", 90]] as const;
const salonDays = ["Friday", "Saturday", "Sunday"];
const salonTimes = [["10:00", true], ["11:30", false], ["1:00", true], ["3:30", true], ["5:00", false], ["6:30", true]] as const;

/** A boutique catalogue and a salon appointment, one tap apart. */
export function BoutiqueShow() {
  const [salon, setSalon] = useState(0);
  return (
    <div className="show-boutique">
      <Tabs label="Example business" options={["Boutique", "Salon"]} value={salon} onChange={setSalon} />
      {salon ? <Salon /> : <Boutique />}
      <p className="show-note">Example. Pieces, prices and times are made up, and nothing is sent. A catalogue with WhatsApp and an appointment request fit the Standard type. A live booking calendar is a Custom feature.</p>
    </div>
  );
}

function Boutique() {
  const [occasion, setOccasion] = useState(0);
  const [piece, setPiece] = useState(pieces[0]);
  const [sent, setSent] = useState(false);
  const pick = (next: Piece) => { setPiece(next); setSent(false); };
  const shown = pieces.filter((item) => !occasion || item.for === occasions[occasion]);
  return (
    <div className="rail">
      <div className="rail-filter" role="group" aria-label="Occasion">
        {occasions.map((name, index) => <button key={name} type="button" aria-pressed={occasion === index} onClick={() => { setOccasion(index); if (index && piece.for !== name) pick(pieces.find((item) => item.for === name) ?? pieces[0]); }}>{name}</button>)}
      </div>
      <ul>
        {shown.map((item) => (
          <li key={item.name}>
            <button type="button" aria-pressed={item === piece} onClick={() => pick(item)}><Art name={item.art} /><span><b>{item.name}</b>{rupees(item.price)}</span></button>
          </li>
        ))}
      </ul>
      <div className="rail-detail">
        <Art key={piece.name} name={piece.art} />
        <div><h3>{piece.name}</h3><p>{piece.cloth}. {piece.for} wear.</p><strong>{rupees(piece.price)}</strong></div>
        <ChatPreview text={`Hello, is the ${piece.name} saree (${rupees(piece.price)}) available? Can I see it on Saturday?`} sent={sent} onSend={() => setSent(true)} action="Ask about this piece" />
      </div>
    </div>
  );
}

function Salon() {
  const [service, setService] = useState(0);
  const [day, setDay] = useState(1);
  const [time, setTime] = useState("10:00");
  const [sent, setSent] = useState(false);
  const change = (update: () => void) => { update(); setSent(false); };
  return (
    <div className="chair">
      <div className="chair-photo"><Art name="salon" /></div>
      <div className="chair-book">
        <div role="group" aria-label="Service">{salonServices.map(([name, minutes], index) => <button key={name} type="button" aria-pressed={service === index} onClick={() => change(() => setService(index))}><Scissors aria-hidden="true" size={20} /><b>{name}</b><span>{minutes} minutes</span></button>)}</div>
        <div role="group" aria-label="Day">{salonDays.map((name, index) => <button key={name} type="button" aria-pressed={day === index} onClick={() => change(() => setDay(index))}>{name}</button>)}</div>
        <div role="group" aria-label="Time">{salonTimes.map(([name, free]) => <button key={name} type="button" disabled={!free} aria-pressed={time === name} onClick={() => change(() => setTime(name))}>{name}</button>)}</div>
        <ChatPreview text={`Hello, can I book a ${salonServices[service][0].toLowerCase()} on ${salonDays[day]} at ${time}?`} sent={sent} onSend={() => setSent(true)} action="Ask for this time" />
      </div>
    </div>
  );
}

type Product = { name: string; art: ArtName; price: number; stock: number };
const products: Product[] = [
  { name: "Stone mug", art: "mug", price: 450, stock: 12 },
  { name: "Round vase", art: "vase", price: 1250, stock: 4 },
  { name: "Leather bag", art: "bag", price: 3900, stock: 3 },
  { name: "Sandal candle", art: "candle", price: 380, stock: 20 },
  { name: "Wall clock", art: "clock", price: 1800, stock: 6 },
  { name: "Desk plant", art: "plant", price: 520, stock: 9 },
];
const payments = ["UPI", "Card", "Cash on delivery"];
const free = 1500;

/** An online shop from both sides of the counter. */
export function ShopShow({ items }: { items: ShowcaseItems }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [payment, setPayment] = useState(0);
  const [paid, setPaid] = useState(false);
  const chosen = products.filter(({ name }) => cart[name]);
  const goods = chosen.reduce((sum, { name, price }) => sum + price * cart[name], 0);
  const delivery = goods === 0 || goods >= free ? 0 : 80;
  const add = (product: Product, by: number) => setCart((now) => ({ ...now, [product.name]: Math.min(product.stock, Math.max(0, (now[product.name] ?? 0) + by)) }));
  const restart = () => { setCart({}); setPaid(false); };
  return (
    <div className="show-shop">
      <div className="shop-front">
        <p className="shop-bar"><b>Your Shop</b><span><ShoppingBag aria-hidden="true" size={20} />{chosen.reduce((sum, { name }) => sum + cart[name], 0)}</span></p>
        <ul>
          {products.map((product) => (
            <li key={product.name}>
              <button type="button" disabled={paid} onClick={() => add(product, 1)} aria-label={`Add ${product.name}, ${rupees(product.price)}`}>
                <Art name={product.art} />
                <span><b>{product.name}</b>{rupees(product.price)}</span>
                <i aria-hidden="true">{cart[product.name] ? cart[product.name] : <Plus size={20} />}</i>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="shop-cart">
        <h3>{paid ? "Thank you" : "Cart"}</h3>
        {paid ? (
          <div className="shop-done" role="status"><Check aria-hidden="true" size={40} strokeWidth={2.5} /><p>Order 1042 is placed. {payment === 2 ? "Pay when it arrives." : `Paid by ${payments[payment]}.`}</p><button type="button" onClick={restart}><RotateCcw aria-hidden="true" size={18} />Start again</button></div>
        ) : chosen.length ? (
          <>
            <ul>{chosen.map((product) => <li key={product.name}><span>{product.name}</span><button type="button" aria-label={`One ${product.name} less`} onClick={() => add(product, -1)}><Minus size={16} /></button><em>{cart[product.name]}</em><b>{rupees(product.price * cart[product.name])}</b></li>)}</ul>
            <p className="shop-ship"><Truck aria-hidden="true" size={20} />{delivery ? `${rupees(free - goods)} more for free delivery` : "Delivery is free"}</p>
            <p className="shop-sum"><span>To pay</span><b>{rupees(goods + delivery)}</b></p>
            <div role="group" aria-label="How to pay">{payments.map((name, index) => <button key={name} type="button" aria-pressed={payment === index} onClick={() => setPayment(index)}>{name}</button>)}</div>
            <button type="button" className="shop-pay" onClick={() => setPaid(true)}>Place the order<ArrowRight aria-hidden="true" size={18} /></button>
          </>
        ) : <p className="shop-empty">Tap a product to add it.</p>}
      </div>
      <div className="shop-back">
        <p className="shop-bar"><b>What you see</b><Bell aria-hidden="true" size={20} data-new={paid} /></p>
        <p className="shop-note" data-new={paid}>{paid ? `New order 1042, ${rupees(goods + delivery)}, ${payments[payment]}` : "Waiting for the next order"}</p>
        <table>
          <thead><tr><th scope="col">Product</th><th scope="col">In stock</th></tr></thead>
          <tbody>{products.map(({ name, stock }) => { const left = stock - (paid ? cart[name] ?? 0 : 0); return <tr key={name} data-low={left < 4}><th scope="row">{name}</th><td>{left}{left < 4 && <span> low</span>}</td></tr>; })}</tbody>
        </table>
      </div>
      <p className="show-note">Example shop. Products, prices and the order number are made up, and no payment is taken.</p>
      <Points items={items} />
    </div>
  );
}

const moved = [["/about-us.html", "/about"], ["/product.php?id=14", "/vases/round-vase"], ["/contact_new2.html", "/contact"]] as const;

/** The same business before and after, with a handle to compare. */
export function RedesignShow({ items }: { items: ShowcaseItems }) {
  const [at, setAt] = useState(50);
  const [asked, setAsked] = useState(0);
  return (
    <div className="show-redesign" style={{ "--at": `${at}%` } as React.CSSProperties}>
      <div className="twice">
        <div className="twice-new" aria-hidden="true">
          <span className="tn-nav"><b>Round &amp; Co</b><i>Shop</i><i>About</i><i>Visit</i><em>Call us</em></span>
          <strong>Quiet things for loud days.</strong>
          <span className="tn-go">See the collection <ArrowRight /></span>
          <Art name="vase" className="tn-main" />
          <span className="tn-row"><span><Art name="clock" />Clocks</span><span><Art name="mug" />Cups</span><span><Art name="plant" />Plants</span></span>
        </div>
        <div className="twice-old" aria-hidden="true">
          <b>*** WELCOME TO ROUND &amp; CO ***</b>
          <span className="to-nav"><u>Home</u> | <u>About Us</u> | <u>Products</u> | <u>Gallery</u> | <u>Feedback</u> | <u>Contact Us</u> | <u>Site Map</u></span>
          <span className="to-left"><b>Categories</b><u>Vase</u><u>Clock</u><u>Cup</u><u>Plant</u><u>New!!</u><b>Visitors</b><i>0014832</i></span>
          <span className="to-body"><b>About our shop</b>We are leading supplier of all types of home decoration items. We provide best quality products at reasonable rates. Kindly go through our website and contact us for further details. Customer satisfaction is our motto.<span><Art name="vase" /><Art name="clock" /><Art name="mug" /></span><u>Click here for more details</u></span>
        </div>
        <span className="twice-line" aria-hidden="true"><i /></span>
        <input type="range" min={0} max={100} value={at} aria-label="Compare the old and the new website" onChange={(event) => setAt(Number(event.target.value))} />
        <span className="twice-tag" data-side="old" aria-hidden="true">Before</span>
        <span className="twice-tag" data-side="new" aria-hidden="true">After</span>
      </div>
      <div className="moved">
        <div><h3>Old links keep working</h3><p>People and Google still have your old addresses. Choose one and see where it leads.</p></div>
        <div className="moved-list" role="group" aria-label="Old addresses">{moved.map(([from], index) => <button key={from} type="button" aria-pressed={asked === index} onClick={() => setAsked(index)}>{from}</button>)}</div>
        <p role="status" key={asked}><ArrowRight aria-hidden="true" size={24} /><b>{moved[asked][1]}</b><span>Moved permanently. Nobody sees an error page.</span></p>
      </div>
      <p className="show-note">Example. Both websites were drawn for this page, for a shop that does not exist.</p>
      <Points items={items} />
    </div>
  );
}
