import type { Service } from "./services";

/** The written content of each service page. Plain words, one idea per line. */
export type ServiceDetail = {
  heading: string;
  lead: string[];
  /** "This is for you if ..." */
  fit: string[];
  includes: Array<[title: string, copy: string]>;
  receive: string[];
  faqs: Array<[question: string, answer: string]>;
  related: Service["slug"][];
};

export const serviceDetails: Record<Service["slug"], ServiceDetail> = {
  "website-development": {
    heading: "A website that explains you in seconds.",
    lead: [
      "Most people decide whether to stay on a website before they scroll. So we start with the first screen: what you do, who it is for, and what to do next. Everything else on the page supports that.",
      "Then we build it properly. Our websites are written in Next.js and React, load quickly on ordinary phones, and give search engines clean pages to read. You can change text and images later without calling a developer for every comma.",
    ],
    fit: ["You have no website, or one you are embarrassed to share", "Your site looks fine but nobody contacts you from it", "You need a new design without losing the pages people already find"],
    includes: [
      ["Page planning", "We list the pages you need and what each one must achieve, before any design starts."],
      ["Design for every screen", "Phone, tablet and desktop layouts are designed together, so nothing is squeezed in afterwards."],
      ["Development", "Accessible, typed code that another engineer can pick up without a guided tour."],
      ["Enquiry forms", "Forms that check what people type, block simple spam and reach your inbox."],
      ["Search basics", "Titles, descriptions, headings, sitemap and structured data on every page from day one."],
      ["Launch", "Domain, SSL, redirects from old addresses and a final check on real devices."],
    ],
    receive: ["The finished website, live on your domain", "The source code, in your account", "A short guide to changing your content", "A list of every service the site depends on and who owns it"],
    faqs: [
      ["How much does a website cost?", "It depends on the number of pages, the design work and any special features. Send us a short brief and you get one fixed price in writing before work starts."],
      ["Can you redesign my existing website?", "Yes. We first check which pages already bring visitors, keep their addresses or redirect them, and then improve the design and speed."],
      ["Will my website work on phones?", "Yes. We design and test the phone version alongside the desktop version, not after it."],
      ["Can I update the website myself?", "If you want to, yes. We agree which parts you will edit and set up a simple way to do it. You can also send changes to us under a maintenance plan."],
    ],
    related: ["corporate-websites", "seo-optimization", "website-maintenance"],
  },
  "corporate-websites": {
    heading: "One clear voice for the whole company.",
    lead: [
      "A company website has several readers at once: customers, partners, candidates and sometimes investors. Each arrives with a different question. We organise the site so every one of them finds an answer in one or two clicks.",
      "We work with the people who own the content, agree a structure early and keep the tone consistent from the home page to the last policy page.",
    ],
    fit: ["Several departments publish on the same website", "Your services have grown but the menu has not", "Partners and candidates ask questions the site should answer"],
    includes: [
      ["Content structure", "A map of pages, menus and page types that still makes sense when you add the next service."],
      ["Company profile", "Who you are, what you do and how you work, written for outsiders."],
      ["Service and industry pages", "One page for one need, so visitors and search engines both know where to go."],
      ["Leadership and team", "Profiles in one format that are easy to add, change or remove."],
      ["News and resources", "A simple place to publish updates without breaking the design."],
      ["Enquiry routes", "Sales, support, careers and press messages reach the right inbox."],
    ],
    receive: ["A page map approved by your team", "Reusable page templates", "The live website with old addresses redirected", "Guidance for the people who will publish on it"],
    faqs: [
      ["Can several people edit the website?", "Yes. We agree who can change what, and set up editing so a mistake on one page cannot break the rest."],
      ["Do you write the content?", "We can structure and edit it with you. The facts and approvals stay with your company."],
      ["Can you support more than one language?", "Yes. Languages affect the structure, so tell us early and we plan the pages and addresses for it."],
      ["How do you handle approvals?", "In stages: structure, then design, then the finished pages. Each stage has one person on your side who signs it off."],
    ],
    related: ["website-development", "seo-optimization", "hosting-deployment"],
  },
  "portfolio-websites": {
    heading: "Let the work speak, quickly.",
    lead: [
      "A portfolio has one job: make someone want to work with you. Visitors look at two or three pieces and decide. We put your strongest work first, keep the words short and make the contact button impossible to miss.",
      "It suits designers, photographers, architects, developers, studios, consultants and anyone whose past work is the best argument for hiring them.",
    ],
    fit: ["Your work lives in social posts and shared folders", "You send a PDF and hope it opens on a phone", "Clients ask for examples and you have no single link to send"],
    includes: [
      ["Selection", "We help you choose fewer, better pieces and decide their order."],
      ["Project pages", "What the client needed, what you did and the result you can honestly show."],
      ["Fast images", "Large, sharp pictures that are resized and compressed for each screen."],
      ["About and contact", "A short profile, the services you offer and one clear way to reach you."],
      ["Your own domain", "Your name in the address bar, with a matching email address if you want one."],
      ["Easy updates", "Add a new project by filling in a few fields, not by editing code."],
    ],
    receive: ["A portfolio website on your own domain", "A repeatable layout for new projects", "Images prepared for web and social sharing", "Search titles for your name, your field and your city"],
    faqs: [
      ["How many projects should I show?", "Fewer than you think. Five strong ones usually say more than twenty mixed ones. We help you choose."],
      ["Can I add projects myself?", "Yes. Each project follows the same layout, so adding one means filling in the text and choosing images."],
      ["What if client work is confidential?", "You can describe the problem and your role without names, or keep selected projects behind a private link."],
      ["Will people find me on Google by name?", "We set up the titles, descriptions and structured data that help search engines connect the site to you. How quickly and how high it appears is decided by Google."],
    ],
    related: ["website-development", "landing-pages", "domain-management"],
  },
  "landing-pages": {
    heading: "One page. One decision.",
    lead: [
      "A landing page is for people who have just clicked an advert, an email or a link. They are curious for a few seconds. The page has to match what they clicked, answer the obvious doubts and offer one next step.",
      "We remove the menu full of exits, write for a single audience and measure what people do, so the next version is based on evidence.",
    ],
    fit: ["You are paying for adverts that lead to your home page", "You are launching a product, event or offer", "You want to test an idea before building the full website"],
    includes: [
      ["The offer", "One sentence that says what people get and why it matters now."],
      ["Page structure", "Promise, proof, details, questions and action, in an order that fits your audience."],
      ["Short forms", "Only the fields you will really use. Every extra field costs replies."],
      ["Speed", "A light page that opens quickly on mobile data."],
      ["Measurement", "Visits, clicks and form submissions recorded, with consent where it is required."],
      ["Second version", "A review of the first results and the changes worth testing next."],
    ],
    receive: ["A finished landing page on your domain or a subdomain", "A working form connected to your inbox or CRM", "Tracking for the one action that matters", "A list of ideas to test next"],
    faqs: [
      ["How is a landing page different from a website?", "A website helps many visitors do many things. A landing page helps one kind of visitor do one thing."],
      ["Can you connect it to my adverts and email tools?", "Yes. We connect the form to the tools you use and pass along the campaign each enquiry came from."],
      ["Do you guarantee a conversion rate?", "No. It depends on the offer, the audience and the traffic. We build it carefully, measure it honestly and improve it."],
      ["Can I reuse the page for other campaigns?", "Yes. We can build it as a template so the next campaign needs only new words and images."],
    ],
    related: ["website-development", "seo-optimization", "portfolio-websites"],
  },
  "custom-web-applications": {
    heading: "When the spreadsheet stops coping.",
    lead: [
      "Many business systems begin as a shared spreadsheet. Then come the copies, the wrong versions and the person who is the only one who understands it. That is usually the right moment for a small, well-made application.",
      "We study how the work happens today, agree the rules, and build the smallest system that removes the biggest problem. After that it can grow one useful piece at a time.",
    ],
    fit: ["Your team copies the same data between tools", "Customers call to ask for things they could see online", "You need to know who changed what, and when"],
    includes: [
      ["Dashboards", "The few numbers and lists your team checks every day, on one screen."],
      ["Customer portals", "A private area where customers see orders, documents, requests and status."],
      ["Admin panels", "A safe place for staff to manage content, users and settings."],
      ["CRM and workflow tools", "Enquiries, tasks, approvals and reminders that follow your own steps."],
      ["Access and history", "Roles decide who sees what, and important changes are recorded."],
      ["Connections", "Links to payment, email, accounting or existing systems through their APIs."],
    ],
    receive: ["A written description of the rules the system follows", "Working software at the end of every stage", "Tests for the parts that must not fail", "Source code, database and documentation in your accounts"],
    faqs: [
      ["Should we buy a ready-made tool instead?", "Sometimes, yes. If a product already fits most of your process, we will say so. Custom software makes sense when your process is the thing that makes you different."],
      ["Can we start small?", "We prefer it. The first version solves one real problem, and the people using it help decide what comes next."],
      ["Can you move our existing data?", "Yes. We check it, clean up what is inconsistent, test the import and keep the original untouched."],
      ["Who can maintain it later?", "Any capable engineer. We use common tools, keep the structure clear and hand over the documentation."],
    ],
    related: ["ai-automation", "hosting-deployment", "technical-support"],
  },
  "domain-management": {
    heading: "Your address, in your name.",
    lead: [
      "Your domain is the one part of your online presence you cannot easily replace. Yet many businesses discover that a former supplier owns it, or that nobody remembers the login.",
      "We put it in order: the right owner, the right records, renewal switched on and a written note of how everything is connected.",
    ],
    fit: ["You are not sure who controls your domain", "Email stopped working after a website change", "You are moving to a new provider and cannot afford downtime"],
    includes: [
      ["Choosing and registering", "Help finding a name that is short, available and easy to say on the phone."],
      ["DNS records", "The entries that point your website, email and tools to the right place."],
      ["Email records", "SPF, DKIM and DMARC, so your messages are less likely to be treated as spam."],
      ["Subdomains", "Separate addresses such as shop, app or support, without buying another name."],
      ["SSL certificates", "The padlock in the browser, issued and renewed automatically where the provider allows it."],
      ["Transfers", "Moving a domain between providers in a planned order, with a way back."],
    ],
    receive: ["A domain registered to your business", "A list of every DNS record and what it does", "Renewal dates and account access, in your hands", "A checked website and email connection"],
    faqs: [
      ["Do you own the domain after you set it up?", "No. It is registered in your name and your account, unless we agree something else in writing."],
      ["Will my email stop during a transfer?", "It should not if the records are copied before the switch. We plan the order, lower the waiting times and check delivery afterwards."],
      ["How long do DNS changes take?", "Often minutes, sometimes up to two days, because other networks keep the old answer for a while."],
      ["Are domain fees included?", "No. Registration and renewal are paid to the provider. We tell you the cost before you buy."],
    ],
    related: ["hosting-deployment", "technical-support", "website-development"],
  },
  "hosting-deployment": {
    heading: "Going live should be boring.",
    lead: [
      "A release should be a routine, not an event. We set up hosting so that every change is built the same way, checked the same way and can be taken back if something is wrong.",
      "You choose the provider with us. The account, the billing and the data stay in your name.",
    ],
    fit: ["Releases happen by copying files and hoping", "Your website is slow or goes down at busy times", "You want to leave a provider that is holding you back"],
    includes: [
      ["Choosing a provider", "A plain comparison of cost, location, limits and effort for what you are running."],
      ["Separate environments", "A safe place to test, apart from the live website your customers use."],
      ["Automatic releases", "Build, test and publish steps that run the same way each time."],
      ["Secrets and settings", "Passwords and keys stored outside the code, with access only for those who need it."],
      ["Migration", "Moving websites, applications and databases with a rehearsal first."],
      ["Monitoring and backups", "Alerts when something fails, and copies you can actually restore."],
    ],
    receive: ["A live, connected environment in your account", "A written release and rollback procedure", "A list of monthly third-party costs", "Access for the people you name"],
    faqs: [
      ["Which hosting providers do you work with?", "We work with common cloud and website hosting platforms and choose by need. If you already have an account you like, we can usually use it."],
      ["Is hosting included in your price?", "The setup work is. Provider charges are separate and paid from your own account, so you always see them."],
      ["Can you move my website without downtime?", "We plan for none: copy, test on the new server, then switch. If a short pause is unavoidable we tell you first and choose a quiet hour."],
      ["What happens if a release goes wrong?", "We go back to the previous version, then find the cause. That is why the rollback is prepared before the release."],
    ],
    related: ["domain-management", "website-maintenance", "custom-web-applications"],
  },
  "website-maintenance": {
    heading: "Someone is looking after it.",
    lead: [
      "Websites age quietly. Packages go out of date, forms stop sending, certificates expire, and usually a customer notices first. Maintenance means somebody checks before that happens.",
      "We agree what is covered, how to reach us and what counts as urgent. No vague promises, just a list.",
    ],
    fit: ["The person who built your site has moved on", "Nobody has updated it in the last year", "You want small changes done without a new project each time"],
    includes: [
      ["Updates", "Frameworks, plugins and packages kept current, and tested before they go live."],
      ["Security fixes", "Known problems reviewed and patched in order of risk."],
      ["Backups", "Regular copies, and a restore test so you know they work."],
      ["Monitoring", "Checks that the site is up, the forms send and the certificate is valid."],
      ["Content changes", "New text, images and pages added for you."],
      ["Monthly note", "What was done, what was found and what we suggest next."],
    ],
    receive: ["A written list of what is covered", "One place to send requests", "A record of every change", "Early warning about things that will need work"],
    faqs: [
      ["Can you maintain a website you did not build?", "Yes. We begin with a review, tell you what condition it is in, and then agree a plan."],
      ["What is not covered?", "New features and redesigns are separate projects with their own price. Hosting, domain and licence fees are paid to the provider."],
      ["How fast do you respond?", "Response times are written into your plan, because a brochure site and a busy shop need different ones."],
      ["Can I stop the plan?", "Yes, under the notice period in your agreement. You keep the code, the accounts and the records."],
    ],
    related: ["technical-support", "hosting-deployment", "seo-optimization"],
  },
  "technical-support": {
    heading: "Broken? Let's find out why.",
    lead: [
      "A blank page, a form that stopped sending, a site that became slow overnight, a warning that says the website is not secure. We repair websites and web applications, including ones we did not build.",
      "First we make it work again. Then we look for the cause and tell you in plain words what happened and how to prevent it.",
    ],
    fit: ["Your website is down or shows an error", "Something stopped working after an update", "Your previous developer cannot be reached"],
    includes: [
      ["Error repair", "Blank pages, server errors, broken layouts and failed logins."],
      ["Forms and email", "Enquiries that never arrive, or land in the spam folder."],
      ["Slow pages", "Finding what is heavy and fixing that, instead of guessing."],
      ["Security clean-up", "Removing unwanted code, changing access and closing the way in."],
      ["Failed updates", "Going back to a working version, then updating safely."],
      ["Access recovery", "Working out where your hosting, domain and code live, and getting them back under your control."],
    ],
    receive: ["A working website, or an honest answer about why it cannot be saved", "A short report of the cause", "A copy of the site taken before and after", "Advice on what to do so it does not return"],
    faqs: [
      ["What do you need to start?", "The address of the website, what you see, when it started and, if you have it, access to the hosting. Never send passwords through the form. We will arrange a safe way."],
      ["Do you repair websites built by someone else?", "Yes. Most repairs start that way. We take a backup first and change as little as possible."],
      ["What does a repair cost?", "We look at the problem first and give you a price in writing before we fix it."],
      ["Can you help my team with everyday website questions?", "Yes. A maintenance plan includes a contact for questions, small changes and regular checks."],
    ],
    related: ["website-maintenance", "hosting-deployment", "domain-management"],
  },
  "seo-optimization": {
    heading: "Be the page that answers the question.",
    lead: [
      "Search engines try to show the most useful page for what someone typed. So good search work has two halves: having a page that truly answers the question, and making sure the search engine can find and read it.",
      "We do both, in that order of honesty. Nobody can promise the first position, because nobody but the search engine decides it. We can show you exactly what we changed and what happened afterwards.",
    ],
    fit: ["Your website does not appear for what you sell", "Pages are live but missing from Google", "You lost visitors after a redesign"],
    includes: [
      ["Technical check", "Crawling, indexing, redirects, duplicate pages and broken links."],
      ["Search research", "The words your customers really use, grouped by what they want to do."],
      ["Page improvements", "Titles, headings, content and internal links, one clear purpose per page."],
      ["Speed", "Core Web Vitals measured on real pages and improved where it matters."],
      ["Structured data", "Labels that help search engines understand your company, services and articles."],
      ["Search Console and Analytics", "Set up in your account, with reports you can read without us."],
    ],
    receive: ["A list of problems in order of importance", "Improved pages, with a record of each change", "Search Console and Analytics access in your name", "A regular report on clicks, searches and enquiries"],
    faqs: [
      ["Can you put us first on Google?", "Nobody can promise that, and we would be careful with anyone who does. We can make your pages more useful, faster and easier to find, and report the results openly."],
      ["How long does SEO take?", "Technical fixes can show within weeks. Competitive searches usually take months of steady work, because trust and content build up slowly."],
      ["Do you buy links?", "No. Bought links can damage a website. We prefer content, partners and listings that deserve a link."],
      ["Do you work on local search?", "Yes. We help with your Google Business Profile, location details and pages for the areas you serve."],
    ],
    related: ["website-development", "website-maintenance", "landing-pages"],
  },
  "ai-automation": {
    heading: "Let software do the repeating.",
    lead: [
      "AI is good at reading, sorting, summarising and drafting. It is not good at being responsible. So we use it for the routine part of the work and keep a person in charge of decisions that matter.",
      "We start with one task that takes your team hours each week, measure it, automate it carefully and compare. If it does not help, we say so.",
    ],
    fit: ["Your team answers the same questions every day", "People retype information from documents and emails", "You want to try AI without risking customer trust"],
    includes: [
      ["Customer assistants", "Answers based on your own content, with a clear way to reach a person."],
      ["Document handling", "Reading invoices, forms and resumes, with uncertain results sent for review."],
      ["Workflow automation", "Steps that move by themselves between email, sheets, CRM and your own systems."],
      ["AI inside your product", "Search, summaries, voice and suggestions built into the software you already have."],
      ["Approval steps", "A person confirms before anything is sent, paid, published or deleted."],
      ["Records and limits", "Logs of what the system did, spending limits and rules about what data it may see."],
    ],
    receive: ["One working automation, tested on real examples", "A screen to review and correct its output", "A description of what data is used and where it goes", "A comparison of the work before and after"],
    faqs: [
      ["Will AI replace my team?", "That is not what we design for. It takes over repeated steps, and your team keeps the judgement and the customer."],
      ["What happens when the AI is wrong?", "It will sometimes be wrong, so we plan for it: confidence checks, human approval and an easy way to correct it."],
      ["Is our data used to train AI models?", "That depends on the provider and the contract. We choose settings that prevent it where they are available, and write down what is sent where."],
      ["Which AI models do you use?", "The one that suits the task, the budget and your data rules. We build so that it can be changed later."],
    ],
    related: ["custom-web-applications", "technical-support", "website-development"],
  },
};
