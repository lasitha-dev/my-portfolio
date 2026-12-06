import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { publication, timeline } from "@/data/timeline";

export function Path() {
  return (
    <section id="path" aria-labelledby="path-title" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/portrait.webp" width={528} height={660} alt="Lasitha Athulathmudali in a dark suit" className="w-36 border border-line md:w-48" loading="lazy" />
          <div>
            <h2 id="path-title" className="h-section">
              Experience, study, publication
            </h2>
            <p className="mt-4 max-w-[68ch] text-lg leading-relaxed">{profile.bio[0]}</p>
          </div>
        </div>

        <div className="mt-12 grid border-t border-line lg:grid-cols-3">
          {timeline.map((t) => (
            <article key={t.title} className="border-b border-line py-7 lg:border-r lg:border-b-0 lg:pr-8 lg:not-first:pl-8">
              <p className="font-label font-semibold text-dim">
                {t.kind}, {t.when.toLowerCase()}
              </p>
              <h3 className="mt-1 font-label text-2xl leading-tight font-bold">{t.title}</h3>
              <p className="mt-1 text-dim">{t.place}</p>
              <ul className="mt-4 space-y-2">
                {t.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="py-7 lg:pl-8">
            <p className="font-label font-semibold text-dim">Publication, 2026</p>
            <h3 className="mt-1 font-label text-2xl leading-tight font-bold">{publication.title}</h3>
            <p className="mt-1 text-dim">{publication.authors}</p>
            <p className="mt-4">
              {publication.venue}. {publication.detail}
            </p>
            <a href={publication.href} target="_blank" rel="noreferrer" className="btn mt-5">
              View publication <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
