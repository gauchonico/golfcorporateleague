import { z } from "zod";
import type { FormType } from "@/lib/types";

/**
 * Shared validation, used by the client forms (instant feedback) and the
 * /api/forms route (authoritative). Keep them in sync by importing from here only.
 */

const phone = z
  .string()
  .trim()
  .max(30)
  .regex(/^[+()\d\s-]*$/, "Use digits, spaces, +, - or brackets only")
  .optional()
  .or(z.literal(""));

const base = {
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(200),
  phone,
  consent: z.literal(true, { message: "Please agree to the privacy notice so we can contact you" }),
  // Spam protection: honeypot must stay empty; startedAt = ms timestamp form was rendered
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.coerce.number().int().positive(),
};

export const teamInterestSchema = z.object({
  ...base,
  formType: z.literal("team_interest"),
  organisation: z.string().trim().min(2, "Company name is required").max(160),
  jobTitle: z.string().trim().max(120).optional().or(z.literal("")),
  squadSize: z.coerce.number().int().min(4, "A squad needs at least 4 players").max(6, "Squads are capped at 6 players"),
  handicapRange: z.enum(["0-9", "10-18", "19-28", "29-36", "mixed", "unsure"]),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const sponsorEnquirySchema = z.object({
  ...base,
  formType: z.enum(["sponsor_enquiry", "prospectus_request"]),
  organisation: z.string().trim().min(2, "Organisation name is required").max(160),
  jobTitle: z.string().trim().max(120).optional().or(z.literal("")),
  tierInterest: z.enum(["title", "gold", "silver", "programme", "undecided"]),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const generalContactSchema = z.object({
  ...base,
  formType: z.literal("general_contact"),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  subject: z.enum(["general", "media", "school_golf", "esg", "other"]),
  message: z.string().trim().min(10, "Please add a short message (10+ characters)").max(4000),
});

/** Pre-launch "Register Your Interest" form (brief §2F). Not a team/tournament registration. */
export const interestOptions = [
  { value: "participation", label: "Participation" },
  { value: "sponsorship", label: "Sponsorship" },
  { value: "partnership", label: "Partnership" },
  { value: "general", label: "General Enquiry" },
] as const;

export const expressionOfInterestSchema = z.object({
  ...base,
  formType: z.literal("expression_of_interest"),
  phone: z
    .string({ message: "Please enter a telephone number" })
    .trim()
    .min(7, "Please enter a telephone number")
    .max(30)
    .regex(/^[+()\d\s-]+$/, "Use digits, spaces, +, - or brackets only"),
  organisation: z.string().trim().min(2, "Please enter your organisation").max(160),
  designation: z.string().trim().min(2, "Please enter your designation / job title").max(120),
  interest: z.enum(["participation", "sponsorship", "partnership", "general"], { message: "Please choose the nature of your interest" }),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

/** Footer newsletter: email only. Consent is given by submitting (notice shown beside the field). */
export const newsletterSchema = z.object({
  formType: z.literal("newsletter"),
  email: base.email,
  website: base.website,
  startedAt: base.startedAt,
});

export const anyFormSchema = z.discriminatedUnion("formType", [
  expressionOfInterestSchema,
  teamInterestSchema,
  sponsorEnquirySchema,
  generalContactSchema,
  newsletterSchema,
]);

export type AnyFormInput = z.infer<typeof anyFormSchema>;

export const schemaFor: Record<FormType, z.ZodTypeAny> = {
  expression_of_interest: expressionOfInterestSchema,
  team_interest: teamInterestSchema,
  sponsor_enquiry: sponsorEnquirySchema,
  prospectus_request: sponsorEnquirySchema,
  general_contact: generalContactSchema,
  newsletter: newsletterSchema,
};

/** Which inbox each form routes to (keys of contactRouting). */
export const routeFor: Record<FormType, "league" | "partnerships" | "general"> = {
  expression_of_interest: "general", // all pre-launch enquiries → info@golfcorporateleague.com
  team_interest: "league",
  sponsor_enquiry: "partnerships",
  prospectus_request: "partnerships",
  general_contact: "general",
  newsletter: "general",
};

export const formLabels: Record<FormType, string> = {
  expression_of_interest: "Expression of interest",
  team_interest: "Corporate team interest",
  sponsor_enquiry: "Sponsor enquiry",
  prospectus_request: "Prospectus request",
  general_contact: "General contact",
  newsletter: "Newsletter sign-up",
};

/** Minimum time a human plausibly needs to fill the form */
export const MIN_FILL_MS = 3000;
