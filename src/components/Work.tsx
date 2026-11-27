import { portfolioData } from "@/data/portfolio";

export default function Work() {
  return (
    <section id="work">
      <div className="flex flex-col items-center gap-2.5 pt-[90px] pb-10 text-center">
        <span className="text-[14px] text-[var(--accent)] italic transition-all duration-400 hover:-translate-y-0.5 hover:drop-shadow-[0_4px_12px_rgba(154,70,20,0.25)]" style={{ fontFamily: "var(--font-fraunces)" }}>
          01
        </span>
        <span className="text-[28px] font-medium tracking-[-0.028em] text-[var(--ink)] transition-colors duration-300 hover:text-[var(--accent)]" style={{ fontFamily: "var(--font-fraunces)", fontVariationSettings: "'SOFT' 30, 'WONK' 1, 'opsz' 24" }}>
          Selected Work
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {portfolioData.work.map((item, idx) => (
          <a 
            key={idx} 
            href={item.link}
            className="glass grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center px-8 py-6 rounded-[18px] text-inherit no-underline cursor-pointer text-left group hover:bg-[var(--glass-bg-hover)] hover:-translate-y-[3px] hover:border-[var(--glass-border-hover)] hover:shadow-[0_18px_44px_rgba(26,23,20,0.08)] transition-all duration-350"
          >
            <div className="flex flex-col gap-1.5 relative z-10">
              <div className="flex items-baseline gap-3.5 mb-0.5">
                <span 
                  className="text-[21px] font-medium text-[var(--ink)] tracking-[-0.026em] leading-[1.3] transition-all duration-300 group-hover:text-[var(--accent)] group-hover:translate-x-1"
                  style={{ fontFamily: "var(--font-fraunces)", fontVariationSettings: "'SOFT' 30, 'WONK' 1, 'opsz' 24" }}
                >
                  {item.title}
                </span>
                <span className="font-mono text-[10.5px] tracking-[0.08em] text-[var(--ink-muted)] uppercase font-medium transition-colors duration-300 group-hover:text-[var(--accent)]">
                  {item.year}
                </span>
              </div>
              <p className="text-[13.5px] text-[var(--ink-soft)] leading-relaxed max-w-[620px] transition-colors duration-300 group-hover:text-[var(--ink)]">
                {item.description}
              </p>
            </div>

            <div className="flex items-center gap-3 relative z-10">
              <span className="text-[11.5px] text-[var(--ink-soft)] px-[11px] py-[5px] bg-[rgba(255,255,255,0.5)] border border-[var(--line)] rounded-full font-medium whitespace-nowrap transition-all duration-300 group-hover:bg-[var(--accent-soft)] group-hover:border-[rgba(154,70,20,0.2)] group-hover:text-[var(--accent)]">
                {item.tag}
              </span>
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-soft)] bg-[rgba(255,255,255,0.5)] border border-[var(--line)] transition-all duration-400 group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)] group-hover:border-[var(--ink)] group-hover:translate-x-1 group-hover:-rotate-45 group-hover:shadow-[0_6px_14px_rgba(26,23,20,0.2)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}