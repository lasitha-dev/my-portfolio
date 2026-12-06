"use client";

import dynamic from "next/dynamic";

// Client only: the layout is simulated, so server and browser floats could differ.
export const Constellation = dynamic(() => import("./Constellation"), { ssr: false, loading: () => <div className="aspect-[1160/640]" /> });
