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
    <section id="builds" className="pt-28 md:pt-44" aria-labelledby="builds-title">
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

        <ul className="mt-8 border-t-[1.5px] border-fg">
          {list.map((b) => (
            <li key={b.name} className="border-b border-line">
              <a href={b.href} target="_blank" rel="noreferrer" className="group grid gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_11.5rem] md:items-baseline">
                <span className="text-2xl leading-tight font-bold transition-[font-stretch,color] duration-500 [font-stretch:84%] group-hover:text-signal group-hover:[font-stretch:104%] md:text-3xl">{b.name}</span>
                <span className="prose-lg">
                  <span className="block">{b.summary}</span>
                  {b.role ? <span className="block text-pencil">My part: {b.role}</span> : null}
                  <span className="mt-1 block font-sans text-base text-dim">{b.stack.join(", ")}</span>
                </span>
                <span className="flex items-center gap-3 text-dim md:justify-end">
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
