"use client";

import { useState, type RefObject } from "react";
import { builds, caseStudies } from "@/data/projects";
import { profile, sections } from "@/data/profile";
import { toggleTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Item = { label: string; kind: string; run: () => void };

const open = (href: string) => () => window.open(href, "_blank", "noopener");
const jump = (selector: string, block: ScrollLogicalPosition = "start") => () => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelector(selector)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block });
};

const items: Item[] = [
  ...sections.map((s) => ({ label: s.label, kind: "Section", run: jump(`#${s.id}`) })),
  ...caseStudies.map((c) => ({ label: c.title, kind: "Project", run: jump(`#${c.id}`) })),
  ...caseStudies.map((c) => ({ label: c.labTitle, kind: "Lab", run: jump(`#${c.id} .lab`, "center") })),
  ...builds.map((b) => ({ label: b.name, kind: "Repository", run: open(b.href) })),
  { label: "Download CV", kind: "Action", run: open(profile.cv) },
  { label: "Switch colour theme", kind: "Action", run: toggleTheme },
  { label: "GitHub profile", kind: "Link", run: open(profile.github) },
  { label: "LinkedIn profile", kind: "Link", run: open(profile.linkedin) },
  { label: "Research showcase", kind: "Link", run: open(profile.research) },
];

export function Palette({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const hits = items.filter((i) => `${i.label} ${i.kind}`.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 9);

  const pick = (i: Item | undefined) => {
    if (!i) return;
    ref.current?.close();
    // Let the dialog release the page before scrolling it.
    requestAnimationFrame(() => i.run());
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setAt((v) => (v + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % Math.max(1, hits.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(hits[at]);
    }
  };

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label="Command palette"
      onClose={() => {
        setQ("");
        setAt(0);
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="mx-auto mt-[12vh] w-[min(92vw,38rem)] max-w-none rounded-[18px] border border-line bg-panel p-0 text-fg backdrop:bg-black/60"
    >
      <input
        autoFocus
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setAt(0);
        }}
        onKeyDown={onKey}
        role="combobox"
        aria-expanded="true"
        aria-controls="palette-list"
        aria-activedescendant={hits[at] ? `palette-${at}` : undefined}
        aria-label="Search sections, projects and actions"
        placeholder="Jump to a section, project or lab"
        className="h-16 w-full border-b border-line bg-transparent px-5 text-lg outline-none placeholder:text-dim"
      />
      <ul id="palette-list" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto p-2">
        {hits.map((h, i) => (
          <li
            key={h.kind + h.label}
            id={`palette-${i}`}
            role="option"
            aria-selected={i === at}
            onPointerMove={() => setAt(i)}
            onClick={() => pick(h)}
            className={cn("flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-lg px-4", i === at && "bg-signal text-on-signal")}
          >
            <span className="font-medium">{h.label}</span>
            <span className={cn("text-sm", i === at ? "" : "text-dim")}>{h.kind}</span>
          </li>
        ))}
        {hits.length === 0 ? <li className="px-4 py-5 text-dim">No match. Try a project or technology name.</li> : null}
      </ul>
    </dialog>
  );
}
