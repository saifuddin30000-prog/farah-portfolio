import { ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="grid md:grid-cols-2 gap-12 items-center min-h-[75vh]">
      <div className="space-y-4 pb-10 z-10">
        <div className="flex items-center gap-4 text-[var(--text-muted)] text-lg">
          <span>Hello, I'm</span>
          <span className="w-16 h-px bg-[var(--border-color)]"></span>
        </div>
        <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-serif font-bold leading-[1.1] tracking-tight">
          {portfolioData.firstName} <span className="text-[var(--primary)]">{portfolioData.lastName}</span>
        </h1>
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-200 font-serif font-bold mt-3">
          {portfolioData.title}
        </h2>
        <p className="text-[var(--text-muted)] max-w-md leading-relaxed pt-6 font-light text-sm md:text-base">
          {portfolioData.description}
        </p>
        <div className="flex flex-wrap gap-4 pt-6">
          <a href="#projects" className="px-8 py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] rounded-full font-medium flex items-center gap-2 transition-colors">
            View My Projects <ArrowRight size={18} />
          </a>
          <a 
  href="/Farah_Saifuddin_CV.pdf" 
  target="_blank"
  rel="noreferrer"
  className="px-8 py-3.5 border border-[var(--primary)] text-white hover:bg-[var(--primary)]/10 rounded-full font-medium flex items-center gap-2 transition-colors"
>
  Download CV / Resume <Download size={18} />
</a>
        </div>
        
        {/* SOCIAL ICONS (Email ki jagah WhatsApp) */}
        <div className="flex gap-4 pt-10">
           {/* GitHub */}
           <a href={portfolioData.github} target="_blank" rel="noreferrer" className="p-3 border border-[var(--border-color)] rounded-full text-[var(--text-muted)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          
          {/* LinkedIn */}
          <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="p-3 border border-[var(--border-color)] rounded-full text-[var(--text-muted)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          
                    {/* WhatsApp Icon */}
          <a 
            href={`https://wa.me/${portfolioData.whatsapp}?text=Hi%20Farah,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`} 
            target="_blank" 
            rel="noreferrer" 
            className="p-3 border border-[var(--border-color)] rounded-full text-[var(--text-muted)] hover:text-green-500 hover:border-green-500 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>
      
      <div className="relative flex justify-center items-center h-[450px] md:h-[550px] w-full mt-10 md:mt-0">
        <div className="absolute w-64 h-64 bg-[var(--primary)] blur-[80px] opacity-40 rounded-full"></div>
        <div className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] rounded-full border border-dashed border-[var(--primary)]/40 animate-[spin_30s_linear_infinite]"></div>
        <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full border border-[var(--border-color)] border-t-[var(--primary)] border-b-[var(--primary)] animate-[spin_15s_linear_infinite_reverse]"></div>
        <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[#0a0a0c] z-10 shadow-2xl group">
  {/* Yahan apni file ka exact naam likhein (agar .png hai to .png) */}
  <img 
  src="/profile.png" // (ya jo bhi aapki file ka naam hai)
  alt="Farah" 
  className="w-full h-full object-cover object-[35%_50%] transition-transform duration-700 group-hover:scale-110" 
/>
</div>
        <div className="absolute top-10 right-10 md:top-20 md:right-12 bg-[#14090c]/90 backdrop-blur-md border border-[var(--border-color)] px-4 py-2 rounded-xl text-sm font-medium z-20 animate-bounce shadow-xl shadow-black/50">
          <span className="text-[var(--primary)] font-bold">AI</span> Enthusiast
        </div>
        <div className="absolute bottom-16 left-4 md:bottom-24 md:left-10 bg-[#14090c]/90 backdrop-blur-md border border-[var(--border-color)] px-4 py-2 rounded-xl text-sm font-medium z-20 animate-pulse shadow-xl shadow-black/50">
          <span className="text-[var(--primary)] font-bold">Full-Stack</span> Dev
        </div>
      </div>
    </section>
  );
}