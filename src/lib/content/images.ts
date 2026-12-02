/**
 * TEMPORARY STOCK PHOTOGRAPHY (Unsplash)
 * ─────────────────────────────────────
 * Every stock image in the app is referenced from this file only.
 * Each ID below was checked to exist and to show what its alt text says.
 *
 * To remove all of them:
 *   • quick: set NEXT_PUBLIC_USE_STOCK_IMAGES=false → the app falls back to
 *     the built-in brand illustrations (FairwayArt / ToneCover)
 *   • permanent: replace `src` values with real GCL photos in /public/images
 *     (e.g. "/images/hero.jpg"). No component changes needed.
 *
 * Unsplash License: free to use, attribution appreciated (see README).
 */

export const stockImagesEnabled = process.env.NEXT_PUBLIC_USE_STOCK_IMAGES !== "false";

export type Photo = { src: string; alt: string };

const unsplash = (id: string, alt: string, w = 2000): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`,
  alt,
});

const catalogue = {
  golferSwingWide: unsplash("1535131749006-b7f58c99034b", "Golfer mid-swing on a tree-lined fairway"),
  golferSwing: unsplash("1611374243147-44a702c2d44c", "Golfer completing a drive under a blue sky"),
  linksCourse: unsplash("1592919505780-303950717480", "Golfer on a links course beside a deep bunker"),
  ballOnLip: unsplash("1587174486073-ae5e5cff23aa", "Golf ball resting on the lip of the cup at sunset"),
  ballByFlag: unsplash("1584837140804-599306fb37f9", "Golf ball beside the flagstick on a green"),
  wedgeAndBall: unsplash("1593111774240-d529f12cf4bb", "Wedge lined up behind a golf ball on the fairway"),
  clubsInBag: unsplash("1530028828-25e8270793c5", "Irons standing in a golf bag"),
  handshake: unsplash("1521791136064-7986c2920216", "Two business people shaking hands"),
  teamCelebration: unsplash("1600880292203-757bb62b4baf", "Colleagues celebrating with a high five at a desk"),
  workspace: unsplash("1556761175-4b46a572b786", "Open-plan corporate office"),
  seedling: unsplash("1542601906990-b4d3fb778b09", "Hands holding a young seedling in soil"),
  recyclingBins: unsplash("1532996122724-e3c354a0b15b", "Row of colour-coded waste separation bins"),
  // Local photo (Pexels licence; photographer Victor Martinez, pexels.com/photo/14188137)
  nextGenGirl: { src: "/images/next-gen-girl.jpg", alt: "Young girl golfer in a red top swinging a driver on a tree-lined course" },
  classroom: unsplash("1503676260728-1c00da094a0b", "Books, pencils and alphabet blocks on a school desk"),
} satisfies Record<string, Photo>;

/** Which photo each section uses. Swap freely. `null` = use the illustration. */
const assignments = {
  homeHero: catalogue.golferSwingWide,
  homeInline: catalogue.ballOnLip,
  homeSchoolGolf: catalogue.classroom,
  homeEsg: catalogue.seedling,
  ctaBand: catalogue.linksCourse,

  aboutHero: catalogue.handshake,
  leagueHero: catalogue.golferSwing,
  tournamentsHero: catalogue.linksCourse,
  standingsHero: catalogue.ballByFlag,
  sponsorsHero: catalogue.handshake,
  schoolGolfHero: catalogue.wedgeAndBall,
  schoolGolfStory: catalogue.classroom,
  howCoaching: catalogue.wedgeAndBall,
  howMentoring: catalogue.handshake,
  howEquipment: catalogue.clubsInBag,
  howPathways: catalogue.golferSwing,
  impactNextGen: catalogue.nextGenGirl,
  esgHero: catalogue.seedling,
  esgTrees: catalogue.seedling,
  esgBins: catalogue.recyclingBins,
  esgMeasure: catalogue.workspace,
  mediaHero: catalogue.ballOnLip,
  contactHero: catalogue.clubsInBag,

  adminHero: catalogue.golferSwingWide,
  footer: catalogue.linksCourse,
} satisfies Record<string, Photo | null>;

export type ImageSlot = keyof typeof assignments;

export function img(slot: ImageSlot): Photo | null {
  return stockImagesEnabled ? assignments[slot] : null;
}

/** Rotating covers for news & gallery cards (stable per item id). */
const coverPool = [
  catalogue.ballOnLip,
  catalogue.golferSwing,
  catalogue.wedgeAndBall,
  catalogue.clubsInBag,
  catalogue.ballByFlag,
  catalogue.linksCourse,
];

export function coverFor(key: string): Photo | null {
  if (!stockImagesEnabled) return null;
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return coverPool[h % coverPool.length];
}

/** Golf-only pool for event cards. Ordered so a season's rounds don't repeat. */
const eventPool = [
  catalogue.linksCourse,
  catalogue.golferSwingWide,
  catalogue.ballByFlag,
  catalogue.golferSwing,
  catalogue.wedgeAndBall,
  catalogue.ballOnLip,
  catalogue.clubsInBag,
];

/**
 * Image for a tournament/event card. A real `imageUrl` (from the CMS or
 * Neon Object Storage) always wins. Otherwise a stock golf photo is used
 * (removable via NEXT_PUBLIC_USE_STOCK_IMAGES=false).
 */
export function eventPhoto(t: { name: string; imageUrl: string | null; imageAlt?: string | null; season: string; round: number }): Photo | null {
  if (t.imageUrl) return { src: t.imageUrl, alt: t.imageAlt || t.name };
  if (!stockImagesEnabled) return null;
  const offset = (Number(t.season) % 2) * 3; // alternate seasons start at a different photo
  return eventPool[(t.round - 1 + offset) % eventPool.length];
}

/**
 * Stock portrait (Unsplash) for sample players. Returns null when stock images
 * are switched off, so avatars fall back to initials.
 */
export function stockPortrait(id: string): string | null {
  return stockImagesEnabled ? `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces&w=240&h=240&q=75` : null;
}

/** Raw catalogue URL by key (null when stock images are off). */
export function stockSrc(key: keyof typeof catalogue): string | null {
  return stockImagesEnabled ? catalogue[key].src : null;
}
