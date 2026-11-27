import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import AIChatButton from "@/components/AIChatButton"; // <-- Yahan change kiya hai

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] selection:bg-[var(--primary)] selection:text-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-28">
        <Navbar />
        <Hero />
        <Projects />
        <Skills />
        <ContactCTA />
        <Footer />
      </div>
      <AIChatButton /> {/* <-- Yahan bhi change kiya hai */}
    </div>
  );
}