"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { CaseStudy } from "@/types";

export function Shots({ shots }: { shots: NonNullable<CaseStudy["shots"]> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(shots[0]);

  return (
    <>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {shots.map((s) => (
          <li key={s.src}>
            <button
              type="button"
              className="group block w-full text-left"
              aria-label={`Enlarge: ${s.caption}`}
              onClick={() => {
                setOpen(s);
                dialog.current?.showModal();
              }}
            >
              <span className="block overflow-hidden rounded-[18px] border border-line transition-colors group-hover:border-signal">
                <img
                  src={`/images/${s.src}-640.webp`}
                  srcSet={`/images/${s.src}-640.webp 640w, /images/${s.src}-1400.webp 1400w`}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  width={s.w}
                  height={s.h}
                  alt={s.alt}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-2 inline-block rounded bg-bg px-1 text-sm text-dim">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-label={open.caption}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[94dvh] w-[min(94vw,88rem)] max-w-none rounded-[18px] border border-line bg-panel p-0 text-fg backdrop:bg-black/75"
      >
        <img src={`/images/${open.src}-1400.webp`} width={open.w} height={open.h} alt={open.alt} className="block h-auto w-full" />
        <div className="flex items-center justify-between gap-4 p-4">
          <p>{open.caption}</p>
          <button type="button" className="btn" onClick={() => dialog.current?.close()}>
            <X className="size-4" aria-hidden="true" /> Close
          </button>
        </div>
      </dialog>
    </>
  );
}
