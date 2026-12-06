import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

/** Slim band above the console, so the architecture is on screen straight away. */
export function Intro() {
  return (
    <section id="top" aria-label="Introduction" className="pt-12 xl:h-(--band)">
      <div className="flex h-full flex-col justify-center gap-x-10 gap-y-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between xl:py-0">
        <div>
          <h1 className="font-label text-[clamp(2rem,9vw,3.4rem)] leading-none font-bold tracking-[-0.02em] lg:text-[clamp(2.6rem,4.2vw,4.2rem)]">{profile.name}</h1>
          <p className="mt-2 font-label text-xl text-dim md:text-2xl">{profile.role}. {profile.headline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a href={profile.cv} download className="btn btn-main">
            <FileDown className="size-4" aria-hidden="true" /> Download CV
          </a>
          {[
            { href: profile.github, label: "GitHub", Icon: GithubIcon },
            { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a key={label} href={href} aria-label={label} className="btn btn-icon" {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
              <Icon className="size-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
