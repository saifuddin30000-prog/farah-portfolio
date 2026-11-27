import { portfolioData } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about">
      <div className="flex flex-col items-center gap-2.5 pt-[90px] pb-10 text-center">
        <span className="text-[14px] text-[var(--accent)] italic transition-all duration-400 hover:-translate-y-0.5 hover:drop-shadow-[0_4px_12px_rgba(154,70,20,0.25)]" style={{ fontFamily: "var(--font-fraunces)" }}>
          03
        </span>
        <span className="text-[28px] font-medium tracking-[-0.028em] text-[var(--ink)] transition-colors duration-300 hover:text-[var(--accent)]" style={{ fontFamily: "var(--font-fraunces)", fontVariationSettings: "'SOFT' 30, 'WONK' 1, 'opsz' 24" }}>
          About
        </span>
      </div>

      <div className="glass text-center max-w-[720px] mx-auto pt-8 px-10 pb-11 rounded-[24px] group hover:bg-[var(--glass-bg-hover)] hover:border-[var(--glass-border-hover)] hover:shadow-[0_20px_48px_rgba(26,23,20,0.07)] transition-all duration-350">
        <div className="inline-block text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] font-medium mb-5 relative z-10 transition-all duration-300 group-hover:text-[var(--accent)] group-hover:tracking-[0.22em]">
          {portfolioData.about.label}
        </div>
        <p 
          className="text-[24px] leading-[1.5] text-[var(--ink)] tracking-[-0.022em] font-normal relative z-10"
          style={{ fontFamily: "var(--font-fraunces)", fontVariationSettings: "'SOFT' 40, 'WONK' 1, 'opsz' 96" }}
        >
          I care about building things that are{" "}
          <em className="italic text-[var(--accent)] transition-colors duration-300 group-hover:text-[var(--accent-warm)]">
            {portfolioData.about.highlight}
          </em>
          . Most of my work sits at the intersection of AI research and practical product design — where I try to make complex systems feel simple.
        </p>
      </div>
    </section>
  );
}