import { portfolioData } from "@/data/portfolio";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function SkillPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const skill = portfolioData.skills.find((s) => s.slug === resolvedParams.slug);

  if (!skill) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full glass-card p-10 rounded-2xl relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 blur-[100px] opacity-20 rounded-full" style={{ backgroundColor: skill.color }}></div>
        
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-white transition-colors mb-8">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        
        <h1 className="text-4xl font-serif font-bold mb-4">{skill.title}</h1>
        <p className="text-xl text-[var(--text-muted)] mb-8">{skill.desc}</p>
        
        <div className="border-l-2 pl-6 mb-8" style={{ borderColor: skill.color }}>
          <p className="leading-relaxed text-gray-300">{skill.details}</p>
        </div>

        <div className="flex gap-4">
           <button className="px-6 py-2 rounded-full text-black font-medium transition-opacity hover:opacity-80" style={{ backgroundColor: skill.color }}>
             View Projects
           </button>
        </div>
      </div>
    </div>
  );
}