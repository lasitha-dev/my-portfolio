import { Field } from "@/components/field/Field";
import { About } from "@/components/sections/About";
import { Builds } from "@/components/sections/Builds";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Path } from "@/components/sections/Path";
import { Stack } from "@/components/sections/Stack";
import { Work } from "@/components/sections/Work";
import { Header } from "@/components/ui/Header";
import { Rail } from "@/components/ui/Rail";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <>
      <a href="#work" className="btn btn-main fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
        Skip to work
      </a>
      <SmoothScroll />
      <Field />
      <Header />
      <Rail />
      <main className="relative z-10">
        <Hero />
        <About />
        <Work />
        <Builds />
        <Stack />
        <Path />
        <Contact />
      </main>
    </>
  );
}
