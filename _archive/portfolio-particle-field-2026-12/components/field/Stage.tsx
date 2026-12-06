"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import type { ShapeId } from "@/types";
import { cn } from "@/lib/utils";

const StaticMap = dynamic(() => import("./StaticMap"), { ssr: false });

function subscribe(cb: () => void) {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => o.disconnect();
}

/** Reserves the box a particle shape occupies. Without motion, the hero shows a static map instead. */
export function Stage({ shape, className, fallback }: { shape: ShapeId; className?: string; fallback?: boolean }) {
  const off = useSyncExternalStore(subscribe, () => document.documentElement.dataset.motion === "off", () => false);
  if (off && !fallback) return null;
  return (
    <div data-field={shape} aria-hidden="true" className={cn("no-print pointer-events-none", className)}>
      {off && fallback ? <StaticMap /> : null}
    </div>
  );
}
