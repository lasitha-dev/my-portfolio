import { ArrowDown, FileDown, Mail } from "lucide-react";
import { IslandDrawing } from "@/components/draw/diagrams";
import { Nameplate } from "@/components/type/Nameplate";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" className="pt-20 md:pt-24">
      <div className="wrap">
        <Nameplate first={profile.first} last={profile.last} />

        <div className="mt-6 border-t-[1.5px] border-fg md:mt-8">
          <div className="grid gap-x-12 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
            <div className="pt-6 md:pt-10">
              <p className="enter max-w-[18ch] text-[clamp(1.75rem,3.6vw,3.2rem)] leading-[1.05] font-bold tracking-[-0.015em]" style={delay(0.35)}>
                {profile.headline}
              </p>
              <p className="enter prose-lg mt-5 max-w-[46ch] text-dim" style={delay(0.45)}>
                {profile.intro}
              </p>
              <div className="enter mt-7 flex flex-wrap items-center gap-3" style={delay(0.55)}>
                <a href="#work" className="btn btn-main">
                  See the work <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a href={profile.cv} download className="btn">
                  <FileDown className="size-4" aria-hidden="true" /> Download CV
                </a>
                <span className="flex">
                  {[
                    { href: profile.github, label: "GitHub", Icon: GithubIcon },
                    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
                  ].map(({ href, label, Icon }) => (
                    <a key={label} href={href} aria-label={label} className="grid size-12 place-items-center transition-colors hover:text-signal" {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                      <Icon className="size-5" aria-hidden="true" />
                    </a>
                  ))}
                </span>
              </div>
            </div>
            <div className="grid-paper mt-10 border-line md:mt-0 md:border-l">
              <IslandDrawing className="mx-auto h-[30rem] p-6 md:h-[38rem]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
