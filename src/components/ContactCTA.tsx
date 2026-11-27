import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="py-10">
      <div className="glass-card p-12 rounded-3xl text-center relative overflow-hidden flex flex-col items-center justify-center">
         <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)] blur-[100px] opacity-20 rounded-full"></div>
         <h2 className="text-4xl font-serif font-bold mb-4 z-10">Have a project in mind?</h2>
         <p className="text-[var(--text-muted)] font-light mb-8 max-w-md z-10">
           Let's discuss how we can work together to build something amazing.
         </p>
         <Link href="/contact" className="px-8 py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] rounded-full font-medium flex items-center gap-2 transition-colors z-10">
            Let's Connect <ArrowRight size={18} />
         </Link>
      </div>
    </section>
  );
}