"use client";

import { sections } from "@/data/profile";
import { cn } from "@/lib/utils";
import { useActiveSection } from "./useActiveSection";

/** Section progress on wide screens. */
export function Rail() {
  const active = useActiveSection();
  return (
    <nav aria-label="Sections" className="no-print fixed top-1/2 right-5 z-20 hidden -translate-y-1/2 min-[1480px]:block">
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} className="group flex h-10 items-center justify-end gap-3">
              <span className={cn("rounded bg-bg px-2 text-sm transition-opacity", active === s.id ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100")}>{s.label}</span>
              <span className={cn("block rounded-full transition-all duration-300", active === s.id ? "h-7 w-1.5 bg-signal" : "size-1.5 bg-dim group-hover:bg-fg")} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
