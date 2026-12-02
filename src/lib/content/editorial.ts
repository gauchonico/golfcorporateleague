/**
 * Static editorial copy. Kept out of the database on purpose: it changes rarely
 * and goes through normal code review. Move to the CMS later if needed.
 * All copy is a placeholder draft for GCL to review.
 */

export const vision =
  "To build a sustainable and inclusive golf league for Uganda, where institutional relationships, sporting excellence and community impact grow together.";

export const mission =
  "To bring businesses, government institutions, NGOs and civil society together through golf, while growing the game among young people, especially girls, and promoting environmental sustainability at participating golf courses.";

export const strategicPillars = [
  {
    key: "sport",
    title: "Sport",
    body: "A competitive, fair and well-run league season with clear rules, handicap-based formats and transparent standings.",
  },
  {
    key: "business",
    title: "Business",
    body: "A trusted networking platform where corporate teams, partners and clients build relationships on the fairway.",
  },
  {
    key: "impact",
    title: "Impact",
    body: "Measurable investment in school golf, girls' development and environmental care at every host course.",
  },
  {
    key: "governance",
    title: "Governance",
    body: "Accountable leadership, clear partner reporting and baseline, mid-term and end-line evaluation of every programme.",
  },
];

/** PLANNED ambition. The UI labels this "planned" everywhere it appears. */
export const roadmap = [
  {
    year: "Year 1",
    title: "Launch & foundations",
    items: [
      "Inaugural season with up to 16 corporate teams",
      "School Golf & Girls' Development pilot (target: 6 schools, 120 learners)",
      "Waste separation bins at host courses and the baseline evaluation",
    ],
  },
  {
    year: "Year 2",
    title: "Grow & deepen",
    items: [
      "More host courses and a stronger partner network",
      "Learner mentoring and junior competition pathways",
      "Mid-term impact report shared with partners",
    ],
  },
  {
    year: "Year 3",
    title: "Scale & sustain",
    items: [
      "Explore a regional corporate golf invitational",
      "Long-term funding model for the impact programmes",
      "End-line evaluation and next 3-year strategy",
    ],
  },
];

export const leagueAtAGlance = [
  { value: "16", label: "Corporate teams" },
  { value: "6", label: "Max squad size" },
  { value: "4", label: "Players per event" },
  { value: "3", label: "Competition formats" },
];

export const formats = [
  {
    name: "Stableford",
    summary: "Points per hole relative to net par. Every hole counts and a bad hole costs little.",
    scoring: [
      "Net double bogey or worse: 0 points",
      "Net bogey: 1 point",
      "Net par: 2 points",
      "Net birdie: 3 points",
      "Net eagle: 4 points",
    ],
    teamRule: "All four players' points count toward the team total for the round.",
  },
  {
    name: "Four-Ball Better Ball",
    summary: "Two pairs per team. Each player plays their own ball and the better net score on each hole counts for the pair.",
    scoring: ["Played with Stableford points", "Better score per hole counts", "Combined pair totals make the team score"],
    teamRule: "The team score is the sum of both pairs' better-ball totals.",
  },
  {
    name: "Texas Scramble",
    summary: "All four players tee off, the team picks the best shot, and everyone plays from there until the ball is holed.",
    scoring: ["One team score per hole", "Minimum drive rule applies (set per event)", "Team handicap allowance applied"],
    teamRule: "Lowest net team score wins the round.",
  },
];

/** One-line format descriptions for compact UI (hero rows, cards). */
export const formatShort: Record<string, string> = {
  Stableford: "Points per hole against net par. All four scores count.",
  "Four-Ball Better Ball": "Two pairs per team. The better net score on each hole counts.",
  "Texas Scramble": "Everyone tees off, the team plays the best shot each time.",
};

export const leagueRules = [
  "Each corporate team registers a squad of up to 6 players for the season.",
  "Teams field 4 players at each league event.",
  "Players must hold a valid, verifiable handicap. Handicap allowances follow the published event conditions.",
  "League points are awarded on finishing position at each round and build up into the season standings.",
  "Squad changes during the season must be approved by the league office before the event.",
  "Golf etiquette, pace of play and the course's local rules apply at every event.",
];

export const leagueFaqs = [
  {
    q: "Who can enter a team?",
    a: "Registered companies and organisations operating in Uganda. Each entry is a corporate team of up to six players.",
  },
  {
    q: "Do all players need to be employees?",
    a: "Squad eligibility rules will be in the entry pack. Contact the league office for details.",
  },
  {
    q: "What handicap do I need?",
    a: "Any valid handicap. The formats are handicap-adjusted so mixed-ability teams can compete.",
  },
  {
    q: "How are standings calculated?",
    a: "Teams earn league points for their finishing position at each round. Standings are updated by the league office after each event, and the Standings page shows the date of the last update.",
  },
  {
    q: "Is there live scoring?",
    a: "Not in the first season. Results are published as clean round summaries after each event.",
  },
  {
    q: "How does the league support community impact?",
    a: "Part of the league's activity supports School Golf & Girls' Development and ESG work at host courses. See those pages for targets and progress.",
  },
];

/* ════════════════════════════════════════════════════════════════
   PRE-LAUNCH COPY (Website Update Brief, 1 Dec 2026)
   Strategic commitments only. No formats, venues, numbers, packages
   or implementation detail until management approves them.
   ════════════════════════════════════════════════════════════════ */

export const prelaunch = {
  introTitle: "Introducing Golf Corporate League Uganda",
  intro:
    "Bringing together businesses, government institutions, NGOs and civil society organisations through golf, professional networking, strategic partnerships and sustainable impact.",
  beyond:
    "Beyond the fairways, we are committed to growing golf in schools, empowering young people, increasing girls' participation in the sport and promoting environmental sustainability.",
  newChapter: "A new chapter in Uganda's golfing landscape is about to begin.",
  launchLine: "Join us for the official launch on 8 December 2026, planned for Entebbe Club.",
};

export const conceptParagraphs = [
  "Golf Corporate League Uganda is a new platform that brings organisations together through the game of golf. It uses the course as a meeting place where institutions build relationships, exchange ideas and collaborate.",
  "The League welcomes the private sector, government institutions, non-governmental organisations and civil society. Golf brings them together around shared values of integrity, respect and fair play.",
  "Our long-term ambition is to develop a sustainable and inclusive golf league that grows the game in Uganda, strengthens institutional networks and creates lasting social impact.",
];

export const participationSectors = [
  { key: "private", title: "Private sector companies", body: "Businesses of every size building client, partner and team relationships on the course." },
  { key: "government", title: "Government institutions", body: "Public bodies connecting with partners across sectors in a relaxed, professional setting." },
  { key: "ngo", title: "NGOs", body: "Development organisations meeting the institutions they work alongside." },
  { key: "civil", title: "Civil society organisations", body: "Community and professional bodies joining a growing national network." },
] as const;

export const objectives = [
  "Promote golf as a platform for institutional networking.",
  "Foster business relationships and cross-sector collaboration.",
  "Grow golf in schools and increase the participation of girls and young people.",
  "Champion environmental sustainability at participating golf courses.",
  "Build a sustainable and inclusive golf league for Uganda.",
];

export const impactCommitments = [
  {
    key: "schools",
    title: "Golf in schools",
    body: "Promoting and developing golf in schools, so more young Ugandans can discover the game.",
    image: "homeSchoolGolf",
  },
  {
    key: "girls",
    title: "Girls and young people",
    body: "Increasing the participation of girls and young people in golf, on and off the course.",
    image: "howCoaching",
  },
  {
    key: "next-gen",
    title: "The next generation of golfers",
    body: "Supporting the development of Uganda's next generation of golfers and future leaders.",
    image: "impactNextGen",
  },
  {
    key: "environment",
    title: "Environmental sustainability",
    body: "Tree planting and responsible waste management at participating golf courses.",
    image: "esgTrees",
  },
] as const;

export const partnerReasons = [
  { title: "Connect across sectors", body: "Engage leaders from business, government, NGOs and civil society through a shared passion for golf." },
  { title: "Grow the game", body: "Help develop golf in schools and open the sport to more girls and young people." },
  { title: "Champion sustainability", body: "Be associated with tree planting and responsible waste management at participating courses." },
  { title: "Be there from the start", body: "Join a new chapter in Uganda's golfing landscape from its official launch." },
];
