export type Article = {
  slug:
    | "website-architecture-that-supports-growth"
    | "human-supervision-in-ai-workflows"
    | "what-technical-seo-actually-covers";
  title: string;
  category: string;
  excerpt: string;
  date: string;
  updated: string;
  minutes: number;
  intro: string;
  sections: Array<{ heading: string; text: string[] }>;
};

export const articles: Article[] = [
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
