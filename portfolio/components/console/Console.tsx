"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { kinds, systemById, systems, type System } from "@/data/systems";
import { cn } from "@/lib/utils";
import { onOpenSystem } from "@/lib/bus";
import { Canvas } from "./Canvas";
import { Splitter } from "./Splitter";

const featured = systems.filter((s) => s.featured);
const others = systems.filter((s) => !s.featured);

const motionQuery = "(prefers-reduced-motion: reduce)";
const useCalm = () =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(motionQuery);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

export function Console() {
  const calm = useCalm();
  const [id, setId] = useState(systems[0].id);
  const [picked, setPicked] = useState<string | null>(null);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [left, setLeft] = useState(204);
  const [right, setRight] = useState(296);
  const [bottom, setBottom] = useState(186);
  const log = useRef<HTMLOListElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const sys = systemById.get(id)!;

  const open = useCallback((next: string, scroll?: boolean) => {
    if (!systemById.has(next)) return;
    setId(next);
    setPicked(null);
    const still = window.matchMedia(motionQuery).matches;
    setStep(still ? -1 : 0);
    setPlaying(!still);
    history.replaceState(null, "", `#${next}`);
    if (scroll) root.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
  }, []);

  // Opens the system named in the address, then plays its request path once.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const named = window.location.hash.slice(1);
      if (systemById.has(named)) open(named, true);
      else if (!window.matchMedia(motionQuery).matches) {
        setStep(0);
        setPlaying(true);
      }
    }, 900);
    const off = onOpenSystem((s) => open(s, true));
    return () => {
      window.clearTimeout(t);
      off();
    };
  }, [open]);

  const advance = useCallback(() => {
    setStep((s) => {
      if (s + 1 < sys.flow.length) return s + 1;
      setPlaying(false);
      return s;
    });
  }, [sys]);

  // Keep the active line visible inside the log without moving the page.
  useEffect(() => {
    const ol = log.current;
    const li = ol?.children[step] as HTMLElement | undefined;
    if (!ol || !li || ol.scrollHeight <= ol.clientHeight) return;
    ol.scrollTo({ top: li.offsetTop - ol.clientHeight / 2 + li.offsetHeight / 2, behavior: calm ? "auto" : "smooth" });
  }, [step, calm]);

  const play = () => {
    if (playing) return setPlaying(false);
    if (step < 0 || step >= sys.flow.length - 1) setStep(0);
    setPlaying(true);
  };
  const jump = (n: number) => {
    setPlaying(false);
    setStep(Math.min(sys.flow.length - 1, Math.max(0, n)));
  };

  const part = picked ? sys.parts.find((p) => p.id === picked) : undefined;

  return (
    <div
      ref={root}
      className="console border-y border-line bg-deck xl:h-[calc(100svh-var(--band))] xl:min-h-[38rem]"
      style={{ "--left": `${left}px`, "--right": `${right}px`, "--bottom": `${bottom}px` } as React.CSSProperties}
    >
      {/* Systems */}
      <nav aria-label="Systems" className="c-list min-h-0 border-line xl:overflow-y-auto xl:border-r">
        <label className="block p-4 xl:hidden">
          <span className="font-label font-semibold">Choose a system</span>
          <select value={id} onChange={(e) => open(e.target.value)} className="mt-1.5 h-12 w-full border border-line bg-raised px-3 text-base">
            {systems.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <div className="hidden xl:block">
          <List title="Main systems" items={featured} current={id} onOpen={open} />
          <List title="More systems" items={others} current={id} onOpen={open} />
        </div>
      </nav>
      <Splitter className="c-s1" label="Resize systems panel" axis="x" value={left} min={180} max={360} onChange={setLeft} />

      {/* Architecture */}
      <section aria-labelledby="system-title" className="c-main flex min-h-0 min-w-0 flex-col">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-4 py-3">
          <h2 id="system-title" className="font-label text-xl font-bold md:text-2xl">
            {sys.title}
          </h2>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 font-label text-sm text-dim" aria-label="Legend">
            {kinds
              .filter((k) => sys.parts.some((p) => p.kind === k.id))
              .map((k) => (
                <li key={k.id} className="flex items-center gap-1.5">
                  <span className="h-3.5 w-1.5" style={{ background: `var(--k-${k.id})` }} aria-hidden="true" />
                  {k.label}
                </li>
              ))}
            {sys.parts.some((p) => p.mine) ? (
              <li className="flex items-center gap-1.5 font-semibold text-mine">
                <span className="border-t-[12px] border-l-[12px] border-t-mine border-l-transparent" aria-hidden="true" /> My part
              </li>
            ) : null}
          </ul>
        </div>
        <Canvas sys={sys} picked={picked} onPick={setPicked} step={step} playing={playing} calm={calm} onHopEnd={advance} />
      </section>
      <Splitter className="c-s2" label="Resize details panel" axis="x" value={right} min={270} max={480} invert onChange={setRight} />

      {/* Details */}
      <aside aria-label="Details" className="c-side min-h-0 border-t border-line p-4 md:max-xl:px-8 md:max-xl:py-7 xl:overflow-y-auto xl:border-t-0 xl:border-l xl:p-5">
        {part ? (
          <div key={part.id} className="swap">
            <p className="font-label text-sm font-semibold" style={{ color: `var(--k-${part.kind})` }}>
              {kinds.find((k) => k.id === part.kind)!.label}
            </p>
            <h3 className="mt-0.5 font-label text-2xl leading-tight font-bold">{part.label}</h3>
            <p className="font-mono text-sm text-dim">{part.tech}</p>
            {part.mine ? <p className="mt-3 border-l-4 border-mine pl-3 font-semibold text-mine">My part</p> : null}
            <p className="mt-4">{part.note}</p>
            <h4 className="mt-6 font-label font-semibold">Connected to</h4>
            <ul className="mt-1">
              {sys.edges
                .filter(([a, b]) => a === part.id || b === part.id)
                .map(([a, b]) => {
                  const o = sys.parts.find((p) => p.id === (a === part.id ? b : a))!;
                  return (
                    <li key={o.id}>
                      <button type="button" onClick={() => setPicked(o.id)} className="flex min-h-11 w-full items-center gap-3 border-b border-line text-left hover:text-sel">
                        <span className="h-4 w-1.5 shrink-0" style={{ background: `var(--k-${o.kind})` }} aria-hidden="true" />
                        {o.label}
                        <span className="ml-auto text-sm text-dim">{o.tech}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
            <button type="button" className="btn mt-5" onClick={() => setPicked(null)}>
              Back to the system
            </button>
          </div>
        ) : (
          <div key={sys.id} className="swap">
            <p className="font-label font-semibold text-dim">
              {sys.kind}, {sys.year}
            </p>
            <p className="mt-2 text-[1.0625rem] leading-relaxed">{sys.summary}</p>
            <h3 className="mt-5 font-label text-lg font-bold text-mine">My part</h3>
            <ul className="mt-1.5 space-y-2">
              {sys.myPart.map((m) => (
                <li key={m} className="border-l-4 border-mine pl-3">
                  {m}
                </li>
              ))}
            </ul>
            <h3 className="mt-5 font-label text-lg font-bold">Built with</h3>
            <p className="mt-1 text-dim">{sys.stack.join(", ")}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {sys.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn">
                  {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ))}
              {sys.id === "adrs-research" ? (
                <a href="#research" className="btn">
                  See the screens
                </a>
              ) : null}
            </div>
          </div>
        )}
      </aside>
      <Splitter className="c-s3" label="Resize trace panel" axis="y" value={bottom} min={120} max={340} invert onChange={setBottom} />

      {/* Trace */}
      <section aria-label="Request path" className="c-trace flex min-h-0 flex-col border-t border-line xl:border-t-0">
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2">
          <button type="button" className="btn btn-main" onClick={play} aria-label={playing ? "Pause the request path" : "Play the request path"}>
            {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" className="btn btn-icon" onClick={() => jump(step - 1)} disabled={step <= 0} aria-label="Previous step">
            <SkipBack className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className="btn btn-icon" onClick={() => jump(step + 1)} disabled={step >= sys.flow.length - 1} aria-label="Next step">
            <SkipForward className="size-4" aria-hidden="true" />
          </button>
          <p className="ml-1 font-label font-semibold">{sys.flowName}</p>
          <p className="ml-auto font-mono text-sm text-dim" aria-hidden="true">
            {Math.max(0, step + 1)}/{sys.flow.length}
          </p>
        </div>
        <ol ref={log} className="relative min-h-0 flex-1 xl:overflow-y-auto">
          {sys.flow.map((f, i) => (
            <li key={i}>
              <button
                type="button"
                aria-current={i === step ? "step" : undefined}
                onClick={() => jump(i)}
                className={cn("grid w-full grid-cols-[2rem_1fr] gap-x-2 px-4 py-2.5 text-left transition-colors md:grid-cols-[2rem_17rem_1fr] md:py-2", i === step ? "bg-fg text-deck" : "hover:bg-raised")}
              >
                <span className="font-mono text-sm leading-6">{i + 1}</span>
                <span className="font-label leading-6 font-semibold">
                  {sys.parts.find((p) => p.id === f.from)!.label} <span aria-hidden="true">→</span>
                  <span className="sr-only">to</span> {sys.parts.find((p) => p.id === f.to)!.label}
                </span>
                <span className="col-start-2 leading-6 md:col-start-3">{f.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function List({ title, items, current, onOpen }: { title: string; items: System[]; current: string; onOpen: (id: string) => void }) {
  return (
    <>
      <h2 className="px-4 pt-4 pb-1 font-label text-sm font-semibold text-dim">{title}</h2>
      <ul>
        {items.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              aria-current={s.id === current ? "true" : undefined}
              onClick={() => onOpen(s.id)}
              className={cn("flex min-h-11 w-full items-center gap-2.5 px-4 text-left font-label font-medium transition-colors", s.id === current ? "bg-fg text-deck" : "hover:bg-raised")}
            >
              {s.short}
              <span className="ml-auto flex gap-0.5" aria-hidden="true">
                {s.parts.slice(0, 12).map((p) => (
                  <span key={p.id} className="h-3 w-[3px]" style={{ background: s.id === current ? "currentColor" : `var(--k-${p.kind})` }} />
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
