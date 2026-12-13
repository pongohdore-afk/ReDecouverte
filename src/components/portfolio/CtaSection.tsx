import { Reveal } from "@/components/portfolio/Reveal";
import { WhatsAppIcon } from "@/components/portfolio/icons";

export function CtaSection() {
  const whatsappMessage =
    "Bonjour Monsieur NGANG PONGOH, je me permets de vous contacter via votre site portfolio pour une demande de prestation en graphisme et développement web. Je reste dans l'attente de votre retour.";
  const whatsappUrl = `https://wa.me/237690974229?text=${encodeURIComponent(whatsappMessage)}`;

  const emailMessage =
    "Bonjour Monsieur NGANG PONGOH,\n\nJe souhaite vous contacter concernant un projet graphique/web. Merci de me répondre dès que possible.\n\nCordialement,";
  const emailUrl = `mailto:thegraphist9@gmail.com?subject=${encodeURIComponent("Contact depuis votre portfolio")}&body=${encodeURIComponent(emailMessage)}`;

  return (
    <section className="py-16 bg-ink-950 border-t border-white/10 px-4 text-center" data-purpose="hire-cta">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
            Un projet de graphisme ou identité de marque ?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Disponible pour des collaborations au&nbsp; Cameroun&nbsp; et à l&apos;international. Donnons vie ensemble à vos idées.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              className="px-6 py-3.5 rounded-full bg-green-600 hover:bg-green-500 text-white font-bold text-sm tracking-wide inline-flex items-center gap-2 shadow-lg shadow-green-900/30 transition-transform hover:-translate-y-0.5"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Démarrer sur WhatsApp</span>
            </a>
            <a
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wide border border-white/20 inline-flex items-center gap-2 transition-colors"
              href={emailUrl}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Envoyer un brief par Email</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}