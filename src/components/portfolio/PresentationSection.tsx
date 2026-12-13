import { Reveal } from "@/components/portfolio/Reveal";
import { WhatsAppIcon } from "@/components/portfolio/icons";
import { portraitImage } from "@/data/portfolio";

export function PresentationSection() {
  const whatsappMessage =
    "Bonjour Monsieur NGANG PONGOH, je me permets de vous contacter via votre site portfolio pour une demande de prestation en graphisme et développement web. Je reste dans l'attente de votre retour.";
  const whatsappUrl = `https://wa.me/237690974229?text=${encodeURIComponent(whatsappMessage)}`;

  const emailMessage =
    "Bonjour Monsieur NGANG PONGOH,\n\nJe souhaite vous contacter concernant un projet graphique/web. Merci de me répondre dès que possible.\n\nCordialement,";
  const emailUrl = `mailto:thegraphist9@gmail.com?subject=${encodeURIComponent("Contact depuis votre portfolio")}&body=${encodeURIComponent(emailMessage)}`;

  return (
    <section
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-ink-950 relative overflow-hidden border-b border-white/10"
      data-purpose="about-me-section"
      id="presentation"
    >
      {/* Ambient glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <Reveal>
          <div className="flex items-center gap-3 mb-10">
            <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse-soft"></span>
            <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
              Section I • Présentation de l&apos;Artiste
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Column Left: Image presentation with national identity */}
          <Reveal className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-ink-900 group">
              <img
                alt="NGANG PONGOH"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                src={portraitImage}
              />
              {/* Cultural Country Badge / Cameroon pride icon overlay */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2.5 bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 shadow-lg">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500"></span>
                </span>
                <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">Cameroun</span>
              </div>
            </div>
          </Reveal>

          {/* Column Right: Verbatim Biography & Direct Contact */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <div>
              {/* Big "Salut !" from Image_8 layout */}
              <Reveal>
                <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black font-syne tracking-tight text-white mb-6">
                  Salut !
                </h2>
              </Reveal>
              {/* Verbatim text transcription */}
              <Reveal delay={120}>
                <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed text-justify sm:text-left">
                  Je me nomme NGANG PONGOH PHILIIPE EMMANUEL,&nbsp; etudiant dans les Metiers du Multimedia et de l&apos;Internet me specialisant en tant que&nbsp;&nbsp;
                  <span className="text-cyan-400 font-medium">graphiste/ designeur et developpeur web front-end</span>&nbsp;Camerounais. J&apos;ai debuté cette voie il y&apos;a <strong className="text-white font-bold">1 an</strong>&nbsp;et c&apos;est toujours une découverte pour moi a chaque fois que j&apos;entame un nouveau projet.
                </p>
                <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed mt-4 text-justify sm:text-left">
                  Quand ma passion pour l&apos;art et le graphisme se sont réunis, je n&apos;ai jamais pris autant de plaisir à donner vie à ce que l&apos;être humain peut imaginer.
                </p>
              </Reveal>
            </div>

            {/* Contact quick badges (WhatsApp, Call, Mail) exactly from image */}
            <Reveal delay={180}>
              <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  Canaux de Contact Directs
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {/* WhatsApp */}
                  <a
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-green-600/20 hover:border-green-500/50 border border-white/5 transition-all group"
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center font-bold">
                      <WhatsAppIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase text-slate-400 font-semibold tracking-wider">WhatsApp</span>
                      <span className="text-sm font-bold text-white group-hover:text-green-400 transition-colors">+237 690974229</span>
                    </div>
                  </a>
                  {/* Phone Call */}
                  <a
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-blue-600/20 hover:border-blue-500/50 border border-white/5 transition-all group"
                    href="tel:+237690974229"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase text-slate-400 font-semibold tracking-wider">Appel Direct</span>
                      <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">+237 690 97 42 29</span>
                    </div>
                  </a>
                </div>
                {/* Email Row */}
                <a
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group mt-3"
                  href={emailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="w-10 h-10 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="overflow-hidden">
                    <span className="block text-[11px] uppercase text-slate-400 font-semibold tracking-wider">Email Professionnel</span>
                    <span className="text-sm font-bold text-white group-hover:text-yellow-400 transition-colors truncate block">thegraphist9@gmail.com</span>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}