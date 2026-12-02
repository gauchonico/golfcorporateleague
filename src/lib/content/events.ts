/** Choices offered in the admin event form (must match the DB check constraints). */
export const EVENT_FORMATS = ["Stableford", "Four-Ball Better Ball", "Texas Scramble"] as const;

export const EVENT_STATUSES = [
  { value: "upcoming", label: "Upcoming" },
  { value: "registration_open", label: "Registration open" },
  { value: "completed", label: "Completed" },
  { value: "postponed", label: "Postponed" },
] as const;

export const eventStatusLabel = (s: string) => EVENT_STATUSES.find((x) => x.value === s)?.label ?? s;
