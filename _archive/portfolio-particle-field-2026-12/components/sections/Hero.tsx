import { ArrowDown, FileDown, Mail } from "lucide-react";
import { Stage } from "@/components/field/Stage";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end pt-20 pb-10 lg:justify-center lg:pb-16">
      <Stage shape="island" fallback className="mx-auto h-[38svh] w-full lg:absolute lg:inset-y-0 lg:right-[max(0rem,calc(50vw-44rem))] lg:h-auto lg:w-[46%] lg:py-[9vh]" />

      <div className="wrap relative">
        <h1 className="text-[clamp(1.95rem,9.2vw,3.6rem)] leading-[0.98] font-extrabold tracking-[-0.03em] [font-stretch:112%] md:text-[clamp(3.6rem,7.5vw,6.7rem)]">
          <span className="name-line">
            <span style={delay(0.1)}>{profile.first}</span>
          </span>
          <span className="name-line">
            <span style={delay(0.22)}>{profile.last}</span>
          </span>
        </h1>

        <div className="max-w-xl">
          <p className="enter mt-5 font-display text-xl leading-snug font-semibold text-signal md:text-2xl" style={delay(0.6)}>
            {profile.headline}
          </p>
          <p className="enter mt-3 text-fg/90 md:text-lg" style={delay(0.72)}>
            {profile.intro}
          </p>

          <div className="enter mt-7 flex flex-wrap items-center gap-3" style={delay(0.86)}>
            <a href="#work" className="btn btn-main">
              See the work <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href={profile.cv} download className="btn">
              <FileDown className="size-4" aria-hidden="true" /> Download CV
            </a>
            <span className="flex gap-1">
              {[
                { href: profile.github, label: "GitHub", Icon: GithubIcon },
                { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} aria-label={label} className="grid size-12 place-items-center rounded-full transition-colors hover:text-signal" {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
