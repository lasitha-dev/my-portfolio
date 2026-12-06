"use client";

import { useMemo, useState } from "react";
import { districtPath, districts, MAP_H, MAP_W } from "@/data/sri-lanka";
import { cn } from "@/lib/utils";

const diseases: Record<string, string[]> = {
  Cattle: ["Foot-and-mouth disease", "Lumpy skin disease", "Mastitis"],
  Goat: ["Foot-and-mouth disease", "Goat pox"],
  Poultry: ["Newcastle disease", "Fowl pox"],
};
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
}

/** Synthetic monthly report counts, stable for each filter combination. */
function series(district: string, disease: string, animal: string) {
  const base = hash(district + disease + animal) ** 2 * 14;
  const peak = hash(disease + animal) * 12;
  return months.map((_, m) => {
    const dist = Math.min(Math.abs(m - peak), 12 - Math.abs(m - peak));
    return Math.round(base * (0.3 + Math.exp(-(dist * dist) / 7)) * (0.6 + 0.8 * hash(district + disease + m)));
  });
}

export default function OutbreakLab() {
  const [animal, setAnimal] = useState("Cattle");
  const [disease, setDisease] = useState(diseases.Cattle[1]);
  const [picked, setPicked] = useState("Kandy");

  const { rows, max } = useMemo(() => {
    const rows = districts
      .map((d) => {
        const s = series(d.name, disease, animal);
        return { name: d.name, s, total: s.reduce((a, b) => a + b, 0) };
      })
      .sort((a, b) => b.total - a.total);
    return { rows, max: Math.max(1, rows[0].total) };
  }, [animal, disease]);

  const byName = useMemo(() => new Map(rows.map((r) => [r.name, r])), [rows]);
  const cur = byName.get(picked)!;
  const peak = Math.max(1, ...cur.s);

  const chooseAnimal = (a: string) => {
    setAnimal(a);
    if (!diseases[a].includes(disease)) setDisease(diseases[a][0]);
  };

  return (
    <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div className="border-b border-line bg-bg p-4 md:border-r md:border-b-0">
        <svg viewBox={`-6 -6 ${MAP_W + 12} ${MAP_H + 12}`} className="mx-auto h-[24rem] w-full md:h-[34rem]" role="group" aria-label="Map of Sri Lanka's districts. Pick one for its monthly counts.">
          {districts.map((d) => {
            const r = byName.get(d.name)!;
            const k = Math.round((r.total / max) * 100);
            const on = d.name === picked;
            return (
              <path
                key={d.name}
                d={districtPath(d)}
                role="button"
                tabIndex={0}
                aria-label={`${d.name}, ${r.total} reports`}
                aria-pressed={on}
                onClick={() => setPicked(d.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPicked(d.name);
                  }
                }}
                className="cursor-pointer transition-[fill] duration-500 outline-none hover:stroke-fg focus-visible:stroke-signal focus-visible:[stroke-width:5]"
                style={{ fill: `color-mix(in oklab, var(--data) ${k}%, var(--panel))` }}
                stroke="var(--line)"
                strokeWidth="1.2"
              />
            );
          })}
          <path d={districtPath(districts.find((d) => d.name === picked)!)} fill="none" stroke="var(--signal)" strokeWidth="4" strokeLinejoin="round" pointerEvents="none" />
          <circle className="ping" cx={districts.find((d) => d.name === picked)!.c[0]} cy={districts.find((d) => d.name === picked)!.c[1]} r="8" fill="none" stroke="var(--signal)" strokeWidth="2" pointerEvents="none" />
        </svg>
        <div className="mt-3 flex items-center gap-3 text-sm text-dim">
          <span>0</span>
          <span className="h-2 flex-1 rounded-full" style={{ background: "linear-gradient(90deg, var(--panel), var(--data))" }} />
          <span>{max} reports</span>
        </div>
      </div>

      <div className="p-5 md:p-7">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Animal type">
          {Object.keys(diseases).map((a) => (
            <button key={a} type="button" className="chip" aria-pressed={animal === a} onClick={() => chooseAnimal(a)}>
              {a}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Disease, filtered by animal
            <select value={disease} onChange={(e) => setDisease(e.target.value)} className="mt-1 h-12 w-full rounded-lg border border-line bg-bg px-3 text-base">
              {diseases[animal].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            District
            <select value={picked} onChange={(e) => setPicked(e.target.value)} className="mt-1 h-12 w-full rounded-lg border border-line bg-bg px-3 text-base">
              {districts.map((d) => (
                <option key={d.name}>{d.name}</option>
              ))}
            </select>
          </label>
        </div>

        <div aria-live="polite" className="mt-6">
          <p className="font-display text-2xl font-bold">
            {picked}: {cur.total} reports
          </p>
          <p className="text-dim">
            Rank {rows.indexOf(cur) + 1} of {rows.length}
          </p>
        </div>

        <svg viewBox="0 0 360 120" className="mt-3 w-full" role="img" aria-label={`Monthly reports in ${picked}: ${cur.s.map((v, i) => `${months[i]} ${v}`).join(", ")}`}>
          <line x1="0" x2="360" y1="98.5" y2="98.5" stroke="var(--line)" />
          {cur.s.map((v, i) => {
            const h = (v / peak) * 78;
            return (
              <g key={months[i]}>
                <rect x={i * 30 + 5} y={98 - h} width="20" height={h} rx="3" fill="var(--data)" style={{ transition: "y .4s, height .4s" }} />
                <text x={i * 30 + 15} y={94 - h} textAnchor="middle" fontSize="11" fill="var(--fg)">{v}</text>
                <text x={i * 30 + 15} y="113" textAnchor="middle" fontSize="11" fill="var(--dim)">{months[i][0]}</text>
              </g>
            );
          })}
        </svg>

        <p className="mt-5 text-sm font-medium">Highest counts</p>
        <ol className="mt-1">
          {rows.slice(0, 4).map((r) => (
            <li key={r.name}>
              <button type="button" onClick={() => setPicked(r.name)} className={cn("flex min-h-11 w-full items-center gap-3 text-left", r.name === picked && "font-semibold text-signal")}>
                <span className="w-28 shrink-0">{r.name}</span>
                <span className="h-2 rounded-full bg-data transition-[width] duration-500" style={{ width: `${(r.total / max) * 45}%` }} aria-hidden="true" />
                <span className="mono">{r.total}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-dim">Synthetic data made for this demo. It says nothing about real outbreaks.</p>
      </div>
    </div>
  );
}
