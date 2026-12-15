"use client";
import { useState, useEffect } from "react";
import { Star, GitFork, ArrowUpRight, Loader2 } from "lucide-react";

export default function GitHubRepos() {
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setRepos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="animate-spin text-[var(--primary)]" size={32} />
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="glass-card p-8 rounded-xl text-center text-[var(--text-muted)]">
        No public repositories found right now. Check back later!
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {repos.map((repo) => (
        <a 
          key={repo.name} 
          href={repo.url} 
          target="_blank" 
          rel="noreferrer" 
          className="glass-card p-6 rounded-xl group hover:-translate-y-1 hover:border-[var(--primary)] transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-[var(--primary)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                <h3 className="text-lg font-bold capitalize text-[var(--text-main)]">{repo.name}</h3>
              </div>
              <ArrowUpRight className="text-[var(--text-muted)] group-hover:text-[var(--primary)] transition-colors" size={18} />
            </div>
            <p className="text-sm text-[var(--text-muted)] font-light line-clamp-2 mb-6">
              {repo.description || "No description provided."}
            </p>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-medium text-[var(--text-muted)] border-t border-[var(--border-color)] pt-4">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]"></span>
              {repo.language || "Code"}
            </div>
            <div className="flex items-center gap-1">
              <Star size={14} /> {repo.stars}
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}