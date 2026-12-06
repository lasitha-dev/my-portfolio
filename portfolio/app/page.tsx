import { Console } from "@/components/console/Console";
import { Contact } from "@/components/sections/Contact";
import { Intro } from "@/components/sections/Intro";
import { Path } from "@/components/sections/Path";
import { Research } from "@/components/sections/Research";
import { Theory } from "@/components/sections/Theory";
import { Header } from "@/components/ui/Header";
import { systems } from "@/data/systems";

export default function Home() {
  return (
    <>
      <a href="#systems" className="btn btn-main fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">
        Skip to the systems
      </a>
      <Header />
      <main>
        <Intro />
        <section id="systems" aria-label="System architectures" className="scroll-mt-12">
          <Console />
          <noscript>
            <ul className="wrap py-8">
              {systems.map((s) => (
                <li key={s.id} className="py-3">
                  <strong>{s.title}.</strong> {s.summary} <a href={s.links[0].href}>{s.links[0].label}</a>
                </li>
              ))}
            </ul>
          </noscript>
        </section>
        <Research />
        <Theory />
        <Path />
        <Contact />
      </main>
    </>
  );
}
