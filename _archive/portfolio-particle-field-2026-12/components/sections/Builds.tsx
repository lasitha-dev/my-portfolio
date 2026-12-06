"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { builds } from "@/data/projects";
import type { BuildKind } from "@/types";

const kinds: ("All" | BuildKind)[] = ["All", "Microservices", "Mobile", "Web"];

export function Builds() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const list = builds.filter((b) => kind === "All" || b.kind === kind);

  return (
    <section id="builds" className="py-20 md:py-28" aria-labelledby="builds-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="builds-title" className="h-section">
            More builds
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter builds">
            {kinds.map((k) => (
              <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {k}
              </button>
            ))}
          </div>
        </div>

        <ul className="veil mt-8 overflow-hidden">
          {list.map((b) => (
            <li key={b.name} className="border-b border-line last:border-b-0">
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                className="group relative grid gap-x-8 gap-y-2 overflow-hidden px-5 py-6 outline-offset-[-3px] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_11.5rem] md:items-center md:px-8"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-signal/12 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden="true" />
                <span className="relative font-display text-2xl leading-tight font-bold transition-[font-stretch] duration-500 [font-stretch:96%] group-hover:[font-stretch:112%] md:text-3xl">{b.name}</span>
                <span className="relative">
                  <span className="block">{b.summary}</span>
                  {b.role ? <span className="block text-signal">My part: {b.role}</span> : null}
                  <span className="mt-1 block text-sm text-dim">{b.stack.join(", ")}</span>
                </span>
                <span className="relative flex items-center gap-3 text-sm text-dim md:justify-end">
                  {b.kind}, {b.year}
                  <ArrowUpRight className="size-5 text-fg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
