"use client";
import { useState, useEffect } from "react";
import { Star, Loader2, Code2, Terminal, FileCode, FolderGit2, ExternalLink } from "lucide-react";

// Language ke hisaab se icon return karne ka function (baaki projects ke liye)
const getLanguageIcon = (lang: string) => {
  switch (lang?.toLowerCase()) {
    case "typescript":
      return <Code2 size={48} className="text-blue-500 opacity-80 group-hover:opacity-100 transition-opacity" />;
    case "javascript":
      return <Code2 size={48} className="text-yellow-500 opacity-80 group-hover:opacity-100 transition-opacity" />;
    case "python":
      return <Terminal size={48} className="text-green-500 opacity-80 group-hover:opacity-100 transition-opacity" />;
    case "html":
    case "css":
      return <FileCode size={48} className="text-orange-500 opacity-80 group-hover:opacity-100 transition-opacity" />;
    default:
      return <FolderGit2 size={48} className="text-[var(--primary)] opacity-80 group-hover:opacity-100 transition-opacity" />;
  }
};

export default function Projects() {
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setRepos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to load projects", error);
        setLoading(false);
      });
  }, []);

  return (
    <section id="projects">
      <h2 className="text-3xl font-serif mb-10 flex items-center gap-4">
         Featured Projects <span className="flex-1 h-px bg-[var(--border-color)]"></span>
      </h2>
      
      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="animate-spin text-[var(--primary)]" size={32} />
        </div>
      ) : repos.length === 0 ? (
        <div className="glass-card p-8 rounded-xl text-center text-[var(--text-muted)]">
          No public repositories found right now. Check back later!
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {repos.map((repo, i) => {
            // Check karte hain ke kya yeh aapki portfolio repository hai?
            const isPortfolioProject = repo.name.toLowerCase().includes("farah portfolio");

            return (
              <a 
                key={i} 
                href={repo.url}
                target="_blank" 
                rel="noreferrer"
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Project Banner Area */}
                <div className="relative h-48 bg-[#14090c] border-b border-[var(--border-color)] flex items-center justify-center group-hover:bg-[#1a0b10] transition-colors duration-300 overflow-hidden">
                   
                   {/* Background Glow */}
                   <div className="absolute inset-0 bg-[var(--primary)] blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
                   
                   {/* Agar Portfolio project hai, to Logo dikhayein, warna Language icon */}
                   <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 flex flex-col items-center gap-3">
                      {isPortfolioProject ? (
                        <>
                          <img src="/icon.svg" alt="Project Logo" className="w-20 h-20 rounded-2xl shadow-2xl border border-white/10" />
                          <span className="text-xs font-mono tracking-widest text-[var(--primary)] uppercase font-bold">My Portfolio</span>
                        </>
                      ) : (
                        getLanguageIcon(repo.language)
                      )}
                   </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-serif font-bold mb-3 capitalize group-hover:text-[var(--primary)] transition-colors">{repo.name.replace(/-/g, ' ')}</h3>
                  <p className="text-[var(--text-muted)] font-light text-sm mb-6 line-clamp-2 flex-1">
                    {repo.description}
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4 mt-auto">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-medium px-2.5 py-1 bg-[#14090c] border border-[var(--border-color)] rounded-md text-gray-300">
                        {repo.language || "Code"}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                        <Star size={14} /> {repo.stars}
                      </span>
                    </div>
                    {/* View Code Link with External Icon */}
                    <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] group-hover:text-white transition-colors">
                      View Code <ExternalLink size={14} />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}