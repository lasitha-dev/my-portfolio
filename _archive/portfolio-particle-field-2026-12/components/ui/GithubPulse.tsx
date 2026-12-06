"use client";

import { useEffect, useRef, useState } from "react";
import { githubSnapshot } from "@/data/github-snapshot";
import { profile } from "@/data/profile";

const HIDDEN = new Set(["qr-vehicle-system", "lasitha-dev.github.io"]);
type Repo = { name: string; html_url: string; language: string | null; pushed_at: string; fork: boolean };

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function GithubPulse() {
  const ref = useRef<HTMLDivElement>(null);
  const [data, setData] = useState(githubSnapshot);

  // Refreshes once, when the panel is near the screen. Any failure keeps the snapshot.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        try {
          const r = await fetch("https://api.github.com/users/lasitha-dev/repos?per_page=100&sort=pushed");
          if (!r.ok) return;
          const repos: Repo[] = await r.json();
          const langs: Record<string, number> = {};
          for (const x of repos) if (!x.fork && x.language) langs[x.language] = (langs[x.language] ?? 0) + 1;
          setData({
            ...githubSnapshot,
            publicRepos: repos.length,
            takenOn: new Date().toISOString().slice(0, 10),
            languages: Object.entries(langs).sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ name, repos: n })),
            recent: repos.filter((x) => !HIDDEN.has(x.name)).slice(0, 6).map((x) => ({ name: x.name, url: x.html_url, language: x.language, pushed: x.pushed_at.slice(0, 10) })),
          });
        } catch {
          // Offline or rate limited: the snapshot stays.
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const max = Math.max(...data.languages.map((l) => l.repos));

  return (
    <div ref={ref} className="veil mt-4 grid gap-10 p-6 md:p-10 lg:grid-cols-2">
      <div>
        <h3 className="text-2xl font-bold">On GitHub since {data.since}</h3>
        <p className="mt-1 text-dim">
          {data.publicRepos} public repositories, counted by main language on {day(data.takenOn)}.
        </p>
        <ul className="mt-6 space-y-3">
          {data.languages.map((l) => (
            <li key={l.name} className="grid grid-cols-[8.5rem_1fr_1.5rem] items-center gap-3">
              <span className="text-sm">{l.name}</span>
              <span className="h-2.5 rounded-full bg-line/50">
                <span className="block h-full rounded-full bg-data transition-[width] duration-700" style={{ width: `${(l.repos / max) * 100}%` }} />
              </span>
              <span className="mono text-right">{l.repos}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-bold">Latest pushes</h3>
        <ul className="mt-4 divide-y divide-line">
          {data.recent.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noreferrer" className="group flex min-h-12 flex-wrap items-center justify-between gap-x-4 py-2">
                <span className="font-medium break-all transition-colors group-hover:text-signal">{r.name}</span>
                <span className="text-sm text-dim">
                  {r.language ? `${r.language}, ` : ""}
                  {day(r.pushed)}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.github} target="_blank" rel="noreferrer" className="link mt-4 inline-block py-2 font-medium">
          All repositories
        </a>
      </div>
    </div>
  );
}
