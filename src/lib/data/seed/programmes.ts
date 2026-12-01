import { stockSrc } from "@/lib/content/images";
import type { EsgInitiative, EvaluationPhase, ImpactStory, ProgrammeTarget } from "@/lib/types";

/** All figures are programme TARGETS, not results. The UI labels them that way. */
export const schoolGolfTargets: ProgrammeTarget[] = [
  { label: "Partner schools", value: "6", detail: "Target schools in year one" },
  { label: "Learners", value: "120", detail: "Target learners introduced to golf" },
  { label: "Girls", value: "≥50%", detail: "Target share of participants" },
];

export const schoolGolfPillars = [
  {
    title: "Coaching clinics",
    body: "Regular sessions at partner schools and host courses, run by qualified coaches.",
  },
  {
    title: "Mentoring",
    body: "League players and corporate volunteers mentor learners, with a focus on girls and young women.",
  },
  {
    title: "Equipment",
    body: "Starter sets, practice balls and training aids donated to each partner school.",
  },
  {
    title: "Pathways",
    body: "Links to junior competitions, club memberships and leadership opportunities through golf.",
  },
];

/** SAMPLE stories (fictional, for layout). Real stories are published only with consent. */
export const impactStories: ImpactStory[] = [
  {
    id: "is-1",
    title: "From watching on TV to a full swing",
    quote:
      "I had only ever seen golf on TV. After one term of clinics I can hit a full swing, and now I want to play in junior competitions.",
    attribution: "Grace, 14, Senior 2 learner",
    programme: "girls_development",
    imageUrl: stockSrc("wedgeAndBall"),
    isSample: true,
  },
  {
    id: "is-2",
    title: "Discipline on the range, focus in class",
    quote:
      "The learners arrive early every Saturday. The patience they build on the range is showing up in the classroom too.",
    attribution: "Coach Daniel, partner school clinic",
    programme: "school_golf",
    imageUrl: stockSrc("golferSwing"),
    isSample: true,
  },
  {
    id: "is-3",
    title: "Mentoring was the best part of our season",
    quote:
      "Our team mentors two learners. Seeing them walk the course with confidence was the most rewarding part of the league.",
    attribution: "Corporate volunteer mentor, Kitante Kingfishers",
    programme: "girls_development",
    imageUrl: stockSrc("handshake"),
    isSample: true,
  },
  {
    id: "is-4",
    title: "Bins that actually get used",
    quote:
      "Once the colour-coded bins and signs were in place, separating waste at the clubhouse became routine for staff and players.",
    attribution: "Course operations team, host course",
    programme: "esg",
    imageUrl: stockSrc("recyclingBins"),
    isSample: true,
  },
];

export const esgInitiatives: EsgInitiative[] = [
  {
    id: "esg-1",
    title: "Tree planting",
    description: "Tree planting at host courses and partner schools, tied to league rounds.",
    metricLabel: "Trees planted",
    target: "Target set at baseline",
    icon: "tree",
  },
  {
    id: "esg-2",
    title: "Waste separation bins",
    description: "Colour-coded separation bins at host courses, with signage and a collection partner.",
    metricLabel: "Host courses equipped",
    target: "All host courses",
    icon: "recycle",
  },
  {
    id: "esg-3",
    title: "Measurement & reporting",
    description: "Baseline, mid-term and end-line evaluations, reported openly to partners.",
    metricLabel: "Evaluation reports",
    target: "3 per programme cycle",
    icon: "chart",
  },
];

export const evaluationPhases: EvaluationPhase[] = [
  {
    phase: "Baseline",
    timing: "Before the first round",
    focus: ["Waste volumes at host courses", "Tree cover audit", "Learner participation & confidence survey"],
    status: "planned",
  },
  {
    phase: "Mid-term",
    timing: "Mid-season",
    focus: ["Bin usage & separation accuracy", "Tree survival rate", "Attendance & retention"],
    status: "planned",
  },
  {
    phase: "End-line",
    timing: "Season close",
    focus: ["Change against baseline", "Partner impact report", "Recommendations for next season"],
    status: "planned",
  },
];
