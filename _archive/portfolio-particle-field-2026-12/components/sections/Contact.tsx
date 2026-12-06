"use client";

import { useState } from "react";
import { Check, Copy, FileDown, Phone } from "lucide-react";
import { Stage } from "@/components/field/Stage";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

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
    <section id="contact" className="pt-20 md:pt-28" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="grid items-center gap-8 lg:min-h-[70vh] lg:grid-cols-2 lg:gap-14">
          <div>
            <Stage shape="initials" className="h-[32svh] lg:h-[40vh]" />
            <h2 id="contact-title" className="h-section mt-4">
              Have a system that needs building?
            </h2>
            <p className="mt-4 max-w-[52ch] text-dim md:text-lg">I&apos;m interested in full-stack, backend and data or AI engineering roles. Email is the fastest way to reach me.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={copy} className="btn btn-main max-w-full">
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
            <p className="mt-4">
              <a className="link inline-block py-2.5 break-all" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
          </div>

          <form onSubmit={submit} className="lab no-print space-y-5 p-6 md:p-9">
            <h3 className="text-2xl font-bold">Draft an email</h3>
            <label className="block font-medium">
              Your name
              <input name="name" required autoComplete="name" className="mt-1.5 h-12 w-full rounded-lg border border-line bg-bg px-4 text-base" />
            </label>
            <label className="block font-medium">
              Message
              <textarea name="message" required rows={6} className="mt-1.5 w-full rounded-lg border border-line bg-bg px-4 py-3 text-base" />
            </label>
            <button type="submit" className="btn btn-main w-full sm:w-auto">
              Open in my mail app
            </button>
            <p className="text-sm text-dim">Nothing is sent or stored by this site. It opens a ready-to-send draft in your own mail app.</p>
          </form>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-dim">
          <p className="max-w-xl">
            {profile.name}. Built with Next.js, TypeScript and a hand-written WebGL2 particle renderer. Map: Natural Earth.
          </p>
          <div className="flex gap-1">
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
