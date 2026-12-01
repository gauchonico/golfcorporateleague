"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function SeasonFilter({ seasons, current }: { seasons: string[]; current: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  return (
    <label className="flex items-center gap-3 text-sm">
      <span className="font-medium text-stone">Season</span>
      <select
        className="field !w-auto !rounded-full !py-2 pr-9 font-semibold text-forest"
        value={current}
        onChange={(e) => {
          const next = new URLSearchParams(params.toString());
          next.set("season", e.target.value);
          router.push(`${pathname}?${next.toString()}`, { scroll: false });
        }}
      >
        {seasons.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </label>
  );
}
