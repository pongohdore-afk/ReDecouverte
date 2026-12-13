import { ArrowUpRightIcon } from "@/components/portfolio/icons";

export function SiteFooter() {
  const whatsappMessage =
    "Bonjour Monsieur NGANG PONGOH, je me permets de vous contacter via votre site portfolio pour une demande de prestation en graphisme et développement web. Je reste dans l'attente de votre retour.";
  const whatsappUrl = `https://wa.me/237690974229?text=${encodeURIComponent(whatsappMessage)}`;

  const emailMessage =
    "Bonjour Monsieur NGANG PONGOH,\n\nJe souhaite vous contacter concernant un projet graphique/web. Merci de me répondre dès que possible.\n\nCordialement,";
  const emailUrl = `mailto:thegraphist9@gmail.com?subject=${encodeURIComponent("Contact depuis votre portfolio")}&body=${encodeURIComponent(emailMessage)}`;

  return (
    <footer
      className="bg-ink-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10"
      data-purpose="site-footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="text-center md:text-left">
          <p className="text-lg font-black font-syne text-white tracking-wider uppercase">
            NGANG PONGOH PHILIPPE EMMANUEL
          </p>
          <p className="text-xs text-slate-500 mt-1">Graphiste &nbsp; • Cameroun • 2025 ©</p>
        </div>

        {/* Footer Contact Recap */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono">
          <a className="hover:text-white transition-colors" href="tel:+237690974229">Tél: +237 690-97-42-29</a>
          <span>•</span>
          <a
            className="hover:text-green-400 transition-colors"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp: +237 690-97-42-29
          </a>
          <span>•</span>
          <a
            className="hover:text-yellow-400 transition-colors"
            href={emailUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            thegraphist9@gmail.com
          </a>
        </div>

        {/* Back to top button */}
        <a
          aria-label="Remonter en haut de page"
          className="text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-colors flex items-center gap-1.5"
          href="#hero"
        >
          <span>Haut de page</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}