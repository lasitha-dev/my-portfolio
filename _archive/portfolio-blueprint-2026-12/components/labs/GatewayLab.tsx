"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ShieldX, X } from "lucide-react";
import { cn } from "@/lib/utils";

const gates = [
  { id: "cors", name: "CORS allow-list", where: "gateway" },
  { id: "rate", name: "Rate limit", where: "gateway" },
  { id: "clean", name: "Input sanitising", where: "service" },
  { id: "jwt", name: "JWT check", where: "service" },
  { id: "owner", name: "Ownership check", where: "service" },
  { id: "db", name: "MongoDB", where: "data" },
] as const;

type GateId = (typeof gates)[number]["id"];

const requests: { id: string; label: string; line: string; stop: GateId | null; status: string; hard: string; soft: string }[] = [
  { id: "ok", label: "Normal request", line: "GET /api/tasks", stop: null, status: "200", hard: "Every check passes and the owner gets their tasks.", soft: "Every check passes and the owner gets their tasks." },
  { id: "nosql", label: "NoSQL injection", line: 'POST /api/users/login  {"password":{"$ne":""}}', stop: "clean", status: "400", hard: "Operator keys are stripped and the schema rejects the body.", soft: "The raw body reached the Mongoose filter and matched a user." },
  { id: "idor", label: "Edit someone's task", line: "PUT /api/tasks/:id  (another user's)", stop: "owner", status: "403", hard: "The task's creator does not match the caller.", soft: "Nothing compared the caller with the creator. The task changed." },
  { id: "brute", label: "Brute-force login", line: "POST /api/users/login  (6th failure)", stop: "rate", status: "429", hard: "Five failed attempts per 15 minutes is the limit.", soft: "Unlimited guesses were allowed." },
  { id: "origin", label: "Unknown origin", line: "GET /api/tasks  Origin: https://evil.example", stop: "cors", status: "blocked", hard: "Only trusted origins may make credentialed calls.", soft: "A wildcard origin let any site call the API." },
];

export default function GatewayLab() {
  const [req, setReq] = useState(requests[1]);
  const [hardened, setHardened] = useState(true);
  const [at, setAt] = useState(-1);
  const timer = useRef<number | null>(null);

  const stopIndex = hardened && req.stop ? gates.findIndex((g) => g.id === req.stop) : gates.length - 1;
  const done = at >= stopIndex;
  const blocked = done && hardened && req.stop !== null;

  const clear = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => clear, []);

  const send = (r = req, h = hardened) => {
    clear();
    setReq(r);
    setHardened(h);
    const end = h && r.stop ? gates.findIndex((g) => g.id === r.stop) : gates.length - 1;
    let i = 0;
    setAt(0);
    timer.current = window.setInterval(() => {
      i += 1;
      if (i > end) return clear();
      setAt(i);
    }, 420);
  };

  return (
    <div className="p-5 md:p-7">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a request">
        {requests.map((r) => (
          <button key={r.id} type="button" className="chip" aria-pressed={req.id === r.id} onClick={() => send(r)}>
            {r.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input type="checkbox" className="size-5 accent-(--signal)" checked={hardened} onChange={(e) => send(req, e.target.checked)} />
          Hardened edition
        </label>
        <button type="button" className="btn btn-main" onClick={() => send()}>
          Send request
        </button>
      </div>

      <p className="mono mt-5 rounded-lg bg-bg px-4 py-3 break-words whitespace-pre-wrap">{req.line}</p>

      <ol className="mt-5 grid gap-2 md:grid-cols-6">
        {gates.map((g, i) => {
          const passed = at > i || (at === i && done && !blocked);
          const here = at === i;
          const stop = here && blocked;
          return (
            <li
              key={g.id}
              className={cn(
                "relative flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors duration-300 md:min-h-32 md:flex-col md:items-start md:justify-between",
                stop ? "border-alert bg-alert/15" : here ? "border-signal bg-signal/10" : passed ? "border-data" : "border-line",
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-current" aria-hidden="true">
                {stop ? <X className="size-4 text-alert" /> : passed ? <Check className="size-4 text-data" /> : <span className="mono text-dim">{i + 1}</span>}
              </span>
              <span>
                <span className="block leading-tight font-semibold">{g.name}</span>
                <span className={cn("text-sm", g.where === "gateway" ? "font-medium text-pencil" : "text-dim")}>
                  {g.where === "gateway" ? "Gateway, my part" : g.where === "service" ? "Service, team" : "Database"}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite" className="mt-5 min-h-16">
        {done && at >= 0 ? (
          <p className="flex items-start gap-3">
            {blocked ? <ShieldX className="mt-0.5 size-6 shrink-0 text-data" /> : req.stop ? <X className="mt-0.5 size-6 shrink-0 text-alert" /> : <Check className="mt-0.5 size-6 shrink-0 text-data" />}
            <span>
              <strong>{blocked ? `Stopped (${req.status}).` : req.stop ? "Attack succeeded." : "Allowed (200)."}</strong> {hardened ? req.hard : req.soft}
            </span>
          </p>
        ) : (
          <p className="text-dim">{at < 0 ? "Pick a request, or send the selected one." : "Request in flight."}</p>
        )}
      </div>
      <p className="mt-2 text-sm text-dim">Simulation of the fixes documented in the hardened repository. Nothing is sent.</p>
    </div>
  );
}
