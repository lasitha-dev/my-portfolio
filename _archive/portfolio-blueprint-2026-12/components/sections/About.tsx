import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="grid gap-10 border-t-[1.5px] border-fg py-14 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 md:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/portrait.webp" width={528} height={660} alt="Lasitha Athulathmudali in a dark suit" className="w-40 border-[1.5px] border-fg md:w-56" loading="lazy" />
          <div>
            <h2 id="about-title" className="h-section">
              From the field record to the running system
            </h2>
            <div className="prose-lg mt-6 max-w-[62ch] space-y-4">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {profile.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-b border-line py-6 pr-4 odd:border-r odd:pr-4 even:pl-5 lg:border-r lg:px-7 lg:py-9 lg:first:pl-0 lg:last:border-r-0">
              <dt className="mt-2 leading-snug text-dim">{f.label}</dt>
              <dd className="text-5xl leading-none font-extrabold tracking-tight [font-stretch:70%] md:text-7xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
