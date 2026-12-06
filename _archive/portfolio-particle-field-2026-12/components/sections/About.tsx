import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="wrap">
        <div className="veil grid gap-8 p-6 md:grid-cols-[auto_1fr] md:gap-12 md:p-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/portrait.webp" width={528} height={660} alt="Lasitha Athulathmudali in a dark suit" className="w-36 rounded-xl border border-line md:w-52" loading="lazy" />
          <div>
            <h2 className="h-section">From the field record to the running system</h2>
            <div className="mt-6 max-w-[65ch] space-y-4 md:text-lg">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line lg:grid-cols-4">
          {profile.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end bg-bg p-5 md:p-7">
              <dt className="mt-1 text-sm leading-snug text-dim md:text-base">{f.label}</dt>
              <dd className="font-display text-4xl font-extrabold [font-stretch:80%] md:text-6xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
