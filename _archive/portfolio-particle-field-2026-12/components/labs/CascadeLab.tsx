"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const cases = {
  lsd: { label: "Lumpy skin", full: "Lumpy skin disease", box: [150, 78, 206, 116], spots: [[188, 112, 9], [226, 98, 7], [258, 130, 11], [300, 104, 8], [322, 142, 9], [214, 150, 7], [276, 162, 6]] },
  fmd: { label: "Foot-and-mouth", full: "Foot-and-mouth disease", box: [30, 92, 92, 92], spots: [[52, 160, 8], [66, 168, 6], [46, 148, 5]] },
  mas: { label: "Mastitis", full: "Mastitis", box: [262, 168, 78, 62], spots: [[298, 194, 17], [312, 206, 9]] },
} as const;
type CaseId = keyof typeof cases;

const stages = [
  { name: "Photograph", model: "Input", text: "A cattle photograph arrives from the field." },
  { name: "Detect", model: "YOLOv8s", text: "The detector proposes the region worth a closer look." },
  { name: "Classify", model: "ViT-B/16", text: "The Vision Transformer ranks candidate conditions. Stage result: 90.11% test accuracy." },
  { name: "Outline", model: "ResNet50 mask head", text: "Lesions are outlined for review. Stage result: 0.4078 mean IoU on 100 samples." },
  { name: "Review", model: "Veterinary officer", text: "A vet decides. A model suggestion never becomes a clinical record by itself." },
];

export default function CascadeLab() {
  const [id, setId] = useState<CaseId>("lsd");
  const [stage, setStage] = useState(0);
  const c = cases[id];
  const [bx, by, bw, bh] = c.box;

  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr]">
      <div className="relative overflow-hidden border-b border-line bg-bg lg:border-r lg:border-b-0">
        <svg viewBox="0 0 420 290" className="block h-full w-full overflow-visible" role="img" aria-label={`Illustrated cow, stage ${stages[stage].name}, case ${c.full}`}>
          <defs>
            <pattern id="cgrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="var(--line)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect x="-400" y="-400" width="1220" height="1100" fill="url(#cgrid)" opacity="0.7" />
          <ellipse cx="225" cy="262" rx="150" ry="7" fill="var(--line)" />

          <g stroke="var(--fg)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
            {/* tail */}
            <path d="M358 98c18 8 22 34 18 78" fill="none" />
            <path d="M376 174c-7 8-7 18-2 26 7-6 9-16 2-26z" fill="var(--fg)" />
            {/* far legs */}
            <path d="M176 182l-2 78h16l4-76zM322 178l6 82h16l0-88z" fill="color-mix(in oklab, var(--panel) 70%, var(--line))" />
            {/* udder */}
            <path d="M264 186c4 24 18 32 34 32s30-10 30-34z" fill="color-mix(in oklab, var(--alert) 30%, var(--panel))" />
            <path d="M286 216l1 9M300 217l1 10M314 214l2 8" fill="none" />
            {/* body, neck, chest */}
            <path d="M128 96c16-18 36-22 62-22 58 0 106 2 146 8 24 4 30 26 28 54-1 26-8 44-22 52-46 12-120 14-172 4-20-4-34-18-40-38l-18-22z" fill="var(--panel)" />
            {/* patches */}
            <path d="M204 76c-6 22 8 40 34 38 22-2 26-20 22-38z" fill="var(--fg)" opacity="0.85" stroke="none" />
            <path d="M330 104c-18 4-28 22-18 40 10 16 34 10 44-2 2-18 0-38-26-38z" fill="var(--fg)" opacity="0.85" stroke="none" />
            <path d="M150 158c10-12 30-8 34 8 2 14-8 24-20 24-8-6-16-18-14-32z" fill="var(--fg)" opacity="0.85" stroke="none" />
            {/* near legs */}
            <path d="M150 180l4 82h17l6-76zM334 176l-4 86h18l12-92z" fill="var(--panel)" />
            <path d="M154 250h17l0 12h-17zM331 250h17l0 12h-18z" fill="var(--fg)" />
            {/* head */}
            <path d="M136 92c-12-10-28-12-40-8-8 4-12 12-18 24l-34 34c-10 10-8 24 4 30 14 6 30 2 42-8 14-12 30-14 44-22 8-14 10-36 2-50z" fill="var(--panel)" />
            <path d="M98 84c-8-10-8-18-2-26 4 10 10 16 16 22z" fill="var(--line)" />
            <path d="M126 88c10-6 22-8 34-2-6 12-20 16-32 12z" fill="color-mix(in oklab, var(--alert) 25%, var(--panel))" />
            <path d="M44 146c-6 10-2 22 8 26 8 2 18 0 26-6-4-16-18-24-34-20z" fill="color-mix(in oklab, var(--alert) 30%, var(--panel))" />
            <circle cx="90" cy="110" r="4.5" fill="var(--fg)" stroke="none" />
            <circle cx="54" cy="156" r="2.4" fill="var(--fg)" stroke="none" />
          </g>

          {stage >= 3 &&
            c.spots.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="var(--alert)" fillOpacity="0.55" stroke="var(--alert)" strokeWidth="1.5" />
            ))}
          {stage >= 1 && (
            <g className="enter" style={{ "--d": "0s" } as React.CSSProperties} key={id + (stage === 1 ? "a" : "b")}>
              <rect x={bx} y={by} width={bw} height={bh} rx="4" fill="none" stroke="var(--signal)" strokeWidth="2" />
              <text x={bx} y={by - 8} fill="var(--signal)" fontSize="13" fontWeight="600" fontFamily="var(--font-mono)">
                {stage >= 2 ? c.full : "region"}
              </text>
            </g>
          )}
          {stage === 4 && (
            <g className="enter" style={{ "--d": "0s" } as React.CSSProperties}>
              <rect x="262" y="14" width="144" height="32" rx="16" fill="var(--signal)" />
              <text x="334" y="35" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--on-signal)">
                Awaiting vet review
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="p-5 md:p-7">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a case">
          {(Object.keys(cases) as CaseId[]).map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={id === k} onClick={() => setId(k)}>
              {cases[k].label}
            </button>
          ))}
        </div>

        <ol className="mt-6 space-y-1">
          {stages.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-current={stage === i ? "step" : undefined}
                onClick={() => setStage(i)}
                className={cn("flex min-h-12 w-full items-center gap-4 rounded-lg px-3 text-left transition-colors", stage === i ? "bg-signal/15" : "hover:bg-bg")}
              >
                <span className={cn("size-3 shrink-0 rounded-full border-2 transition-colors", i <= stage ? "border-signal bg-signal" : "border-dim")} aria-hidden="true" />
                <span className="font-semibold">{s.name}</span>
                <span className="mono ml-auto text-right text-dim">{s.model}</span>
              </button>
            </li>
          ))}
        </ol>

        <p aria-live="polite" className="mt-4 min-h-20">{stages[stage].text}</p>

        <div className="mt-2 flex gap-3">
          <button type="button" className="btn" disabled={stage === 0} onClick={() => setStage(stage - 1)}>Back</button>
          <button type="button" className="btn btn-main" onClick={() => setStage((stage + 1) % stages.length)}>
            {stage === stages.length - 1 ? "Start again" : "Next stage"}
          </button>
        </div>
        <p className="mt-5 text-sm text-dim">Illustration, no model runs here. The figures are separate stage results from the thesis; the full cascade still needs clinical validation.</p>
      </div>
    </div>
  );
}
