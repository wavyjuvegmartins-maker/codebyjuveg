import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero/hero";
import { Work } from "@/components/sections/work";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  );
}
