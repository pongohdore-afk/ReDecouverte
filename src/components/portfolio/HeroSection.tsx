import { ArrowDownIcon } from "@/components/portfolio/icons";
import { Reveal } from "@/components/portfolio/Reveal";

export function HeroSection() {
  return (
    <section
      className="relative min-h-[92vh] flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 bg-ink-950 border-b border-white/10 overflow-hidden"
      data-purpose="hero-cover"
      id="hero"
    >
      {/* Decorative grid + grain */}
      <div className="absolute inset-0 pointer-events-none bg-grid bg-noise opacity-60" />
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]" />

      {/* Ambient glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-drift" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/8 rounded-full blur-[120px] pointer-events-none animate-drift" style={{ animationDelay: "4s" }} />

      <div className="max-w-5xl w-full mx-auto relative z-10 text-center py-16 flex flex-col items-center justify-center">
        <Reveal delay={0}>
          <span className="inline-block mb-4 text-sm sm:text-base md:text-lg font-black tracking-[0.28em] text-cyan-300 uppercase">
            Bienvenue dans mon
          </span>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[11.5rem] font-black font-syne tracking-tighter leading-none text-white select-none drop-shadow-sm mb-4">
            PORTFOLIO
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1 rounded-full border border-white/10 text-slate-400 font-medium text-sm sm:text-base tracking-widest mb-14 bg-white/5 backdrop-blur-xs">
            <span>2025 ©</span>
          </div>
        </Reveal>

        <Reveal delay={360}>
          <div className="flex flex-col items-center gap-3">
            <a
              className="group flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-cyan-900/30 hover:shadow-cyan-900/50"
              href="#presentation"
            >
              <span>Découvrir le profil</span>
              <svg className="w-4 h-4 transform group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-soft"></span>
              Création graphique • Identité visuelle • Cameroun
            </span>
          </div>
        </Reveal>

        <Reveal delay={480}>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Scroll</span>
            <ArrowDownIcon className="w-4 h-4 text-slate-400" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}