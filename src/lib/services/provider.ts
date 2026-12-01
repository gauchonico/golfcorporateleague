import { laravelRepository } from "./laravel-repository";
import { mockRepository } from "./mock-repository";
import { neonRepository } from "./neon-repository";
import type { GclRepository } from "./repository";

/** Picks the data provider from DATA_PROVIDER (mock | neon | laravel). */
export function getRepository(): GclRepository {
  switch (process.env.DATA_PROVIDER) {
    case "neon":
      return neonRepository;
    case "laravel":
      return laravelRepository;
    default:
      return mockRepository;
  }
}
