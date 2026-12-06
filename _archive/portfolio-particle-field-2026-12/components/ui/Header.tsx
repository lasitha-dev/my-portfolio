"use client";

import { useEffect, useRef, useState } from "react";
import { Command, Menu, MoonStar, Sun, X } from "lucide-react";
import { caseStudies } from "@/data/projects";
import { profile, sections } from "@/data/profile";
import { cn } from "@/lib/utils";
import { toggleTheme } from "@/lib/theme";
import { Palette } from "./Palette";
import { useActiveSection } from "./useActiveSection";

const links = sections.filter((s) => s.id !== "top");

export function Header() {
  const active = useActiveSection();
  const menu = useRef<HTMLDialogElement>(null);
  const palette = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (palette.current?.open) palette.current.close();
        else {
          menu.current?.close();
          palette.current?.showModal();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = () => menu.current?.close();

  return (
    <>
      <header className={cn("no-print fixed inset-x-0 top-0 z-30 border-b transition-colors duration-300", solid ? "border-line bg-bg" : "border-transparent")}>
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex min-h-11 items-center font-display text-lg font-extrabold [font-stretch:112%]" aria-label={`${profile.name}, back to top`}>
            LA<span className="text-signal">.</span>
          </a>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-1">
              {links.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={cn("flex min-h-11 items-center px-3 font-medium transition-colors hover:text-signal", active === s.id && "text-signal")}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => palette.current?.showModal()} className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm text-dim transition-colors hover:text-signal md:flex" aria-label="Open command palette">
              <Command className="size-4" aria-hidden="true" /> Ctrl K
            </button>
            <button type="button" onClick={toggleTheme} className="grid size-11 place-items-center rounded-full transition-colors hover:text-signal" aria-label="Switch colour theme">
              <Sun className="hidden size-5 [[data-theme=dark]_&]:block" aria-hidden="true" />
              <MoonStar className="hidden size-5 [[data-theme=light]_&]:block" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => menu.current?.showModal()} className="grid size-11 place-items-center rounded-full md:hidden" aria-label="Open menu">
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        data-lenis-prevent
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && go()}
        className="mx-0 mt-auto mb-0 max-h-[88dvh] w-full max-w-none rounded-t-[24px] border border-line bg-panel p-0 text-fg backdrop:bg-black/60"
      >
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-bold">Menu</p>
            <button type="button" onClick={go} className="grid size-11 place-items-center" aria-label="Close menu">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-2">
            {links.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={go} className={cn("flex min-h-13 items-center font-display text-2xl font-bold", active === s.id && "text-signal")}>
                  {s.label}
                </a>
                {s.id === "work" ? (
                  <ul className="mb-2 border-l border-line pl-4">
                    {caseStudies.map((c) => (
                      <li key={c.id}>
                        <a href={`#${c.id}`} onClick={go} className="flex min-h-11 items-center text-dim">
                          {c.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <a href={profile.cv} download className="btn btn-main mt-4 w-full">
            Download CV
          </a>
        </div>
      </dialog>

      <Palette ref={palette} />
    </>
  );
}
