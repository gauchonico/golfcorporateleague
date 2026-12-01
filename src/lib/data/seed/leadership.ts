import type { Leader } from "@/lib/types";

/**
 * Leadership profiles. Titles and bios are intentionally left null until
 * confirmed by GCL — the UI renders a neutral "Leadership Team" label.
 * Entries with status "pending" are hidden unless NEXT_PUBLIC_SHOW_PENDING_ROLES=true.
 */
export const leaders: Leader[] = [
  { id: "ldr-1", name: "Michael Kaweesa Sekadde", role: null, status: "confirmed", bio: null, photoUrl: null, order: 1 },
  { id: "ldr-2", name: "Barole Ceaser Scott", role: null, status: "confirmed", bio: null, photoUrl: null, order: 2 },
  { id: "ldr-3", name: "Collins Nuwagira", role: null, status: "confirmed", bio: null, photoUrl: null, order: 3 },
  { id: "ldr-4", name: "Primrose Kubusingye", role: null, status: "confirmed", bio: null, photoUrl: null, order: 4 },
  { id: "ldr-5", name: "Allan Darren Kyeyune", role: null, status: "confirmed", bio: null, photoUrl: null, order: 5 },
  { id: "ldr-6", name: "Peace Kabasweka", role: null, status: "confirmed", bio: null, photoUrl: null, order: 6 },
  // Pending appointments — hidden by default
  { id: "ldr-p1", name: "To be appointed", role: "Tournament Director", status: "pending", bio: null, photoUrl: null, order: 90 },
  { id: "ldr-p2", name: "To be appointed", role: "Programmes Lead — School Golf & Girls' Development", status: "pending", bio: null, photoUrl: null, order: 91 },
];
