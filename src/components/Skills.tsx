import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import Link from "next/link";

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="text-3xl font-serif mb-10 flex items-center gap-4">
         Technical Skills <span className="flex-1 h-px bg-[var(--border-color)]"></span>
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {portfolioData.skills.map((skill) => (
          <Link href={`/skills/${skill.slug}`} key={skill.slug} className="glass-card p-6 rounded-xl group hover:-translate-y-1 hover:border-[var(--primary)] transition-all duration-300">
            <h3 className="text-2xl font-serif font-bold mb-2 flex items-center justify-between">
              {skill.title}
              <ArrowUpRight className="text-[var(--text-muted)] group-hover:text-[var(--primary)] transition-colors" />
            </h3>
            <p className="text-[var(--text-muted)] font-light">{skill.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}