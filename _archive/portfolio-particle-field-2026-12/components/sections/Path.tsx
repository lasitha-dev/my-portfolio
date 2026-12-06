import { ArrowUpRight } from "lucide-react";
import { GithubPulse } from "@/components/ui/GithubPulse";
import { publication, timeline } from "@/data/timeline";

export function Path() {
  return (
    <section id="path" className="py-20 md:py-28" aria-labelledby="path-title">
      <div className="wrap">
        <h2 id="path-title" className="h-section">
          Experience, study, publication
        </h2>

        <div className="veil mt-8">
          {timeline.map((t) => (
            <article key={t.title} className="grid gap-x-10 gap-y-3 border-b border-line p-6 md:grid-cols-[14rem_1fr] md:p-10">
              <p className="text-dim">
                <span className="block font-semibold text-signal">{t.kind}</span>
                {t.when}
              </p>
              <div>
                <h3 className="text-2xl leading-tight font-bold md:text-3xl">{t.title}</h3>
                <p className="mt-1 text-dim">{t.place}</p>
                <ul className="mt-4 max-w-[65ch] space-y-1.5">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <article className="grid gap-x-10 gap-y-3 p-6 md:grid-cols-[14rem_1fr] md:p-10">
            <p className="text-dim">
              <span className="block font-semibold text-signal">Publication</span>
              2026
            </p>
            <div>
              <h3 className="max-w-3xl text-2xl leading-tight font-bold md:text-3xl">{publication.title}</h3>
              <p className="mt-3">{publication.authors}</p>
              <p className="text-dim">
                {publication.venue}. {publication.detail}
              </p>
              <a href={publication.href} target="_blank" rel="noreferrer" className="btn mt-5">
                View publication <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <GithubPulse />
      </div>
    </section>
  );
}
