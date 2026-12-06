import { Constellation } from "@/components/ui/ConstellationLazy";
import { groups, projectLabels, techs } from "@/data/stack";

export function Stack() {
  return (
    <section id="stack" className="pt-28 md:pt-44" aria-labelledby="stack-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="stack-title" className="h-section max-w-[18ch]">
            Tools, tied to the work that used them
          </h2>
          <p className="prose-lg hidden text-dim lg:block">Hover to trace a connection. Drag anything.</p>
        </div>

        <div className="grid-paper mt-8 hidden border-[1.5px] border-fg lg:block">
          <Constellation />
        </div>

        <div className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:sr-only">
          {groups.map((g) => (
            <div key={g} className="border-t-[1.5px] border-fg pt-4 pb-8">
              <h3 className="text-xl font-bold">{g}</h3>
              <ul className="mt-2 divide-y divide-line">
                {techs
                  .filter((t) => t.group === g)
                  .map((t) => (
                    <li key={t.name} className="py-2">
                      <span className="font-semibold">{t.name}</span>
                      <span className="block text-dim">{t.used.map((u) => projectLabels[u]).join(", ")}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
