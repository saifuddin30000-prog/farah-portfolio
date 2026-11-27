import { portfolioData } from "@/data/portfolio";

export default function CardsRow() {
  return (
    <div className="fade-up grid grid-cols-1 md:grid-cols-2 gap-4 mt-[60px] max-w-[760px] mx-auto">
      
      {/* Info Card */}
      <div className="glass rounded-[20px] p-7 text-left group hover:bg-[var(--glass-bg-hover)] hover:-translate-y-[3px] hover:border-[var(--glass-border-hover)] hover:shadow-[0_16px_40px_rgba(26,23,20,0.07)]">
        <div 
          className="text-[15px] font-medium mb-[18px] pb-4 border-b border-[var(--line)] text-[var(--ink)] tracking-[-0.02em] relative z-10 transition-colors duration-300 group-hover:text-[var(--accent)]"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          Quick facts
        </div>

        {portfolioData.info.map((item, idx) => (
          <div 
            key={idx} 
            className="flex justify-between items-center py-[11px] px-3 border-b border-[var(--line)] last:border-none relative z-10 rounded-md transition-all duration-300 hover:bg-[rgba(255,255,255,0.55)] hover:pl-[18px] group/row"
          >
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-[60%] bg-[var(--accent)] rounded scale-y-0 transition-transform duration-300 group-hover/row:scale-y-100" />
            <span className="text-[11px] text-[var(--ink-muted)] font-medium tracking-[0.08em] uppercase transition-colors duration-300 group-hover/row:text-[var(--accent)]">
              {item.label}
            </span>
            <span className="text-[13.5px] font-medium text-[var(--ink)] tracking-[-0.01em] transition-transform duration-300 group-hover/row:-translate-x-[2px]">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Stats Card */}
      <div className="glass rounded-[20px] p-7 flex flex-col justify-center gap-6 text-left group hover:bg-[var(--glass-bg-hover)] hover:-translate-y-[3px] hover:border-[var(--glass-border-hover)] hover:shadow-[0_16px_40px_rgba(26,23,20,0.07)]">
        {portfolioData.stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col relative z-10 cursor-default group/stat">
            <div 
              className="text-[38px] leading-none text-[var(--ink)] tracking-[-0.034em] mb-1.5 transition-all duration-400 group-hover/stat:scale-105 group-hover/stat:text-[var(--accent)] origin-left inline-block"
              style={{ fontFamily: "var(--font-fraunces)", fontVariationSettings: "'SOFT' 50, 'WONK' 1, 'opsz' 72" }}
            >
              {stat.value}
              <em className="italic text-[var(--accent)] font-serif transition-colors duration-300 group-hover/stat:text-[var(--accent-warm)]">
                {stat.suffix}
              </em>
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] font-medium tracking-[0.08em] uppercase transition-all duration-300 group-hover/stat:text-[var(--ink-soft)] group-hover/stat:tracking-[0.12em]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}