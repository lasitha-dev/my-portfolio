import { ArrowUpRight } from "lucide-react";
import { Shots } from "@/components/ui/Shots";
import { profile } from "@/data/profile";
import { shots } from "@/data/research";

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h2 id="research-title" className="h-section">
              The research, on screen
            </h2>
            <p className="mt-3 max-w-[62ch] text-lg text-dim">AI framework for livestock health monitoring, final-year research by a team of four. I led Smart Diagnostics. The full cascade still needs clinical validation.</p>
          </div>
          <a href={profile.research} target="_blank" rel="noreferrer" className="btn">
            Research showcase <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <Shots shots={shots} />
      </div>
    </section>
  );
}
