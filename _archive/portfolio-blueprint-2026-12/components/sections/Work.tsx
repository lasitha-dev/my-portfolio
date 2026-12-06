import { ArrowUpRight } from "lucide-react";
import { Diagram } from "@/components/draw/diagrams";
import { Lab } from "@/components/labs/Lab";
import { Stretch } from "@/components/type/Stretch";
import { Shots } from "@/components/ui/Shots";
import { caseStudies } from "@/data/projects";

export function Work() {
  return (
    <div>
      {caseStudies.map((c) => (
        <article key={c.id} id={c.id} className="pt-24 md:pt-40" aria-labelledby={`${c.id}-title`}>
          <div className="wrap">
            <Stretch id={`${c.id}-title`} text={c.title} narrow={c.narrow} label={`${c.kind}, ${c.year}`} />

            <div data-track className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
              <div className="lg:min-h-[120vh]">
                <div className="grid-paper border border-line px-2 py-5 md:p-9 lg:sticky lg:top-20">
                  <div className="mx-auto max-w-[42rem] lg:max-w-[calc((100vh-10rem)*1.083)]">
                    <Diagram id={c.diagram} />
                  </div>
                </div>
              </div>

              <div className="lg:flex lg:flex-col lg:justify-between lg:gap-24 lg:py-[16vh]">
                <p className="text-[clamp(1.35rem,2.1vw,2rem)] leading-[1.25] font-medium">{c.problem}</p>

                <div className="mt-10 lg:mt-0">
                  <h4 className="text-xl font-bold text-pencil">My part</h4>
                  <ul className="prose-lg mt-3 space-y-3">
                    {c.myPart.map((m) => (
                      <li key={m} className="border-l-2 border-pencil pl-4">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 lg:mt-0">
                  <h4 className="text-xl font-bold">Built with</h4>
                  <p className="prose-lg mt-2 text-dim">{c.stack.join(", ")}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {c.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn">
                        {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lab no-print mt-12 md:mt-16">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 border-b-[1.5px] border-fg px-5 py-4 md:px-7">
                <h4 className="text-xl font-bold md:text-2xl">{c.labTitle}</h4>
                <p className="text-dim">{c.labHint}</p>
              </div>
              <Lab id={c.lab} />
            </div>

            {c.shots ? <Shots shots={c.shots} /> : null}
          </div>
        </article>
      ))}
    </div>
  );
}
