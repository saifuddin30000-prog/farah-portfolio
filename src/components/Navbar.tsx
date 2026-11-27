import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-[#14090c]/80 backdrop-blur-md border border-[var(--border-color)] px-6 py-4 rounded-full sticky top-6 z-50">
      <div className="flex items-center gap-2 font-serif text-xl tracking-wide">
        <div className="text-[var(--primary)] font-bold">{`</>`}</div>
        {portfolioData.name}
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-muted)]">
        {/* Yahan <a> tag use kiya hai scroll ke liye */}
        <a href="#home" className="text-white transition-colors">Home</a>
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
      </div>
      
      {/* Contact page par jane ke liye Link theek hai */}
      <Link href="/contact" className="px-6 py-2 rounded-full border border-[var(--primary)] text-sm font-medium hover:bg-[var(--primary)] transition-colors flex items-center gap-2">
        Let's Talk <ArrowUpRight size={16} />
      </Link>
    </nav>
  );
}