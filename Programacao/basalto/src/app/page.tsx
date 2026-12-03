import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Stats } from "@/components/Stats";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { ZoomReveal } from "@/components/ZoomReveal";
import { Services } from "@/components/Services";
import { Testimonial } from "@/components/Testimonial";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Stats />
        <Projects />
        <Process />
        <ZoomReveal />
        <Services />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
