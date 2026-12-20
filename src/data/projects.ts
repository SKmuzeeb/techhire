export type ProjectTag = "AI product" | "Recruitment" | "For candidates";

export type Project = {
  name: string;
  slug: "hiretarget" | "hita" | "hirenzo";
  category: string;
  description: string;
  /** One sentence for the home page. */
  short: string;
  problem: string;
  solution: string;
  stack: string[];
  tags: ProjectTag[];
  features: Array<[title: string, copy: string]>;
  status: "Live demonstration" | "Demonstration project";
  accent: string;
  /** Public address of the running product. Leave empty to hide the link. */
  liveUrl: string;
  /** Screenshot of the product's own public page. */
  image: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    name: "HireTarget",
    slug: "hiretarget",
    category: "Recruitment platform",
    description: "The home of two connected hiring products: one that runs first-round interviews for companies, and one that helps candidates prepare for them.",
    short: "Interviews for companies, practice for candidates.",
    problem: "Companies and candidates meet the same interview from opposite sides, usually through tools that were never designed together.",
    solution: "One platform and one public site that explains both products, with a guided assistant and direct routes into each application.",
    stack: ["Node.js", "JavaScript", "HTML and CSS", "Zoho Catalyst"],
    tags: ["Recruitment"],
    features: [
      ["Two products, one home", "Companies and candidates each find their own product from the same front page."],
      ["A guided assistant", "Visitors can ask what the platform does instead of searching through pages."],
      ["Direct ways in", "Clear routes lead straight into each application."],
    ],
    status: "Live demonstration",
    accent: "#0a0a0a",
    liveUrl: "https://www.hiretarget.in",
    image: { src: "/images/work/hiretarget.webp", alt: "HireTarget home page showing an interview report on a laptop beside the HITA assistant" },
  },
  {
    name: "Hita",
    slug: "hita",
    category: "AI product for candidates",
    description: "An AI career coach. Candidates check a resume, practise interviews out loud, take coding rounds and track where they stand.",
    short: "An AI coach for interview practice.",
    problem: "Interview practice is hard to do alone, and most feedback arrives after the interview that mattered.",
    solution: "Voice practice, resume checks and coaching in one guided workspace, with feedback the candidate can read and act on.",
    stack: ["React", "TypeScript", "Node.js", "AI APIs"],
    tags: ["AI product", "For candidates"],
    features: [
      ["Spoken practice", "Candidates answer interview questions out loud, the way they will on the day."],
      ["Resume checks", "A resume is read and returned with points the candidate can act on."],
      ["Coding rounds", "Candidates can take coding rounds as part of the same preparation."],
      ["Progress", "Candidates can track where they stand as they practise."],
    ],
    status: "Live demonstration",
    accent: "#707070",
    liveUrl: "https://hita.hiretarget.in",
    image: { src: "/images/work/hita.webp", alt: "Hita home page showing a voice interview and a resume score on two phones" },
  },
  {
    name: "Hirenzo",
    slug: "hirenzo",
    category: "AI recruitment platform",
    description: "An AI interviewer for companies. It runs the first round by voice, scores each answer with the sentence it relied on, and leaves the decision to a person.",
    short: "An AI interviewer for the first round.",
    problem: "First-round interviews take senior time, and notes from different interviewers are difficult to compare.",
    solution: "Structured voice interviews, scores tied to quoted evidence, and a searchable review inbox where a person makes every decision.",
    stack: ["React", "TypeScript", "Node.js", "Fastify", "MongoDB"],
    tags: ["AI product", "Recruitment"],
    features: [
      ["A first round by voice", "The first interview is held by voice and follows a clear structure."],
      ["Scores with evidence", "Each score is shown with the sentence it relied on."],
      ["A review inbox", "Interviews are collected in one searchable place."],
      ["A person decides", "The system prepares the information. A person makes every decision."],
    ],
    status: "Live demonstration",
    accent: "#5d5d5d",
    liveUrl: "https://hirenzo.hiretarget.in",
    image: { src: "/images/work/hirenzo.webp", alt: "Hirenzo home page showing a live voice interview on a laptop" },
  },
];
