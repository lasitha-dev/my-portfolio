"use client";

import { useState } from "react";
import { Check, Copy, FileDown, Phone } from "lucide-react";
import { Stretch } from "@/components/type/Stretch";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const title = "Have a system that needs building?";
const narrow = ["Have a system", "that needs", "building?"];
const field = "mt-1.5 w-full border-[1.5px] border-line bg-panel px-4 text-base focus:border-fg";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(String(f.get("message")));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="pt-28 md:pt-48" aria-labelledby="contact-title">
      <div className="wrap">
        <Stretch as="h2" id="contact-title" text={title} narrow={narrow} label="Email is the fastest way to reach me" />

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="prose-lg max-w-[44ch]">I&apos;m interested in full-stack, backend and data or AI engineering roles.</p>
            <p className="mt-6">
              <a className="link inline-block py-2 text-[clamp(1.05rem,2.2vw,1.75rem)] font-bold break-all [font-stretch:84%]" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={copy} className="btn btn-main">
                {copied ? <Check className="size-4 shrink-0" aria-hidden="true" /> : <Copy className="size-4 shrink-0" aria-hidden="true" />}
                <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
              </button>
              <a href={profile.phoneHref} className="btn">
                <Phone className="size-4" aria-hidden="true" /> {profile.phone}
              </a>
              <a href={profile.cv} download className="btn">
                <FileDown className="size-4" aria-hidden="true" /> CV
              </a>
            </div>
          </div>

          <form onSubmit={submit} className="no-print space-y-5" aria-label="Draft an email">
            <label className="block font-semibold">
              Your name
              <input name="name" required autoComplete="name" className={`${field} h-12`} />
            </label>
            <label className="block font-semibold">
              Message
              <textarea name="message" required rows={6} className={`${field} py-3`} />
            </label>
            <button type="submit" className="btn btn-main w-full sm:w-auto">
              Open in my mail app
            </button>
            <p className="text-sm text-dim">Nothing is sent or stored by this site. It opens a ready-to-send draft in your own mail app.</p>
          </form>
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-fg py-8 text-dim">
          <p className="max-w-xl">{profile.name}. Set in Archivo and Newsreader, drawn in SVG, built with Next.js and TypeScript. Map: Natural Earth.</p>
          <div className="flex">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-12 place-items-center hover:text-signal">
              <GithubIcon className="size-5" aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-12 place-items-center hover:text-signal">
              <LinkedinIcon className="size-5" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
