import { lowestPrice, premiumPrice } from "@/lib/contact";
import { pricing } from "@/config/site";
import type { Service } from "./services";

const [standard, premium] = pricing.types;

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
      "Then we build it properly. Our websites are written in Next.js and React, load quickly on ordinary phones, and give search engines clean pages to read. With the Premium type you change text and photos yourself.",
    ],
    fit: ["You have no website yet", "People ask for your website and you send an Instagram link", "Your site looks fine but nobody contacts you from it"],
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
      ["How much does a website cost?", `Our websites start from ${lowestPrice} for up to ${standard.pages} pages. Up to ${premium.pages} pages with an admin panel and online payments is ${premiumPrice}. Shops, booking and billing get a fixed price after a short call.`],
      ["What do you need from me?", "The name of your business, your phone number and address, a few lines about what you do, and photos. Phone photos are fine to start. We help you put the words in order."],
      ["Will my website work on phones?", "Yes. We design and test the phone version alongside the desktop version, not after it."],
      ["Can I update the website myself?", "Yes, with the admin panel in the Premium type. You log in, change the text or the photo and save. With Standard, you send us the change and we tell you first if it has a cost."],
    ],
    related: ["website-redesign", "ecommerce-websites", "seo-optimization"],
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
      ["What does a portfolio website cost?", `Ours start from ${lowestPrice} for up to ${standard.pages} pages. If you want to add projects yourself, choose Premium at ${premiumPrice}, because it has the admin panel.`],
      ["How many projects should I show?", "Fewer than you think. Five strong ones usually say more than twenty mixed ones. We help you choose."],
      ["Can I add projects myself?", "Yes, with the admin panel in the Premium type. Each project follows the same layout, so adding one means filling in the text and choosing images."],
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
      ["What does a landing page cost?", "It gets a fixed price after a short call. One page with a form is little work. Two languages, a payment or a connection to your advert account make it more."],
      ["How is a landing page different from a website?", "A website helps many visitors do many things. A landing page helps one kind of visitor do one thing."],
      ["Can you connect it to my adverts and email tools?", "Yes. We connect the form to the tools you use and pass along the campaign each enquiry came from."],
      ["Do you guarantee a conversion rate?", "No. It depends on the offer, the audience and the traffic. We build it carefully, measure it honestly and improve it."],
      ["Can I reuse the page for other campaigns?", "Yes. We can build it as a template so the next campaign needs only new words and images."],
    ],
    related: ["website-development", "seo-optimization", "portfolio-websites"],
  },
  "ecommerce-websites": {
    heading: "The shop is half the work. The orders are the other half.",
    lead: [
      "Buying should take less than a minute on a phone: choose, pay by UPI or card, done. Every extra step loses people who were ready to buy.",
      "Then comes your side. Each order must reach the right person, the stock must go down and the customer must hear from you. We plan both sides before we draw the first page, so the shop still works on your busiest day.",
    ],
    fit: ["You take orders on WhatsApp and lose track of them", "You sell on marketplaces and want your own customers", "You have a shop in town and people ask if you deliver"],
    includes: [
      ["Products", "Photos, sizes, colours and prices, in groups people understand."],
      ["Payments", "UPI, cards and net banking through a payment provider, and cash on delivery if you want it."],
      ["Stock", "The number goes down with every order. Sold out means sold out."],
      ["Delivery", "Charges by weight, area or order value, and a message when the parcel leaves."],
      ["Orders in one place", "New, packed, sent and returned, with a bill for each one."],
      ["Your own control", "Add products, change prices and start an offer from the admin panel."],
    ],
    receive: ["A working shop on your own domain", "A test order made and refunded before launch", "The payment account in your business name", "A short guide for adding products and handling orders"],
    faqs: [
      ["How much does an online shop cost?", "It depends on the number of products, how you deliver and what it must connect to. We ask about these in a short call and write one fixed price before any work starts."],
      ["Which documents do I need for online payments?", "Payment providers check the business before they switch payments on. They usually ask for PAN, a bank account and proof of the business, and they decide the final list. We guide you through it."],
      ["Does the payment provider charge for each order?", "Yes. The provider keeps a part of each payment and pays the rest to your bank account. That charge goes to the provider, not to us. The rates are on the provider's website."],
      ["Can I sell only on WhatsApp first?", "Yes, and it is a good way to start. A catalogue page with WhatsApp buttons can be part of a Standard website. Move to a full shop when orders become hard to follow."],
      ["Can you move my products from a marketplace or a spreadsheet?", "Yes, when you can export them. We clean the list, check photos and prices with you and import it, so nobody types it all again."],
    ],
    related: ["custom-web-applications", "seo-optimization", "website-maintenance"],
  },
  "website-redesign": {
    heading: "Change the look. Keep what works.",
    lead: [
      "A redesign goes wrong when somebody throws away the pages that were bringing customers. So we begin with a list: which pages get visitors, which words they search and which forms they use.",
      "Then we design around that. The old website stays online until the new one is ready, and every old address leads to its new place.",
      "The cost depends on three things: how many pages stay, how much of the text has to be written again and whether the website has special parts such as a shop or a login. We look at your site first, then write one fixed price.",
    ],
    fit: ["Your website looks older than your business", "It is hard to read on a phone", "Nobody can change it since the developer left"],
    includes: [
      ["A look at what you have", "Pages, visitors, search words and broken parts, in a short list."],
      ["Keep, join or remove", "We decide page by page, together with you."],
      ["New design", "Made for phones first, with your own photos and words."],
      ["Old links moved", "Each old address is sent to the right new page, permanently."],
      ["Faster pages", "Lighter pictures and less code, measured before and after."],
      ["A safe switch", "We change over at a quiet hour and keep a copy of the old site."],
    ],
    receive: ["A list of what stays, changes and goes", "The new website, checked on phones and computers", "A table of old and new addresses", "A copy of your old website"],
    faqs: [
      ["What does a website redesign cost in India?", `Compare it with a new website: ours start from ${lowestPrice} for up to ${standard.pages} pages and ${premiumPrice} for up to ${premium.pages}. A redesign can be less work when the text and photos are good, or more when there are many old pages to move. We look at your site and give you a fixed price after a short call.`],
      ["Will I lose my place on Google?", "Nobody can promise that positions stay the same. The risk is much lower when good pages are kept, old addresses are redirected and titles are moved with care. That is part of our work."],
      ["Will my website be offline while you work?", "No. We build the new one at a separate, private address. Yours stays online until you approve the new one."],
      ["Can you redesign a website that somebody else made?", "Yes. We need access to the hosting and the domain. If you do not have it, we help you get it back first."],
      ["Do I need new photos and text?", "Not always. We use what is good and tell you what is missing. New photos of your place and your team usually make the biggest difference."],
    ],
    related: ["seo-optimization", "website-development", "hosting-deployment"],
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
      ["Can you make billing, stock or booking software?", "Yes. These are the most common requests: bills with GST, stock that goes down with each sale, or bookings that cannot overlap. We fit them to how your shop or office already works."],
      ["Can we start small?", "We prefer it. The first version solves one real problem, and the people using it help decide what comes next."],
      ["What does custom software cost?", "It gets a fixed price after a short call. We price one useful first version, in writing, and each later part separately. So you never sign for something nobody can describe yet."],
      ["Can you move our existing data?", "Yes. We check it, clean up what is inconsistent, test the import and keep the original untouched."],
      ["Who can maintain it later?", "Any capable engineer. We use common tools, keep the structure clear and hand over the documentation."],
    ],
    related: ["ai-automation", "hosting-deployment", "technical-support"],
  },
  "domain-management": {
    heading: "Your address, in your name.",
    lead: [
      "Your domain is the one part of your online presence you cannot easily replace. Yet many businesses discover that a former supplier owns it, or that nobody remembers the login.",
      "We put it in order, and we add email at your own name, such as info@yourshop.in. It looks like a real business, and it stays yours when staff change.",
      "At the end you have the right owner, the right records, renewal switched on and a written note of how everything is connected.",
    ],
    fit: ["You still send quotes from a personal Gmail address", "You are not sure who controls your domain", "Email stopped working after a website change"],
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
      ["Are domain fees included?", "In our Standard, Premium and Custom websites, yes, for the first year. After that the domain renews every year. If you only need the domain set up, you pay the provider directly and we tell you the cost before you buy."],
      ["How many business email addresses do I get?", `Up to ${standard.emails} with a Standard website and up to ${premium.emails} with Premium, for example info@ and orders@ your own name.`],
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
      ["Is hosting included in your price?", "In our Standard, Premium and Custom websites, hosting and the domain are included for the first year. If you only ask us to set up or move hosting, the provider charges your own account and you see every bill."],
      ["Why is hosting cheap in the first year and expensive later?", "Many providers show a low first price and renew at a higher one. Look for the renewal price before you buy, and compare the total for three years. The same is true for domain names."],
      ["What should a small business website pay for?", "A domain name, hosting, and email if the provider charges for it. A secure https certificate is often free. Be careful with extra items that are ticked for you at checkout."],
      ["Can you move my website without downtime?", "We plan for none: copy, test on the new server, then switch. If a short pause is unavoidable we tell you first and choose a quiet hour."],
      ["What happens if a release goes wrong?", "We go back to the previous version, then find the cause. That is why the rollback is prepared before the release."],
    ],
    related: ["domain-management", "website-maintenance", "custom-web-applications"],
  },
  "website-maintenance": {
    heading: "Someone is looking after it.",
    lead: [
      "Websites age quietly. Plugins go out of date, forms stop sending, certificates expire, and usually a customer notices first. Maintenance means somebody checks before that happens.",
      "We agree what is covered, how to reach us and what counts as urgent. No vague promises, just a list.",
    ],
    fit: ["The person who built your site has moved on", "Nobody has updated it in the last year", "You want small changes done without a new project each time"],
    includes: [
      ["Updates", "Frameworks and plugins kept current, and tested before they go live."],
      ["Security fixes", "Known problems reviewed and patched in order of risk."],
      ["Backups", "Regular copies, and a restore test so you know they work."],
      ["Monitoring", "Checks that the site is up, the forms send and the certificate is valid."],
      ["Content changes", "New text, images and pages added for you."],
      ["Monthly note", "What was done, what was found and what we suggest next."],
    ],
    receive: ["A written list of what is covered", "One place to send requests", "A record of every change", "Early warning about things that will need work"],
    faqs: [
      ["Can you maintain a website you did not build?", "Yes. We begin with a review, tell you what condition it is in, and then agree what we will look after."],
      ["What is not covered?", "New features and redesigns are separate projects with their own price. Hosting, domain and licence fees are paid to the provider."],
      ["What does website maintenance cost?", "It depends on the size of the website, how often it changes and how fast you need an answer. We look at it and give you one fixed price after a short call."],
      ["My website was built by you. Do I need this in the first year?", `Support for fixes is included for ${pricing.support}. Website care is for more than fixes: new text and photos, regular updates, checks and a monthly note.`],
      ["How fast do you respond?", "We agree it in writing, because a small business site and a busy shop need different answers."],
      ["Can I stop?", "Yes, under the notice period in your agreement. You keep the code, the accounts and the records."],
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
      ["What does a repair cost?", "We look at the problem first and give you a fixed price in writing before we fix it. If you have a website from us, fixes are included for 1 year."],
      ["Can you help my team with everyday website questions?", "Yes. Website care includes a contact for questions, small changes and regular checks."],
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
      ["What does SEO cost?", "A fixed price after a short call, because a 5-page website and a shop with 500 products are different work. You get a list of the jobs first, so you can see what you pay for."],
      ["How long does SEO take?", "Technical fixes can show within weeks. Competitive searches usually take months of steady work, because trust and content build up slowly."],
      ["Do you buy links?", "No. Bought links can damage a website. We prefer content, partners and listings that deserve a link."],
      ["Do you help businesses in Hyderabad show up on Google Maps?", "Yes. We complete your Google Business Profile, check that your name, address and phone match everywhere and link it to the right page of your website. Google decides the order of results."],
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
      ["What can a website chatbot really do?", "Answer the questions your customers repeat: timings, prices, delivery, documents. It answers from your own content, says so when it does not know, and passes the visitor to WhatsApp or a person."],
      ["Will AI replace my team?", "That is not what we design for. It takes over repeated steps, and your team keeps the judgement and the customer."],
      ["What happens when the AI is wrong?", "It will sometimes be wrong, so we plan for it: confidence checks, human approval and an easy way to correct it."],
      ["Is our data used to train AI models?", "That depends on the provider and the contract. We choose settings that prevent it where they are available, and write down what is sent where."],
      ["Which AI models do you use?", "The one that suits the task, the budget and your data rules. We build so that it can be changed later."],
    ],
    related: ["custom-web-applications", "technical-support", "website-development"],
  },
};
