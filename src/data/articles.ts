import { pricing } from "@/config/site";
import { lowestPrice, premiumPrice } from "@/lib/contact";

const [standard, premium] = pricing.types;

export type Article = {
  slug:
    | "website-architecture-that-supports-growth"
    | "human-supervision-in-ai-workflows"
    | "what-technical-seo-actually-covers"
    | "how-much-does-a-website-cost-in-india"
    | "do-i-need-a-website-with-instagram-and-google-maps"
    | "why-is-my-website-not-showing-on-google";
  title: string;
  /** Search result title, when the heading is long or close to another page. */
  seoTitle?: string;
  category: string;
  excerpt: string;
  date: string;
  updated: string;
  minutes: number;
  intro: string;
  sections: Array<{ heading: string; text: string[] }>;
  /** Where the facts come from. Shown at the end of the guide. */
  sources?: Array<{ name: string; href: string }>;
  /** Pages on this website that continue the subject. */
  next?: Array<{ label: string; href: string }>;
};

export const articles: Article[] = [
  {
    slug: "how-much-does-a-website-cost-in-india",
    title: "How Much Does a Website Cost in India?",
    seoTitle: "How to Compare Website Quotes in India: A Buyer's Guide",
    category: "Buying a website",
    excerpt: "Why one quote is five times another, which costs come back every year, and seven questions to ask before you pay.",
    date: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro: "Ask three people for a website price and you get three very different numbers. Often all three are honest. They are just not talking about the same thing. This guide shows you what hides behind a price, so you can compare quotes line by line.",
    sections: [
      {
        heading: "First, our own prices",
        text: [
          `It is only fair to start with ours. A ${standard.name} website with up to ${standard.pages} pages is ${lowestPrice}. A ${premium.name} website with up to ${premium.pages} pages, an admin panel and online payments is ${premiumPrice}. Online shops, booking and billing get a fixed price after a short call.`,
          "Domain name and hosting for the first year and support for fixes for 1 year are included in all of them. Other companies draw these lines in other places, and that is the main reason quotes are hard to compare.",
        ],
      },
      {
        heading: "What makes a website cost more",
        text: [
          "The number of pages matters less than people think. Ten pages with the same layout are quick to make. Two pages with a booking calendar are not.",
          "These five things move the price most: a way to change the website yourself, taking payments, a shop with stock, anything that must calculate or remember, and a second language. If a quote is high, look for one of these. If a quote is low and you need one of these, ask if it is really included.",
          "Text and photos count too. If you give both, the work is shorter. If somebody must write, translate or photograph, that is extra work in every company.",
        ],
      },
      {
        heading: "The costs that come back every year",
        text: [
          "A website is not paid once. The domain name must be renewed, normally every year. Hosting must be paid. Some companies charge for email addresses, and some for updates and help.",
          "Look for the renewal price, not only the first price. A low first year with a high second year is common in this market. Add up three years and compare that number.",
          "If you take payments online, the payment company keeps a part of each one. Razorpay, for example, lists a 2% platform fee, plus 18% GST on that fee. On a payment of ₹1,000 that is ₹23.60. It is not a website cost, but it belongs in your calculation.",
        ],
      },
      {
        heading: "What a very cheap website can cost you later",
        text: [
          "Some very cheap offers are fine for a simple page. The trouble starts with what is not said. The domain may be registered in the seller's name. The design may be used for a hundred other shops. There may be nobody to call when the form stops working.",
          "The domain is the most serious one. If it is not in your name, you can lose your address, your email and your place on Google in one day. Ask for it in writing before you pay.",
        ],
      },
      {
        heading: "Seven questions to ask before you pay",
        text: [
          "1. How many pages are included, and what does one more page cost?",
          "2. Is the domain registered in my name? Can I log in to it?",
          "3. What do I pay in the second year, and to whom?",
          "4. Can I change text and photos myself?",
          "5. If something breaks, who fixes it, for how long, and is it free?",
          "6. Does the price include GST?",
          "7. If we stop working together, what do I get to take with me?",
          "A good company answers all seven in a few minutes. Ask for the answers in the written quote, not only on the phone.",
        ],
      },
      {
        heading: "A simple way to decide",
        text: [
          "Write down the one thing your website must do. Bring calls? Show a menu? Take orders? Then choose the smallest website that does this well. You can add the rest when the first part is earning its place.",
        ],
      },
    ],
    sources: [
      { name: "Razorpay: payment gateway pricing in India", href: "https://razorpay.com/pricing/" },
      { name: "ICANN: rights of domain name owners", href: "https://www.icann.org/resources/pages/benefits-2013-09-16-en" },
    ],
    next: [{ label: "See what each of our prices includes", href: "/pricing" }, { label: "What a redesign costs", href: "/services/website-redesign" }],
  },
  {
    slug: "do-i-need-a-website-with-instagram-and-google-maps",
    title: "Do I Need a Website If I Already Have Instagram and Google Maps?",
    seoTitle: "Do I Need a Website If I Have Instagram and Google Maps?",
    category: "Buying a website",
    excerpt: "Sometimes not yet. What Instagram and Google Maps do well, where they stop, and a two-minute test for your own business.",
    date: "2026-12-20",
    updated: "2026-12-20",
    minutes: 4,
    intro: "We build websites, so you may expect us to say yes. The honest answer is: it depends on what your customers ask you. Some businesses do well without one for years. Others lose people every day and never hear about it.",
    sections: [
      {
        heading: "What Google Maps does well",
        text: [
          "If people search for something near them, your Google Business Profile is what they see first. It shows your address, timings, photos, reviews and phone number. If you have not completed it, do that today, before you spend money on anything else.",
          "Google says that businesses with complete and accurate information are more likely to show up in local results. It also says that nobody can pay for a better place there. So be careful if somebody offers to sell you one.",
        ],
      },
      {
        heading: "What Instagram does well",
        text: [
          "Instagram shows that you are alive. New work, new pieces, a busy evening. People who already follow you stay close. Since July 2025, public posts from professional accounts can also appear in Google search, unless you switch that off.",
          "But a post is made for today. A customer who wants your price list, your timings or last year's wedding photos has to scroll, and most people do not.",
        ],
      },
      {
        heading: "Where both of them stop",
        text: [
          "You do not own them. The layout, the rules and the reach can change without asking you. An account can be locked, and then your photos, your messages and your followers are behind a closed door.",
          "Both show you next to your competitors. On a map, the next hall or the next salon is one tap away. On your own website there is only you.",
          "And neither has room for a full answer. What is included? How many guests? Which sizes? What happens if I cancel? These are the questions people ask just before they decide.",
        ],
      },
      {
        heading: "A website helps the other two",
        text: [
          "It is not one against the other. Google says that how well known a business is also plays a part in local results, and that links from other websites count towards it. Your Business Profile has a place for your website address. Your Instagram profile has one too.",
          "So the simple plan is this: Instagram makes people curious, Maps brings them to the door, and the website answers everything in between.",
        ],
      },
      {
        heading: "The two-minute test",
        text: [
          "Open your last twenty messages or calls. Count how many asked something that a page could answer: price, timings, capacity, sizes, location, what is included.",
          "Fewer than five? Complete your Google profile, keep posting and wait. More than ten? A small website will save you time from the first week. In between, start with one good page.",
          "There are two more cases where the answer is yes: you need an email address at your own name for offices or tenders, or you want to be found for something you do and not only for where you are.",
        ],
      },
    ],
    sources: [
      { name: "Google: tips to improve your local ranking", href: "https://support.google.com/business/answer/7091?hl=en" },
      { name: "The Week: Instagram posts in Google and Bing search, July 2025", href: "https://www.theweek.in/news/sci-tech/2025/07/12/social-media-instagram-posts-and-reels-will-now-pop-up-on-google-and-bing-searches-how-to-enable-disable-this-setting.html" },
    ],
    next: [{ label: "How we build a website, step by step", href: "/services/website-development" }, { label: "Websites for boutiques and salons", href: "/industries/boutiques-salons" }],
  },
  {
    slug: "why-is-my-website-not-showing-on-google",
    title: "Why Is My Website Not Showing on Google?",
    category: "SEO and Performance",
    excerpt: "Find the reason in ten minutes: one free check, then five common causes and what to do about each.",
    date: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro: "Your website is online, you type your business name into Google, and nothing. Before you pay anybody, do one check. It tells you which of two very different problems you have.",
    sections: [
      {
        heading: "The ten-second check",
        text: [
          "Type this into Google, with your own address: site:yourname.com",
          "If you see your pages, Google knows you. Your problem is the order of results, so go to the last two parts of this guide. If you see nothing, Google has not stored your website yet. Read on from here.",
        ],
      },
      {
        heading: "Reason 1: it is new",
        text: [
          "This is the most common one. Google says that finding and storing a new page typically takes anywhere from a day or two to a few weeks, and it asks you to wait at least a week after you send a sitemap before you think something is wrong.",
          "You can help. Open Google Search Console, which is free. Add your website, send your sitemap and ask Google to index the home page with the URL Inspection tool. Asking many times does not make it faster.",
        ],
      },
      {
        heading: "Reason 2: the website tells Google to stay away",
        text: [
          "While a website is being built, it is normal to hide it. Sometimes nobody remembers to switch that off. It is a single line called noindex, or a rule in a small file called robots.txt. In WordPress it is one tick box in the reading settings.",
          "The URL Inspection tool shows this clearly: look for indexing not allowed, or crawling not allowed. Ask your developer to remove the line. It takes a few minutes.",
        ],
      },
      {
        heading: "Reason 3: no other page leads to it",
        text: [
          "Google mostly finds pages by following links. If nothing on the internet links to your website, it may not be noticed for a long time.",
          "Start with the links that you control: your Google Business Profile, Instagram, Facebook, your supplier's dealer list, your association. Inside your website, every page should be one or two taps from the home page.",
        ],
      },
      {
        heading: "Reason 4: there is too little on the page",
        text: [
          "Google can visit a page and decide not to keep it. Search Console then says: crawled, currently not indexed. This often happens when a page says almost nothing, or the same as many other pages.",
          "The cure is not more keywords. Write what a customer would ask on the phone: what you do, where, for whom, at what price and how it works.",
        ],
      },
      {
        heading: "You are on Google, but far down",
        text: [
          "Try your business name first. If your website appears for your name, the basics work. For wider searches, such as your trade and your city, you compete with everyone who does the same. That needs good pages, a complete Google Business Profile, real reviews and time.",
          "Google says some changes show within hours and others take several months, and that you should usually wait a few weeks before you judge the result.",
        ],
      },
      {
        heading: "Who to be careful with",
        text: [
          "Anyone who promises the first place. Google itself writes that no one can guarantee a number 1 ranking, and that you should beware of companies that claim a special relationship with Google.",
          "A fair offer tells you what will be changed, why, and how you can see the result yourself in Search Console.",
        ],
      },
    ],
    sources: [
      { name: "Google: why is my page missing from Google Search?", href: "https://support.google.com/webmasters/answer/7474347?hl=en" },
      { name: "Google: URL Inspection tool", href: "https://support.google.com/webmasters/answer/9012289?hl=en" },
      { name: "Google: blocking a page with noindex", href: "https://developers.google.com/search/docs/crawling-indexing/block-indexing" },
      { name: "Google: SEO starter guide", href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { name: "Google: do you need an SEO?", href: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
    ],
    next: [{ label: "SEO for small businesses", href: "/services/seo-optimization" }, { label: "What technical SEO covers", href: "/insights/what-technical-seo-actually-covers" }],
  },
  {
    slug: "website-architecture-that-supports-growth",
    title: "Website Architecture That Supports Sustainable Growth",
    category: "Website Development",
    excerpt: "How to plan pages, menus and components so a website can grow without being rebuilt every two years.",
    date: "2026-12-19",
    updated: "2026-12-19",
    minutes: 4,
    intro: "Most websites are not replaced because they look old. They are replaced because nobody can add to them any more. The menu is full, every new page needs a special layout, and changing one thing breaks another. A little planning at the start avoids most of it.",
    sections: [
      {
        heading: "Start with questions, not pages",
        text: [
          "Before drawing a menu, write down the questions people bring to your website. What does this company do? Can it help with my problem? What does it cost to start? Who will I be working with? How do I get in touch?",
          "Group the questions that belong together. Each group is a candidate for a page. A page that answers no real question is probably there for the company and not for the visitor.",
        ],
      },
      {
        heading: "Give each page one job",
        text: [
          "A page about three services is hard to understand and hard to find. Someone searching for help with a domain transfer does not want to read about logo design first. One page for one need is easier to write, easier to link to and easier for a search engine to match with a question.",
          "The test is simple: can you finish the sentence \"This page is for people who want to...\" without using the word \"and\"?",
        ],
      },
      {
        heading: "Choose addresses you can keep",
        text: [
          "Links to your website live in emails, bookmarks, printed leaflets and search results. When an address changes without a redirect, all of those break quietly.",
          "Use short, plain addresses such as /services/website-repair. Leave out years, department names and anything else that will be wrong later. If an address must change, redirect the old one to the closest matching page, not to the home page.",
        ],
      },
      {
        heading: "Build with parts that repeat",
        text: [
          "A good website has fewer designs than pages. A service page, a project page and an article each follow a pattern. Within those patterns the same buttons, cards and headings appear again and again.",
          "This is faster to build, but the real benefit comes later. When a button needs a better colour contrast, it is fixed once. When the tenth service is added, nobody has to design it from nothing.",
        ],
      },
      {
        heading: "Decide who looks after it",
        text: [
          "Every page needs an owner, even in a company of two. The owner answers one question twice a year: is this still true? Old prices, former employees and finished offers cost more trust than a plain design ever will.",
          "Write the owner and the review date somewhere the team can see. It takes ten minutes and keeps the website honest.",
        ],
      },
      {
        heading: "A short checklist",
        text: [
          "List the real questions. Give each page one job. Keep addresses short and permanent. Reuse components. Name an owner for every page. If a new idea does not fit the structure, change the structure on purpose instead of squeezing the page in.",
        ],
      },
    ],
  },
  {
    slug: "human-supervision-in-ai-workflows",
    title: "Human Supervision in Practical AI Workflows",
    category: "AI and Automation",
    excerpt: "Where a person should stay in the loop when you automate work with AI, and how to design that step so it is actually used.",
    date: "2026-12-19",
    updated: "2026-12-19",
    minutes: 4,
    intro: "AI tools can read a hundred messages before you finish your coffee. They can also be wrong in a calm and convincing voice. Supervision is how you keep the first without paying for the second. It works best when it is part of the design and not an apology added later.",
    sections: [
      {
        heading: "Sort tasks by what a mistake costs",
        text: [
          "Do not ask whether AI can do a task. Ask what happens when it does the task badly. A wrong label on an internal note is a small annoyance. A wrong amount on an invoice, a rejected job applicant or a deleted record is not.",
          "Low-cost mistakes can run automatically and be checked by sample. High-cost mistakes need a person before the action, not after it.",
        ],
      },
      {
        heading: "Separate drafting from deciding",
        text: [
          "AI is strong at first drafts: a reply, a summary, a suggested category, a list of points to check. Let it prepare and let a person decide. In practice this means the system creates a draft with an approve button, and nothing leaves the building until somebody presses it.",
          "Write down who that somebody is. Shared responsibility for an approval usually means nobody feels responsible.",
        ],
      },
      {
        heading: "Show the evidence next to the answer",
        text: [
          "A reviewer who sees only a score will accept the score. A reviewer who sees the score and the sentence it was based on can disagree with it. So show the source: the paragraph, the email or the line in the document.",
          "This also makes review faster. Checking a claim against its source takes seconds. Checking it from memory takes a meeting.",
        ],
      },
      {
        heading: "Plan for \"I am not sure\"",
        text: [
          "Every automated step needs a third result besides yes and no. When the input is unclear, incomplete or unusual, the item should go to a person with a note about what was missing.",
          "Watch how many items land there. If it is nearly all of them, the automation is not helping. If it is none, the system may be hiding its doubts.",
        ],
      },
      {
        heading: "Keep a record you can read",
        text: [
          "Save what came in, what the system suggested, what the person changed and when. You need it to explain a decision to a customer, and you need it to improve the system. The corrections people make are the most useful data you will collect.",
          "Be equally clear about what must not be stored. Decide early which personal data the AI provider may receive, how long it is kept and who can look at it.",
        ],
      },
      {
        heading: "Start with one task",
        text: [
          "Choose one repeated task, measure how long it takes today, automate the drafting and keep the approval. After a few weeks compare time, errors and how the team feels about it. Then decide whether to go further. A small automation that people trust is worth more than a large one they work around.",
        ],
      },
    ],
  },
  {
    slug: "what-technical-seo-actually-covers",
    title: "What Technical SEO Actually Covers",
    category: "SEO and Performance",
    excerpt: "A plain guide to crawling, indexing, speed and structured data, and what technical SEO cannot do for you.",
    date: "2026-12-19",
    updated: "2026-12-19",
    minutes: 4,
    intro: "Technical SEO sounds mysterious and is mostly housekeeping. It makes sure a search engine can reach your pages, understand them and show the right one. It does not make a weak page interesting. Knowing the difference saves a lot of money.",
    sections: [
      {
        heading: "Crawling: can the page be reached?",
        text: [
          "Search engines follow links. If no page links to your new service, it may take a long time to be noticed. The robots.txt file tells crawlers which areas to leave alone, and a single wrong line there can hide a whole website.",
          "A sitemap is a list of the pages you want found. It helps discovery, especially on new or large sites, but it does not replace normal links between pages.",
        ],
      },
      {
        heading: "Indexing: is the page kept?",
        text: [
          "Being crawled does not mean being stored. Search engines leave out pages that are nearly the same as others, nearly empty or marked as not for indexing. The canonical tag tells them which version of a page is the main one when several addresses show the same content.",
          "Google Search Console shows which pages are indexed and gives a reason for those that are not. It is free, and it is the first thing to set up.",
        ],
      },
      {
        heading: "Meaning: is the page understood?",
        text: [
          "The title, the main heading and the first paragraph should agree about what the page is for. That helps people as much as machines. Structured data adds labels in a standard format: this is a company, this is an article, this is a breadcrumb.",
          "Labels can make a result look richer, but only describe what is visible on the page. Invented ratings or hidden claims can lead to penalties.",
        ],
      },
      {
        heading: "Speed and stability",
        text: [
          "Core Web Vitals measure three things people feel: how fast the main content appears, how quickly the page reacts to a tap, and whether things jump around while loading.",
          "Large images, too many scripts and late-loading adverts are the usual causes. Test on an ordinary phone, not on the developer's laptop.",
        ],
      },
      {
        heading: "Moves and redesigns",
        text: [
          "Most sudden losses follow a redesign. Pages disappear, addresses change and nobody writes redirects. Before any move, list the current addresses, note which ones bring visitors, and map each to its new home with a permanent redirect.",
          "After launch, check Search Console daily for the first two weeks. Problems found early are usually easy to repair.",
        ],
      },
      {
        heading: "What it cannot do",
        text: [
          "Technical work removes obstacles. It cannot replace a page that answers the question better than others, or the trust that comes from being known and mentioned. Nobody can promise a position, because rankings are decided by the search engine and change all the time.",
          "So do the housekeeping once, keep it clean, and spend most of your effort on pages worth finding.",
        ],
      },
    ],
  },
];
