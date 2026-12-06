import { Constellation } from "@/components/ui/ConstellationLazy";
import { groups, projectLabels, techs } from "@/data/stack";

export function Stack() {
  return (
    <section id="stack" className="py-20 md:py-28" aria-labelledby="stack-title">
      <div className="wrap">
        <h2 id="stack-title" className="h-section">
          Tools, tied to the work that used them
        </h2>
        <p className="mt-4 hidden text-lg text-dim lg:block">Hover a technology or project to trace it. Drag anything.</p>

        <div className="veil mt-8 hidden overflow-hidden lg:block">
          <Constellation />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:sr-only">
          {groups.map((g) => (
            <div key={g} className="veil p-5">
              <h3 className="text-lg font-bold">{g}</h3>
              <ul className="mt-2 divide-y divide-line">
                {techs
                  .filter((t) => t.group === g)
                  .map((t) => (
                    <li key={t.name} className="py-2">
                      <span className="font-semibold">{t.name}</span>
                      <span className="block text-sm text-dim">{t.used.map((u) => projectLabels[u]).join(", ")}</span>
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
