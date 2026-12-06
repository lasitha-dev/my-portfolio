import { caseStudies } from "@/data/projects";

/** The contents page: every project, at reading-from-across-the-room size. */
export function Contents() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-20 md:pt-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="work-title" className="h-section max-w-[16ch]">
            Five systems you can take apart
          </h2>
          <p className="prose-lg max-w-[36ch] text-dim">
            Each has a drawing and a working model. <span className="font-semibold text-pencil">Pencil marks</span> what I built or led.
          </p>
        </div>

        <ol className="mt-10 border-t-[1.5px] border-fg md:mt-14">
          {caseStudies.map((c, i) => (
            <li key={c.id} className="border-b border-line">
              <a href={`#${c.id}`} className="group relative grid grid-cols-[2.6rem_1fr] items-baseline gap-x-3 py-5 md:grid-cols-[5rem_1fr_auto] md:py-6">
                <span className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 origin-bottom scale-y-0 bg-fg transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" aria-hidden="true" />
                <span className="relative font-semibold text-dim tabular-nums transition-colors group-hover:text-bg group-focus-visible:text-bg">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative text-[clamp(1.4rem,4.2vw,3.6rem)] leading-none font-extrabold tracking-[-0.01em] [word-spacing:0.08em] transition-[font-stretch,color] duration-500 ease-out [font-stretch:76%] group-hover:text-bg group-hover:[font-stretch:104%] group-focus-visible:text-bg">{c.title}</span>
                <span className="relative col-start-2 mt-1 text-dim transition-colors group-hover:text-bg group-focus-visible:text-bg md:col-start-3 md:mt-0">
                  {c.labTitle}, {c.year}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
