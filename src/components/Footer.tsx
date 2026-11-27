import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--text-muted)] font-light">
      <div className="text-center md:text-left">
        © 2026 {portfolioData.name}. All Rights Reserved.
      </div>
      
      <div className="font-serif italic text-white/50 text-center">
        Code · Innovate · Empower
      </div>
      
      {/* Links Section - Fixed and Updated */}
      <div className="flex flex-wrap justify-center gap-5 md:gap-6">
         <a href={portfolioData.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
           GitHub
         </a>
         <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
           LinkedIn
         </a>
         <a 
           href={`https://wa.me/${portfolioData.whatsapp}?text=Hi%20Farah,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`} 
           target="_blank" 
           rel="noreferrer" 
           className="hover:text-[#25D366] transition-colors"
         >
           WhatsApp
         </a>
      </div>
    </footer>
  );
}