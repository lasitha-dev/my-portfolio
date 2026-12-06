"use client";

import { useEffect, useRef, useState } from "react";
import { Command, Menu, MoonStar, Sun, X } from "lucide-react";
import { profile, sections } from "@/data/profile";
import { toggleTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Palette } from "./Palette";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const palette = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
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
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);

  const close = () => menu.current?.close();

  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
        <div className="flex h-12 items-center gap-2 px-4">
          <a href="#top" className="flex min-h-11 items-center font-label font-bold">
            {profile.name}
          </a>
          <nav aria-label="Main" className="ml-auto hidden md:block">
            <ul className="flex">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} className={cn("flex h-12 items-center border-b-2 px-3.5 font-label font-medium transition-colors hover:text-sel", active === s.id ? "border-fg" : "border-transparent text-dim")}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" onClick={() => palette.current?.showModal()} className="hidden min-h-11 items-center gap-2 px-3 font-label text-dim transition-colors hover:text-fg md:flex" aria-label="Open command palette">
            <Command className="size-4" aria-hidden="true" /> Ctrl K
          </button>
          <button type="button" onClick={toggleTheme} className="ml-auto grid size-11 place-items-center transition-colors hover:text-sel md:ml-0" aria-label="Switch colour theme">
            <Sun className="hidden size-5 [[data-theme=night]_&]:block" aria-hidden="true" />
            <MoonStar className="hidden size-5 [[data-theme=day]_&]:block" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => menu.current?.showModal()} className="grid size-11 place-items-center md:hidden" aria-label="Open menu">
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <dialog ref={menu} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()} className="mx-0 mt-auto mb-0 w-full max-w-none border border-line bg-raised p-0 text-fg backdrop:bg-black/60">
        <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <p className="font-label text-lg font-bold">Menu</p>
            <button type="button" onClick={close} className="grid size-11 place-items-center" aria-label="Close menu">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <ul>
            {sections.map((s) => (
              <li key={s.id} className="border-t border-line">
                <a href={`#${s.id}`} onClick={close} className="flex min-h-14 items-center font-label text-2xl font-bold">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.cv} download className="btn btn-main mt-3 w-full">
            Download CV
          </a>
        </div>
      </dialog>

      <Palette ref={palette} />
    </>
  );
}
