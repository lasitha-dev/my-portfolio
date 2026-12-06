"use client";

import { useState } from "react";
import { Check, Copy, FileDown, Phone } from "lucide-react";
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

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-deck pt-20 md:pt-28">
      <div className="wrap">
        <h2 id="contact-title" className="h-section">
          Have a system that needs building?
        </h2>
        <p className="mt-3 max-w-[60ch] text-lg text-dim">I&apos;m interested in full-stack, backend and data or AI engineering roles. Email is the fastest way to reach me.</p>
        <p className="mt-6">
          <a className="link inline-block py-2 font-label text-[clamp(1.15rem,3.4vw,2.4rem)] font-bold break-all" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button type="button" onClick={copy} className="btn btn-main">
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
          </button>
          <a href={profile.phoneHref} className="btn">
            <Phone className="size-4" aria-hidden="true" /> {profile.phone}
          </a>
          <a href={profile.cv} download className="btn">
            <FileDown className="size-4" aria-hidden="true" /> CV
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
            <GithubIcon className="size-4" aria-hidden="true" /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
            <LinkedinIcon className="size-4" aria-hidden="true" /> LinkedIn
          </a>
        </div>
        <footer className="mt-20 border-t border-line py-7 text-dim">
          {profile.name}. Built with Next.js and TypeScript. Set in IBM Plex.
        </footer>
      </div>
    </section>
  );
}
