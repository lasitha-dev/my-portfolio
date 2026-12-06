"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const roles = {
  Backend: { skills: ["Java", "Spring Boot", "PostgreSQL"], gap: "Kafka", q: ["Design an idempotent payment endpoint", "When would you index a nullable column?"] },
  Frontend: { skills: ["React", "TypeScript", "CSS"], gap: "Testing", q: ["Explain how a list key affects state", "Make this table usable on a phone"] },
  Data: { skills: ["Python", "SQL", "pandas"], gap: "Statistics", q: ["Find the bias in this sample", "Rewrite this query as a window function"] },
};
type Role = keyof typeof roles;

const agents = [
  { name: "Profile Parser", tool: "ResumeReaderTool", mine: false },
  { name: "Market Scout", tool: "SalaryBenchmarkTool", mine: false },
  { name: "Tech Evaluator", tool: "QuestionBankTool", mine: true },
  { name: "Recruitment Lead", tool: "ReportGeneratorTool", mine: false },
];

const writes = (r: Role): [string, string][] => [
  ["profile.skills", JSON.stringify(roles[r].skills)],
  ["market.benchmark", '"loaded"'],
  ["assessment.questions", JSON.stringify(roles[r].q, null, 2)],
  ["report.summary", `"Strong on ${roles[r].skills[0]}. Probe ${roles[r].gap}."`],
];

export default function SwarmLab() {
  const [role, setRole] = useState<Role>("Backend");
  const [step, setStep] = useState(0); // agents finished
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  const clear = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => clear, []);

  const run = (r: Role) => {
    clear();
    setRole(r);
    setStep(0);
    setRunning(true);
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= agents.length) {
        clear();
        setRunning(false);
      }
    }, 950);
  };

  return (
    <div className="p-5 md:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sample candidate">
          {(Object.keys(roles) as Role[]).map((r) => (
            <button key={r} type="button" className="chip" aria-pressed={role === r} onClick={() => run(r)}>
              {r} candidate
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-main md:ml-auto" onClick={() => run(role)}>
          {step >= agents.length ? "Run again" : "Run the swarm"}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <ol className="relative space-y-2">
          {agents.map((a, i) => {
            const active = running && step === i;
            const done = step > i;
            return (
              <li key={a.name} className={cn("flex min-h-18 items-center gap-4 rounded-xl border px-4 py-3 transition-colors duration-300", active ? "border-signal bg-signal/10" : done ? "border-data" : "border-line")}>
                <span className="relative grid size-8 shrink-0 place-items-center rounded-full border-2 border-current" aria-hidden="true">
                  {done ? <Check className="size-4 text-data" /> : <span className="mono">{i + 1}</span>}
                  {active && <span className="absolute inset-0 animate-ping rounded-full border-2 border-signal" />}
                </span>
                <span className="min-w-0">
                  <span className="block leading-tight font-semibold">
                    {a.name}
                    {a.mine && <span className="ml-2 text-sm font-medium text-signal">my agent</span>}
                  </span>
                  <span className="mono break-all text-dim">{a.tool}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="rounded-xl bg-bg p-4">
          <p className="text-sm font-medium text-dim">Shared state</p>
          <div aria-live="polite" className="mono mt-3 min-h-72 space-y-3">
            <p>role: &quot;{role}&quot;</p>
            {writes(role)
              .slice(0, step)
              .map(([k, v]) => (
                <p key={k} className="enter whitespace-pre-wrap" style={{ "--d": "0s" } as React.CSSProperties}>
                  <span className="text-signal">{k}</span>: {v}
                </p>
              ))}
            {running && <p className="text-dim">{agents[Math.min(step, 3)].name} is working</p>}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-dim">Scripted replay with made-up candidates. The real system runs local models through Ollama.</p>
    </div>
  );
}
