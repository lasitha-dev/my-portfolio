import { ArrowUpRight } from "lucide-react";
import { GithubPulse } from "@/components/ui/GithubPulse";
import { publication, timeline } from "@/data/timeline";

const row = "grid gap-x-12 gap-y-3 border-b border-line py-10 md:grid-cols-[16rem_1fr] md:py-14";

export function Path() {
  return (
    <section id="path" className="pt-28 md:pt-44" aria-labelledby="path-title">
      <div className="wrap">
        <h2 id="path-title" className="h-section">
          Experience, study, publication
        </h2>

        <div className="mt-8 border-t-[1.5px] border-fg">
          {timeline.map((t) => (
            <article key={t.title} className={row}>
              <p className="text-dim">
                <span className="block text-lg font-bold text-fg">{t.kind}</span>
                {t.when}
              </p>
              <div>
                <h3 className="text-2xl leading-tight font-bold md:text-4xl">{t.title}</h3>
                <p className="prose-lg mt-1 text-dim">{t.place}</p>
                <ul className="prose-lg mt-4 max-w-[60ch] space-y-1.5">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <article className={row}>
            <p className="text-dim">
              <span className="block text-lg font-bold text-fg">Publication</span>
              2026
            </p>
            <div>
              <h3 className="max-w-4xl text-2xl leading-tight font-bold md:text-4xl">{publication.title}</h3>
              <p className="prose-lg mt-3">{publication.authors}</p>
              <p className="prose-lg max-w-[60ch] text-dim">
                {publication.venue}. {publication.detail}
              </p>
              <a href={publication.href} target="_blank" rel="noreferrer" className="btn mt-6">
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
