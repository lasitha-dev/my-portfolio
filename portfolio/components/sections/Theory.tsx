"use client";

import { useState } from "react";
import { areas } from "@/data/theory";
import { systemById } from "@/data/systems";
import { openSystem } from "@/lib/bus";
import { cn } from "@/lib/utils";

export function Theory() {
  const [at, setAt] = useState(0);

  return (
    <section id="theory" aria-labelledby="theory-title" className="border-t border-line bg-deck py-20 md:py-28">
      <div className="wrap">
        <h2 id="theory-title" className="h-section">
          The theory behind them
        </h2>
        <p className="mt-3 max-w-[62ch] text-lg text-dim">What I studied at SLIIT from second year to final year, in brief, and where it shows up in the systems above.</p>

        <ul className="mt-10 border-t border-line">
          {areas.map((a, i) => {
            const open = i === at;
            return (
              <li key={a.title} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`area-${i}`}
                    onClick={() => setAt(open ? -1 : i)}
                    className="group grid w-full items-baseline gap-x-8 py-4 text-left md:grid-cols-[minmax(0,24rem)_1fr_auto] md:py-5"
                  >
                    <span className={cn("font-label text-2xl leading-tight font-bold transition-colors group-hover:text-sel md:text-[1.7rem]", open && "text-sel")}>{a.title}</span>
                    <span className="text-dim">{a.line}</span>
                    <span className="hidden font-mono text-dim md:block" aria-hidden="true">
                      {open ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                <div id={`area-${i}`} className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} inert={!open}>
                  <div className="overflow-hidden">
                    <div className="grid gap-x-8 gap-y-5 pb-7 md:grid-cols-[minmax(0,24rem)_1fr]">
                      <div>
                        <p className="font-label font-semibold">Modules</p>
                        <p className="text-dim">{a.modules.join(", ")}</p>
                      </div>
                      <div>
                        <p className="max-w-[75ch] text-lg leading-relaxed first-letter:uppercase">{a.topics.join(", ")}.</p>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <span className="mr-1 font-label font-semibold">Used in</span>
                          {a.applied.map((id) => (
                            <button key={id} type="button" className="btn" onClick={() => openSystem(id)}>
                              {systemById.get(id)!.short}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
