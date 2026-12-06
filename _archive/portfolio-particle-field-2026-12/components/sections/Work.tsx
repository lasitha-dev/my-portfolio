import { ArrowUpRight } from "lucide-react";
import { Stage } from "@/components/field/Stage";
import { Lab } from "@/components/labs/Lab";
import { Shots } from "@/components/ui/Shots";
import { caseStudies } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="wrap pt-8">
        <h2 id="work-title" className="h-section max-w-3xl">
          Five systems, each with a part you can operate
        </h2>
        <p className="mt-4 max-w-[60ch] text-dim md:text-lg">Every lab models a real rule or pipeline from the project. Try to break them.</p>
      </div>

      {caseStudies.map((c, i) => (
        <article key={c.id} id={c.id} className="py-16 md:py-28" aria-labelledby={`${c.id}-title`}>
          <div className="wrap">
            <div className="grid items-center gap-4 md:min-h-[72vh] md:grid-cols-2 md:gap-10">
              <Stage shape={c.shape} className={cn("h-[42svh] md:h-[62vh]", i % 2 === 0 && "md:order-2")} />
              <div>
                <p className="font-medium text-signal">
                  {c.kind}, {c.year}
                </p>
                <h3 id={`${c.id}-title`} className="h-section mt-2">
                  {c.title}
                </h3>
                <p className="mt-5 max-w-[55ch] md:text-lg">{c.problem}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology used">
                  {c.stack.map((s) => (
                    <li key={s} className="tag bg-bg">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
              <div className="veil p-6 md:p-8">
                <h4 className="font-display text-xl font-bold">My part</h4>
                <ul className="mt-3 max-w-[70ch] space-y-2">
                  {c.myPart.map((m) => (
                    <li key={m} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="veil flex flex-wrap content-center gap-2 p-5 lg:flex-col lg:justify-center lg:p-8">
                {c.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn">
                    {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lab no-print mt-4">
              <div className="border-b border-line px-5 py-4 md:px-7">
                <h4 className="font-display text-xl font-bold">{c.labTitle}</h4>
                <p className="text-dim">{c.labHint}</p>
              </div>
              <Lab id={c.lab} />
            </div>

            {c.shots ? <Shots shots={c.shots} /> : null}
          </div>
        </article>
      ))}
    </section>
  );
}
