import { Reveal } from "@/components/portfolio/Reveal";

const softwares = [
  { short: "Ps", name: "Photoshop", color: "#31A8FF", border: "border-sky-500/40", shadow: "shadow-sky-950/30" },
  { short: "Ai", name: "Illustrator", color: "#FF9A00", border: "border-amber-600/40", shadow: "shadow-amber-950/30" },
  { short: "VS", name: "Visual Studio Code", color: "#007ACC", border: "border-blue-500/40", shadow: "shadow-blue-950/30" },
];

const skills = [
  "Graphic Design",
  "Poster & Flyers Design",
  "Logos",
  "Impression & Pré-presse",
];

const interests = [
  "Art & Créativité",
  "Culture & Héritage Africain",
  "Design Visuel & Typographie",
];

export function CompetencesSection() {
  return (
    <section
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-ink-900 text-white border-b border-white/10 relative overflow-hidden"
      data-purpose="skills-and-tools"
      id="competences"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header title */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-bold text-cyan-400 block mb-2">
              Expertise Visuelle &amp; Créative
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-syne tracking-tight">
              DOMAINES &amp; COMPÉTENCES
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Maîtrise technique des outils standards de l&apos;industrie alliée à une sensibilité artistique contemporaine.
            </p>
          </div>
        </Reveal>

        {/* Section content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Softwares & Skills List */}
          <div className="lg:col-span-7 space-y-8">
            {/* Logiciels Utilisés */}
            <Reveal>
              <div className="glass-panel rounded-2xl p-6 sm:p-8" data-purpose="software-suite">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-extrabold uppercase tracking-wider text-white flex items-center gap-3">
                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Logiciels Utilisés
                  </h3>
                  <span className="text-xs font-mono text-slate-400">Suite Adobe Pro</span>
                </div>
                {/* Software Badges with authentic Adobe colors */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {softwares.map((software) => (
                    <div
                      key={software.short}
                      className={`bg-black/60 rounded-xl p-3.5 border ${software.border} text-center flex flex-col items-center justify-center hover:scale-105 transition-transform shadow-lg ${software.shadow}`}
                    >
                      <span className="text-xl font-black font-mono" style={{ color: software.color }}>
                        {software.short}
                      </span>
                      <span className="text-[10px] text-slate-300 font-medium mt-1">{software.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Compétences Réelles */}
            <Reveal delay={100}>
              <div className="glass-panel rounded-2xl p-6 sm:p-8" data-purpose="core-competencies">
                <h3 className="text-lg font-extrabold uppercase tracking-wider text-white mb-6 flex items-center gap-3">
                  <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Compétences Clés
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                      <span className="text-base font-semibold text-slate-200">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Centres d'intérêts & Cultural inspiration illustration */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <Reveal delay={150}>
              <div className="glass-panel rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-between" data-purpose="interests">
                <div>
                  <h3 className="text-lg font-extrabold uppercase tracking-wider text-white mb-6 flex items-center gap-3">
                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Centres d&apos;intérêts
                  </h3>
                  {/* List of interests */}
                  <div className="space-y-3">
                    {interests.map((interest, index) => (
                      <div key={interest} className="flex items-center justify-between py-2 border-b border-white/10 text-slate-300">
                        <span className="font-medium text-base">{interest}</span>
                        <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cultural & Artistic Badge */}
                <div className="mt-8 pt-6 border-t border-white/10 bg-gradient-to-r from-cyan-900/30 to-transparent p-4 rounded-xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yellow-400/20 text-yellow-400 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 stroke-current" fill="none" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">
                    Inspiration puisée dans les symboles traditionnels camerounais, les masques ancestraux et les dynamiques graphiques modernes.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}