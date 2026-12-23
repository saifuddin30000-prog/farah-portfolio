"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Star,
  Loader2,
  Code2,
  Terminal,
  FileCode,
  FolderGit2,
  ExternalLink,
  Globe,
  Lock,
} from "lucide-react";

interface Repo {
  name: string;
  rawName?: string;
  description: string;
  stars: number;
  language: string;
  url: string;
  homepage: string;
  isPrivate: boolean;
}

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
  const [repos, setRepos] = useState<Repo[]>([]);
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
          No repositories found right now. Check back later!
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {repos.map((repo, i) => {
            const isPortfolioProject =
              repo.rawName?.toLowerCase().includes("farah-portfolio") ||
              repo.name?.toLowerCase().includes("farah portfolio");

            const liveUrl =
              repo.homepage ||
              (isPortfolioProject ? "https://farah-portfolio-blond.vercel.app" : "");

            // Private repo par code link kabhi allowed nahi
            const canShowCode = !repo.isPrivate && Boolean(repo.url);

            return (
              <div
                key={i}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                {/* Banner */}
                <div className="relative h-48 bg-[#14090c] border-b border-[var(--border-color)] flex items-center justify-center group-hover:bg-[#1a0b10] transition-colors duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-[var(--primary)] blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>

                  {/* Private Badge */}
                  {repo.isPrivate && (
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-gray-300 backdrop-blur-md">
                      <Lock size={12} /> Private
                    </div>
                  )}

                  <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 flex flex-col items-center gap-3">
                    {isPortfolioProject ? (
                      <>
                        <img
                          src="/icon.svg"
                          alt="Project Logo"
                          className="w-20 h-20 rounded-2xl shadow-2xl border border-white/10"
                        />
                        <span className="text-xs font-mono tracking-widest text-[var(--primary)] uppercase font-bold">
                          My Portfolio
                        </span>
                      </>
                    ) : (
                      getLanguageIcon(repo.language)
                    )}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-serif font-bold mb-3 capitalize group-hover:text-[var(--primary)] transition-colors">
                    {repo.name}
                  </h3>
                  <p className="text-[var(--text-muted)] font-light text-sm mb-6 line-clamp-2 flex-1">
                    {repo.description}
                  </p>

                  <div className="flex flex-col gap-4 border-t border-[var(--border-color)] pt-4 mt-auto">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium px-2.5 py-1 bg-[#14090c] border border-[var(--border-color)] rounded-md text-gray-300">
                          {repo.language || "Code"}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                          <Star size={14} /> {repo.stars}
                        </span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2.5 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white transition-colors"
                        >
                          <Globe size={14} /> View Project
                        </a>
                      )}

                      {canShowCode ? (
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`${liveUrl ? "flex-1" : "w-full"} inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2.5 rounded-lg bg-[#14090c] border border-[var(--border-color)] hover:border-[var(--primary)] text-gray-200 hover:text-white transition-colors`}
                        >
                          <ExternalLink size={14} /> View Code
                        </a>
                      ) : (
                        !liveUrl && (
                          <Link
                            href="/contact"
                            className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2.5 rounded-lg bg-[#14090c] border border-[var(--border-color)] hover:border-[var(--primary)] text-gray-200 hover:text-white transition-colors"
                          >
                            Request Details
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}