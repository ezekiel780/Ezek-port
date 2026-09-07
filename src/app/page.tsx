import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main id="top" className="container mx-auto max-w-6xl px-4">
        <Hero />
        <Experience />
        <Education />
        <Contact />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
