import { About } from "@/components/About";
import { Contact } from "@/components/contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/journey";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/skills";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
    </>
  );
}