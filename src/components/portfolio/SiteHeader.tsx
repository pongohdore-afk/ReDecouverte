import { useState, useEffect } from "react";
import { ArrowUpRightIcon } from "@/components/portfolio/icons";
import { WhatsAppIcon } from "@/components/portfolio/icons";
import { cn } from "@/lib/utils";

interface NavLink {
  href: string;
  label: string;
  target?: string;
  rel?: string;
}

export function SiteHeader({ onGallerySelect }: { onGallerySelect?: (cat: string) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappMessage =
    "Bonjour Monsieur NGANG PONGOH, je me permets de vous contacter via votre site portfolio pour une demande de prestation en graphisme et développement web. Je reste dans l'attente de votre retour.";
  const whatsappUrl = `https://wa.me/237690974229?text=${encodeURIComponent(whatsappMessage)}`;

  const navLinks: NavLink[] = [
    { href: "#hero", label: "Accueil" },
    { href: "#presentation", label: "Présentation" },
    { href: "#competences", label: "Domaines & Compétences" },
    { href: "#galerie", label: "Galerie" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      if (!header) return;
      if (window.scrollY > 120) {
        header.classList.add("glass-nav-scrolled");
      } else {
        header.classList.remove("glass-nav-scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      style={{
        background:
          "rgba(7, 8, 10, 0.82), rgba(7, 8, 10, 0.92) scroll",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
      }}
      data-purpose="site-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo / Brand mark */}
        <a
          aria-label="Accueil"
          href="#hero"
          className="flex items-center gap-2 group"
        >
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3 h-3 rounded-full bg-cyan-400 dark:bg-cyan-500"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M8 24V8l16 16V8"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300 group-hover:text-cyan-400 transition-colors">Portfolio</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-widest font-semibold hover:text-cyan-400 transition-colors text-slate-300 dark:text-slate-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Top Right: Author Signature and CTA */}
        <div className="flex items-center gap-3">
          {/* CTA button */}
          <a
            className="hidden sm:inline-flex items-center justify-center p-2 rounded-lg bg-cyan-600/10 text-cyan-400 hover:bg-cyan-600 hover:text-white transition-all text-xs font-semibold px-3 py-1.5"
            href="#presentation"
            rel="noopener noreferrer"
            target="_blank"
            title="Découvrir le profil"
          >
            Découvrir le profil
            <ArrowUpRightIcon className="w-3.5 h-3.5 mr-1.5" />
          </a>

          {/* WhatsApp CTA */}
          <a
            className="flex items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-cyan-400 transition-colors"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
            title="Contacter sur WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            Direct Contact
          </a>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Navigation mobile"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-lg rounded-2xl p-1.5 shadow-xl glass-nav flex items-center justify-between md:hidden"
      >
        <a
          className="flex-1 py-2 px-1 text-center rounded-xl text-[10px] font-bold tracking-tight uppercase text-slate-300 hover:text-white hover:bg-cyan-600/10 transition-colors"
          href="#presentation"
        >
          Présentation
        </a>
        <a
          className="flex-1 py-2 px-1 text-center rounded-xl text-[10px] font-bold tracking-tight uppercase text-slate-300 hover:text-white hover:bg-cyan-600/10 transition-colors"
          href="#competences"
        >
          Compétences
        </a>
        <a
          className="flex-1 py-2 px-1 text-center rounded-xl text-[10px] font-bold tracking-tight uppercase text-slate-300 hover:text-white hover:bg-cyan-600/10 transition-colors"
          href="#galerie"
          onClick={() => onGallerySelect?.("affiches")}
        >
          Galerie
        </a>
        <a
          className="flex-1 py-2 px-1 text-center rounded-xl text-[10px] font-bold tracking-tight uppercase bg-cyan-600 text-black shadow-md"
          href="#galerie"
          onClick={() => onGallerySelect?.("tous")}
        >
          Tous
        </a>
      </nav>
    </header>
  );
}