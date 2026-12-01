import type { FormSubmission } from "@/lib/types";

/** Demo inbox so the admin Submissions view renders without a database. */
export const seedSubmissions: FormSubmission[] = [
  {
    id: "sub-demo-1",
    type: "team_interest",
    name: "Demo Contact",
    email: "demo.team@example.com",
    phone: "+256 700 000000",
    organisation: "Example Holdings Ltd",
    message: "We would like to enter a team for the coming season.",
    payload: { teamSize: 6, handicapRange: "10-24" },
    routedTo: "league",
    status: "new",
    createdAt: "2026-11-29T09:14:00Z",
  },
  {
    id: "sub-demo-2",
    type: "prospectus_request",
    name: "Demo Partner",
    email: "demo.partner@example.com",
    phone: null,
    organisation: "Example Bank",
    message: "Please send the partnership prospectus.",
    payload: { tierInterest: "gold" },
    routedTo: "partnerships",
    status: "contacted",
    createdAt: "2026-11-27T14:02:00Z",
  },
  {
    id: "sub-demo-3",
    type: "general_contact",
    name: "Demo Visitor",
    email: "visitor@example.com",
    phone: null,
    organisation: null,
    message: "Is there a spectator programme?",
    payload: {},
    routedTo: "general",
    status: "new",
    createdAt: "2026-11-30T06:45:00Z",
  },
];
