"use client";

import { Download, Plus, Trash2, Upload } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { saveStandingsAction } from "@/app/admin/actions";
import type { TeamStanding } from "@/lib/types";
import { cn, parseCsv, toCsv } from "@/lib/utils";

type Row = Omit<TeamStanding, "id" | "season">;

const CSV_COLUMNS = ["position", "team_name", "company", "played", "points", "best_finish", "movement"];

const blank = (position: number): Row => ({
  position, teamName: "", company: null, played: 0, points: 0, bestFinish: null, movement: 0,
});

function fromCsv(text: string): { rows: Row[]; errors: string[] } {
  const parsed = parseCsv(text);
  const errors: string[] = [];
  const rows = parsed.map((r, i) => {
    const num = (k: string, fallback: number | null = 0) => {
      const v = r[k];
      if (v === undefined || v === "") return fallback;
      const n = Number(v);
      if (Number.isNaN(n)) errors.push(`Row ${i + 2}: "${k}" is not a number`);
      return n;
    };
    const teamName = r.team_name ?? r.team ?? "";
    if (!teamName) errors.push(`Row ${i + 2}: missing team_name`);
    return {
      position: num("position", i + 1) as number,
      teamName,
      company: r.company || null,
      played: num("played") as number,
      points: num("points") as number,
      bestFinish: num("best_finish", null),
      movement: num("movement") as number,
    };
  });
  if (!parsed.length) errors.push("No rows found. Check that the first line is a header row.");
  return { rows, errors };
}

export function StandingsEditor({ season, seasons, initial }: { season: string; seasons: string[]; initial: Row[] }) {
  const [targetSeason, setTargetSeason] = useState(season);
  const [rows, setRows] = useState<Row[]>(initial.length ? initial : [blank(1)]);
  const [source, setSource] = useState<"admin" | "csv">("admin");
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const update = (i: number, patch: Partial<Row>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  async function onFile(file: File) {
    const text = await file.text();
    const { rows: imported, errors } = fromCsv(text);
    setCsvErrors(errors);
    if (!errors.length) {
      setRows(imported.sort((a, b) => a.position - b.position));
      setSource("csv");
      setResult({ ok: true, message: `Imported ${imported.length} rows. Review them, then save.` });
    }
  }

  function exportCsv() {
    const csv = toCsv(
      rows.map((r) => ({
        position: r.position, team_name: r.teamName, company: r.company ?? "", played: r.played,
        points: r.points, best_finish: r.bestFinish ?? "", movement: r.movement,
      })),
      CSV_COLUMNS
    );
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `gcl-standings-${targetSeason}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  }

  function sortByPoints() {
    setRows((rs) => [...rs].sort((a, b) => b.points - a.points).map((r, i) => ({ ...r, position: i + 1 })));
  }

  function save() {
    start(async () => {
      const res = await saveStandingsAction(targetSeason, rows, source);
      setResult(res);
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-[1.5rem] bg-white/70 p-4">
        <label className="flex items-center gap-2 text-sm">
          <span className="font-medium text-stone">Season</span>
          <input
            list="seasons"
            value={targetSeason}
            onChange={(e) => setTargetSeason(e.target.value)}
            className="field !w-24 !rounded-full !py-1.5 font-semibold"
            inputMode="numeric"
            pattern="\d{4}"
            aria-describedby="season-hint"
          />
          <datalist id="seasons">{seasons.map((s) => <option key={s} value={s} />)}</datalist>
        </label>
        <span id="season-hint" className="sr-only">Four-digit year</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
          <button className="btn-ghost !py-2" onClick={() => fileRef.current?.click()}><Upload size={15} />Import CSV</button>
          <button className="btn-ghost !py-2" onClick={exportCsv}><Download size={15} />Export CSV</button>
          <button className="btn-ghost !py-2" onClick={sortByPoints}>Sort by points</button>
          <button className="btn-forest !py-2" onClick={save} disabled={pending}>{pending ? "Saving…" : "Save & publish"}</button>
        </div>
      </div>

      <details className="rounded-2xl bg-ivory p-4 text-sm text-stone">
        <summary className="cursor-pointer font-medium text-forest">CSV format</summary>
        <p className="mt-2">Header row required. Columns (any order): <code>{CSV_COLUMNS.join(", ")}</code>. Only <code>team_name</code> is required.</p>
        <pre className="mt-2 overflow-x-auto rounded-xl bg-white p-3 text-xs">{`position,team_name,company,played,points,best_finish,movement\n1,Nile Strikers,Example Ltd,3,58,1,2`}</pre>
      </details>

      {csvErrors.length > 0 && (
        <ul role="alert" className="rounded-2xl bg-red-50 p-4 text-sm text-red-800">
          {csvErrors.slice(0, 6).map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}
      {result && (
        <p role="status" className={cn("rounded-2xl p-3 text-sm", result.ok ? "bg-fairway-100 text-forest" : "bg-red-50 text-red-800")}>{result.message}</p>
      )}

      <div className="overflow-x-auto rounded-[1.5rem] bg-white shadow-card">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-ivory/70 text-left text-[11px] uppercase tracking-wider text-stone">
            <tr>
              {["Pos", "Team", "Company", "Played", "Points", "Best", "Move", ""].map((h) => <th key={h} className="px-3 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-line/60">
                <td className="px-3 py-2"><input aria-label="Position" type="number" min={1} className="field !w-16 !py-1.5" value={r.position} onChange={(e) => update(i, { position: Number(e.target.value) })} /></td>
                <td className="px-3 py-2"><input aria-label="Team name" className="field !py-1.5" value={r.teamName} onChange={(e) => update(i, { teamName: e.target.value })} /></td>
                <td className="px-3 py-2"><input aria-label="Company" className="field !py-1.5" value={r.company ?? ""} onChange={(e) => update(i, { company: e.target.value || null })} /></td>
                <td className="px-3 py-2"><input aria-label="Played" type="number" min={0} className="field !w-20 !py-1.5" value={r.played} onChange={(e) => update(i, { played: Number(e.target.value) })} /></td>
                <td className="px-3 py-2"><input aria-label="Points" type="number" min={0} className="field !w-20 !py-1.5 font-semibold" value={r.points} onChange={(e) => update(i, { points: Number(e.target.value) })} /></td>
                <td className="px-3 py-2"><input aria-label="Best finish" type="number" min={1} className="field !w-16 !py-1.5" value={r.bestFinish ?? ""} onChange={(e) => update(i, { bestFinish: e.target.value ? Number(e.target.value) : null })} /></td>
                <td className="px-3 py-2"><input aria-label="Movement" type="number" className="field !w-16 !py-1.5" value={r.movement} onChange={(e) => update(i, { movement: Number(e.target.value) })} /></td>
                <td className="px-3 py-2">
                  <button className="grid h-8 w-8 place-items-center rounded-full text-stone hover:bg-red-50 hover:text-red-700" aria-label={`Remove ${r.teamName || "row"}`} onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="m-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-forest hover:bg-ivory" onClick={() => setRows((rs) => [...rs, blank(rs.length + 1)])}>
          <Plus size={15} /> Add team
        </button>
      </div>
    </div>
  );
}
