"use client";

import { useMemo, useState } from "react";
import { QrCode } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "draft" | "pending" | "approved" | "issued" | "done" | "cancelled";
const MAX = 240;
const WEEK = 168;
const LOCK = 12;

const span = (h: number) => {
  const d = Math.floor(h / 24);
  const r = h % 24;
  return [d ? `${d} d` : "", r || !d ? `${r} h` : ""].filter(Boolean).join(" ");
};

/** Decorative QR-like matrix seeded by the booking, with real finder corners. */
function matrix(seed: number) {
  const n = 21;
  let s = seed * 2654435761 + 12345;
  const cells: [number, number][] = [];
  const finder = (x: number, y: number) => {
    for (const [ox, oy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      const a = x - ox;
      const b = y - oy;
      if (a >= -1 && a <= 7 && b >= -1 && b <= 7) {
        if (a < 0 || b < 0 || a > 6 || b > 6) return false;
        return a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5);
      }
    }
    return null;
  };
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      s = (Math.imul(s, 1103515245) + 12345) >>> 0;
      const f = finder(x, y);
      if (f ?? (s >> 16) % 2 === 0) cells.push([x, y]);
    }
  return cells;
}

export default function ReservationLab() {
  const [slot, setSlot] = useState(96);
  const [now, setNow] = useState(0);
  const [status, setStatus] = useState<Status>("draft");
  const [note, setNote] = useState<{ ok: boolean; text: string }>({ ok: true, text: "Choose a slot, then reserve it." });

  const left = slot - now;
  const cells = useMemo(() => matrix(slot + 7), [slot]);
  const say = (ok: boolean, text: string) => setNote({ ok, text });

  const reserve = () => {
    if (slot > WEEK) return say(false, "Rejected by the seven-day rule: slots open at most seven days ahead.");
    setStatus("pending");
    say(true, "Reservation stored as pending. Now move the clock.");
  };
  const cancel = () => {
    if (left < LOCK) return say(false, `Rejected by the twelve-hour rule: only ${span(left)} left.`);
    setStatus("cancelled");
    say(true, "Cancelled, and the slot is free again.");
  };
  const approve = () => {
    setStatus("approved");
    say(true, "Operator approved the reservation.");
  };
  const issue = () => {
    setStatus("issued");
    say(true, "Server issued a transaction QR for this booking.");
  };
  const verify = () => {
    if (left > 0) return say(false, `Too early: the transfer starts in ${span(left)}. Move the clock to the slot.`);
    setStatus("done");
    say(true, "Scan matched on the server. Energy transfer finalised.");
  };
  const reset = () => {
    setStatus("draft");
    setNow(0);
    say(true, "Choose a slot, then reserve it.");
  };

  const live = status === "pending" || status === "approved" || status === "issued";
  const x = (h: number) => `${(h / MAX) * 100}%`;

  return (
    <div className="grid lg:grid-cols-[1.4fr_1fr]">
      <div className="border-b border-line p-5 md:p-7 lg:border-r lg:border-b-0">
        <div className="relative h-32" aria-hidden="true">
          <div className="absolute inset-x-0 top-12 h-8 overflow-hidden rounded-lg border border-line bg-bg">
            <div className="absolute inset-y-0 left-0 bg-data/25" style={{ width: x(WEEK) }} />
            <div className="absolute inset-y-0 bg-alert/50" style={{ left: x(Math.max(0, slot - LOCK)), width: x(Math.min(LOCK, slot)) }} />
          </div>
          <div className="absolute top-8 h-16 w-0.5 bg-fg transition-[left]" style={{ left: x(now) }} />
          <div className={cn("absolute top-10 h-12 w-1 -translate-x-1/2 rounded", slot > WEEK ? "bg-alert" : "bg-signal")} style={{ left: x(slot) }} />
          <span className="absolute top-0 text-sm font-semibold" style={{ left: `min(${x(slot)}, calc(100% - 3rem))` }}>Slot</span>
          <span className="absolute top-24 text-sm font-semibold" style={{ left: `min(${x(now)}, calc(100% - 3rem))` }}>Now</span>
          <span className="absolute top-24 -translate-x-full pr-1 text-sm whitespace-nowrap text-dim" style={{ left: x(WEEK), opacity: now / MAX > 0.3 ? 0 : 1 }}>7 days</span>
        </div>

        <label className="block">
          <span className="flex justify-between gap-3 font-medium">Slot starts in <span className="mono text-dim">{span(slot)}</span></span>
          <input type="range" min={6} max={MAX} step={6} value={slot} disabled={status !== "draft"} onChange={(e) => setSlot(+e.target.value)} className="mt-1 h-11 w-full accent-(--signal) disabled:opacity-40" />
        </label>
        <label className="mt-2 block">
          <span className="flex justify-between gap-3 font-medium">Move the clock forward <span className="mono text-dim">{left > 0 ? `${span(left)} to slot` : "slot time"}</span></span>
          <input type="range" min={0} max={slot} step={6} value={Math.min(now, slot)} disabled={!live} onChange={(e) => setNow(+e.target.value)} className="mt-1 h-11 w-full accent-(--signal) disabled:opacity-40" />
        </label>

        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-dim">
          <span><span className="mr-2 inline-block size-3 rounded-sm bg-data/40" />Bookable window</span>
          <span><span className="mr-2 inline-block size-3 rounded-sm bg-alert/60" />Locked: last 12 hours</span>
        </p>
      </div>

      <div className="flex flex-col p-5 md:p-7">
        <div className="flex gap-5">
          <div className="grid size-32 shrink-0 place-items-center rounded-xl border border-line bg-bg p-3">
            {status === "issued" || status === "done" ? (
              <svg viewBox="0 0 21 21" className="h-full w-full" role="img" aria-label="Illustrative QR token" shapeRendering="crispEdges">
                {cells.map(([a, b]) => (
                  <rect key={`${a}-${b}`} x={a} y={b} width="1" height="1" fill={status === "done" ? "var(--data)" : "var(--fg)"} />
                ))}
              </svg>
            ) : (
              <QrCode className="size-10 text-line" aria-hidden="true" />
            )}
          </div>
          <div>
            <p className="text-sm text-dim">Booking status</p>
            <p className="font-display text-2xl font-bold capitalize">{status === "done" ? "Finalised" : status === "issued" ? "QR issued" : status}</p>
          </div>
        </div>

        <p aria-live="polite" className={cn("mt-5 min-h-18 font-medium", note.ok ? "text-fg" : "text-alert")}>{note.text}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {status === "draft" && <button type="button" className="btn btn-main" onClick={reserve}>Reserve slot</button>}
          {status === "pending" && <button type="button" className="btn btn-main" onClick={approve}>Approve as operator</button>}
          {status === "approved" && <button type="button" className="btn btn-main" onClick={issue}>Issue QR</button>}
          {status === "issued" && <button type="button" className="btn btn-main" onClick={verify}>Scan and verify</button>}
          {(status === "pending" || status === "approved") && <button type="button" className="btn" onClick={cancel}>Cancel booking</button>}
          {status !== "draft" && <button type="button" className="btn" onClick={reset}>Start over</button>}
        </div>
        <p className="mt-5 text-sm text-dim">Simplified model of the API rules. The QR is illustrative.</p>
      </div>
    </div>
  );
}
