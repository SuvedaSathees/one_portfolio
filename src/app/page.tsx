import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollSequence from "@/components/ScrollSequence";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <ScrollSequence />
      <main className="relative z-10 min-h-screen font-sans selection:bg-blue-500/30">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Contact />

        <footer className="border-t border-white/[0.08] bg-[#0B0B0B]/90 px-6 py-10 text-center backdrop-blur-sm">
          <p className="text-xs tracking-wide text-white/35">
            © {new Date().getFullYear()} Srimun S S
          </p>
        </footer>
      </main>
    </>
  );
}
