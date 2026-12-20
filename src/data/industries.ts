import { lowestPrice, premiumPrice } from "@/lib/contact";
import type { Service } from "./services";

/** Pages written for one kind of business. Every one has its own problems, pages, features, example and questions. */
export type Industry = {
  slug: "function-halls" | "restaurants-cafes-bakeries" | "boutiques-salons";
  name: string;
  summary: string;
  /** Picture in public/images/examples. */
  picture: string;
  seoTitle: string;
  seoDescription: string;
  hero: string;
  copy: string;
  problemsTitle: string;
  problems: Array<[problem: string, answer: string]>;
  exampleTitle: string;
  example: "hall" | "menu" | "boutique";
  pagesTitle: string;
  pages: Array<[name: string, holds: string]>;
  featuresTitle: string;
  /** `type` is the smallest website type that includes it. */
  features: Array<{ title: string; copy: string; type: "Standard" | "Premium" | "Custom" }>;
  faqs: Array<[question: string, answer: string]>;
  message: string;
  related: Service["slug"][];
};

export const industries: Industry[] = [
  {
    slug: "function-halls",
    name: "Function halls",
    summary: "Photos, capacity and date enquiries, before the first phone call.",
    picture: "hall",
    seoTitle: "Function Hall and Banquet Hall Website Design",
    seoDescription: "Websites for function halls and banquet halls: photos, capacity, parking, date enquiries and a WhatsApp button. Try the example and see the price.",
    hero: "Let Families See Your Hall Before They Visit.",
    copy: "Photos, how many guests fit, parking, and a simple way to ask if a date is free.",
    problemsTitle: "The same five questions, all day",
    problems: [
      ["“Is the 14th free?”", "People choose a date and send it with the number of guests. You answer once, with all the facts in front of you."],
      ["“How many people fit?”", "Seated, standing and dining numbers for each hall are on the page, so nobody books a hall that is too small."],
      ["“Can you send photos?”", "One link with the stage, the dining area, the rooms and the parking. No more sending the same 20 photos."],
      ["“Where exactly is it?”", "A map with a directions button, and a note about the nearest landmark and the parking entrance."],
      ["“What is included?”", "Chairs, stage, power backup, kitchen, rooms. A clear list, and what costs extra."],
    ],
    exampleTitle: "Try it as a guest would",
    example: "hall",
    pagesTitle: "Five pages are usually enough",
    pages: [
      ["Home", "The best photo of your hall, where it is and the date enquiry."],
      ["The hall", "Size, guests, stage, air conditioning, power backup and rooms."],
      ["Photos", "Weddings, receptions and birthdays, and how the empty hall looks."],
      ["What is included", "Facilities, catering rules, decoration rules and timings."],
      ["Contact", "Map, phone, WhatsApp and the enquiry form."],
    ],
    featuresTitle: "What helps a hall get more enquiries",
    features: [
      { title: "Date and guest enquiry", copy: "Date, type of event and number of guests arrive in one message.", type: "Standard" },
      { title: "Photo gallery by event", copy: "A family planning a wedding sees weddings first.", type: "Standard" },
      { title: "Directions button", copy: "Opens Google Maps at your gate, not at the next street.", type: "Standard" },
      { title: "Change photos yourself", copy: "Add last night's decoration from your phone.", type: "Premium" },
      { title: "Advance payment online", copy: "Take the booking amount through one payment provider.", type: "Premium" },
      { title: "Live calendar", copy: "Free and booked dates on the website, updated by you.", type: "Custom" },
    ],
    faqs: [
      ["Can people book a date directly on the website?", "Yes, if you want that. A live calendar with booking is a special feature, so it belongs to the Custom type. Many halls start with a date enquiry, because they want to speak to the family before they confirm."],
      ["We have two halls in one building. Is that a problem?", "No. Each hall gets its own page with its own photos and guest numbers. Both use the same enquiry form, and the message says which hall it is about."],
      ["Should I show my rent on the website?", "It is your choice. If the rent changes by season, you can show a starting amount, or only say what is included and answer the price on the phone. We help you word it clearly."],
      ["We only have phone photos. Can you use them?", "Yes, to start. Take them during the day with the lights on, and from the corner of the hall. Good photos make the biggest difference, so replace them when you have better ones."],
      ["We are already on Google Maps. Is that not enough?", "Google Maps helps people find you. The website answers what Maps has no space for: rules, rooms, guest numbers and a date enquiry. The two work best when they link to each other."],
    ],
    message: "Hi Technicians, I need a website for my function hall.",
    related: ["website-development", "seo-optimization", "website-maintenance"],
  },
  {
    slug: "restaurants-cafes-bakeries",
    name: "Restaurants, cafes and bakeries",
    summary: "A menu people can read on a phone, with table and cake orders.",
    picture: "biryani",
    seoTitle: "Restaurant, Cafe and Bakery Website Design and Cost",
    seoDescription: "Websites for restaurants, cafes and bakeries: phone menu, QR menu for tables, table requests and cake orders. Open the example menu and see the price.",
    hero: "Your Menu, Open on Every Phone.",
    copy: "Today's dishes and prices, a QR code for your tables, and table or cake orders on WhatsApp.",
    problemsTitle: "Where orders get lost today",
    problems: [
      ["The menu is a blurry photo", "Guests pinch and zoom on an old picture. A real menu page is sharp, can be searched and loads quickly."],
      ["Prices changed, the print did not", "Change a price once, and it is right on the website and on every table QR code."],
      ["Cake orders come in pieces", "Weight, flavour, the name on the cake and the pickup time, asked in one form instead of ten messages."],
      ["Delivery apps know your guests, you do not", "Your own page brings regular guests straight to you. Keep the apps too, if they work for you."],
    ],
    exampleTitle: "Order something from the example",
    example: "menu",
    pagesTitle: "A small website, with the menu in the middle",
    pages: [
      ["Home", "Your food, your timings and whether you are open now."],
      ["Menu", "Dishes, prices and veg or non-veg marks, in groups that are easy to jump between."],
      ["Order a cake", "Weight, flavour, message and pickup time."],
      ["Book a table", "Day, time and number of people, sent to your WhatsApp."],
      ["Find us", "Map, phone, parking and opening hours."],
    ],
    featuresTitle: "What each kind of place needs",
    features: [
      { title: "QR menu", copy: "One code on each table opens the menu page. No app to install.", type: "Standard" },
      { title: "Table requests", copy: "Day, time and number of people in one WhatsApp message.", type: "Standard" },
      { title: "Cake order form", copy: "Every detail the baker needs, with nothing to ask again.", type: "Standard" },
      { title: "Change the menu yourself", copy: "Mark a dish as finished, or change a price, from the admin panel.", type: "Premium" },
      { title: "Pay for an order online", copy: "Take an advance for large or custom orders.", type: "Premium" },
      { title: "Full online ordering", copy: "Cart, delivery area, kitchen list and order status.", type: "Custom" },
    ],
    faqs: [
      ["What does a restaurant website cost?", `A website with up to 5 pages, a menu page and a WhatsApp button is ${lowestPrice}. If you want to change the menu yourself, the Premium type is ${premiumPrice}. Online ordering with a cart gets its own fixed price after a short call.`],
      ["Do guests need an app for the QR menu?", "No. The phone camera opens the menu in the browser. If a price changes, the same printed code keeps working."],
      ["Can I change today's menu myself?", "Yes, with the admin panel in the Premium type. You log in from your phone, change the dish or the price and save."],
      ["Can people order and pay on my website?", "A simple payment, such as an advance for a cake, fits the Premium type. A full ordering system with a cart, delivery areas and a kitchen list is made as a Custom website."],
      ["I already sell on delivery apps. Why a website too?", "The apps bring new people. Your own website is for those who already know you: they see your full menu, call you or order directly, and find the right address on Google."],
      ["Can the menu be in Telugu and English?", "Yes. Tell us at the start, because a second language adds pages and changes how the menu is planned."],
    ],
    message: "Hi Technicians, I need a website for my restaurant, cafe or bakery.",
    related: ["ecommerce-websites", "seo-optimization", "landing-pages"],
  },
  {
    slug: "boutiques-salons",
    name: "Boutiques and salons",
    summary: "A catalogue people ask about, and appointments without many calls.",
    picture: "saree1",
    seoTitle: "Boutique and Salon Website Design",
    seoDescription: "Websites for boutiques and salons: a catalogue with prices and colours, WhatsApp enquiries for each piece, and appointment requests. Try the example.",
    hero: "Your Best Pieces, Easy to Ask About.",
    copy: "A catalogue with photos, prices and colours, and appointments without ten missed calls.",
    problemsTitle: "What posts on Instagram cannot do",
    problems: [
      ["“Price please” under every photo", "Each piece has its price, fabric and sizes next to the picture. Those who write to you are ready to buy."],
      ["Last month's collection is buried", "On your website, people choose wedding, festival or everyday and see only that."],
      ["“Which one did you mean?”", "The WhatsApp button sends the name of the piece, so you know at once what to bring out."],
      ["Calls during a haircut", "People pick the service, the day and the time. You confirm when your hands are free."],
    ],
    exampleTitle: "Choose a piece, or book a chair",
    example: "boutique",
    pagesTitle: "Pages for a boutique, a salon or both",
    pages: [
      ["Home", "New pieces or your signature service, and where to find you."],
      ["Catalogue", "Grouped by occasion, with price, fabric and colours."],
      ["Services and prices", "For a salon: cut, colour, bridal and how long each one takes."],
      ["Made to measure", "How stitching works, what to bring and when it is ready."],
      ["Visit us", "Map, timings, parking, call and WhatsApp."],
    ],
    featuresTitle: "Start small, add when you need it",
    features: [
      { title: "Catalogue with WhatsApp", copy: "Each piece opens a chat with its name already typed.", type: "Standard" },
      { title: "Appointment request", copy: "Service, day and time in one message. You confirm it.", type: "Standard" },
      { title: "Instagram link", copy: "Your profile and your website send people to each other.", type: "Standard" },
      { title: "Add new pieces yourself", copy: "Photo, price, save. Mark sold pieces as sold.", type: "Premium" },
      { title: "Advance for bridal bookings", copy: "Hold the date with an online payment.", type: "Premium" },
      { title: "Cart, sizes and delivery", copy: "A full online shop with stock and orders.", type: "Custom" },
    ],
    faqs: [
      ["I sell on Instagram. What does a website add?", "A place where everything stays in order. People can look by occasion, see prices and find your address on Google. Keep posting on Instagram, and link each collection to its page."],
      ["Can I add new sarees and dresses myself?", "Yes, with the admin panel in the Premium type. You add the photo, name and price from your phone."],
      ["Do I need a full online shop?", "Not always. If most customers visit you or order on WhatsApp, a catalogue is enough. When you send parcels every day, a cart with payments and stock saves time. That is a Custom website."],
      ["Can clients choose a time with a certain stylist?", "A request with a wish such as “with Priya, Saturday morning” is simple and fits a normal website. A live calendar for each stylist is a booking system, so it is made as a Custom website."],
      ["How should I take the photos?", "Daylight, a plain wall and the same distance every time. Add one close photo of the border or the stitching. We send you a short list before you start."],
    ],
    message: "Hi Technicians, I need a website for my boutique or salon.",
    related: ["ecommerce-websites", "website-development", "portfolio-websites"],
  },
];
