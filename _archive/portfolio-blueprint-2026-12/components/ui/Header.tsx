"use client";

import { useEffect, useRef, useState } from "react";
import { Command, MoonStar, Sun, X } from "lucide-react";
import { caseStudies } from "@/data/projects";
import { profile, sections } from "@/data/profile";
import { toggleTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Palette } from "./Palette";
import { useActiveSection } from "./useActiveSection";

const links = sections.filter((s) => s.id !== "top");

export function Header() {
  const active = useActiveSection();
  const menu = useRef<HTMLDialogElement>(null);
  const palette = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("transform", `scaleX(${max > 0 ? window.scrollY / max : 0})`);
    };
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

  const close = () => menu.current?.close();

  return (
    <>
      <header className={cn("no-print fixed inset-x-0 top-0 z-30 border-b transition-colors duration-200", solid ? "border-line bg-bg" : "border-transparent")}>
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#top" className={cn("flex min-h-11 items-center text-lg font-bold transition-opacity", solid ? "opacity-100" : "opacity-0 focus-visible:opacity-100")}>
            <span className="sm:hidden">L. Athulathmudali</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => palette.current?.showModal()} className="hidden min-h-11 items-center gap-2 px-3 text-dim transition-colors hover:text-fg md:flex" aria-label="Open command palette">
              <Command className="size-4" aria-hidden="true" /> Ctrl K
            </button>
            <button type="button" onClick={toggleTheme} className="grid size-11 place-items-center transition-colors hover:text-signal" aria-label="Switch colour theme">
              <Sun className="hidden size-5 [[data-theme=dark]_&]:block" aria-hidden="true" />
              <MoonStar className="hidden size-5 [[data-theme=light]_&]:block" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => menu.current?.showModal()} className="min-h-11 pl-3 text-lg font-bold transition-colors hover:text-signal" aria-haspopup="dialog">
              Menu
            </button>
          </div>
        </div>
        <span ref={bar} className={cn("absolute inset-x-0 -bottom-px block h-0.5 origin-left bg-pencil transition-opacity", solid ? "opacity-100" : "opacity-0")} style={{ transform: "scaleX(0)" }} aria-hidden="true" />
      </header>

      <dialog ref={menu} data-lenis-prevent aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-fg p-0 text-bg backdrop:bg-transparent">
        <div className="wrap flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex h-16 items-center justify-between">
            <p className="text-lg font-bold">{profile.name}</p>
            <button type="button" onClick={close} className="-mr-3 grid size-11 place-items-center outline-offset-0 focus-visible:outline-bg" aria-label="Close menu">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <div className="my-auto grid gap-x-16 gap-y-8 py-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <ul>
              {links.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={close}
                    aria-current={active === s.id ? "true" : undefined}
                    className="block py-1 text-[clamp(2.5rem,min(9vw,11.5vh),7.5rem)] leading-[0.98] font-extrabold tracking-[-0.01em] [word-spacing:0.08em] transition-[font-stretch] duration-500 ease-out [font-stretch:68%] hover:[font-stretch:110%] focus-visible:outline-bg aria-[current]:[font-stretch:92%]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="text-lg">
              <ul>
                {caseStudies.map((c) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} onClick={close} className="flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-bg">
                      {c.title}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={profile.cv} download className="mt-4 inline-flex min-h-12 items-center border-[1.5px] border-bg px-5 font-semibold transition-colors hover:bg-bg hover:text-fg focus-visible:outline-bg">
                Download CV
              </a>
            </div>
          </div>
        </div>
      </dialog>

      <Palette ref={palette} />
    </>
  );
}
