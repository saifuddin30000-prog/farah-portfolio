import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="text-3xl font-serif mb-10 flex items-center gap-4">
         Featured Projects <span className="flex-1 h-px bg-[var(--border-color)]"></span>
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {portfolioData.projects.map((project, i) => (
          <div key={i} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300">
            <div className="relative h-56 overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 bg-[var(--primary)] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                {project.category}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-serif font-bold mb-3">{project.title}</h3>
              <p className="text-[var(--text-muted)] font-light text-sm mb-5 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 bg-[#14090c] border border-[var(--border-color)] rounded-md text-gray-300">{t}</span>
                ))}
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:text-white transition-colors">
                View Details <ArrowRight size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}