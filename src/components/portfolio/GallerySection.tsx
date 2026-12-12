import { useState, useCallback } from "react";
import { Reveal } from "@/components/portfolio/Reveal";
import { ArrowUpRightIcon } from "@/components/portfolio/icons";
import { projects, galleryTabs, categoryLabels, type GalleryCategory } from "@/data/portfolio";
import { Lightbox } from "@/components/portfolio/Lightbox";

export type GalleryTab = "tous" | GalleryCategory;

interface GallerySectionProps {
  activeTab: GalleryTab;
  onTabChange: (tab: GalleryTab) => void;
}

export function GallerySection({ activeTab, onTabChange }: GallerySectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState("");
  const [lightboxCaption, setLightboxCaption] = useState("");

  const visibleProjects =
    activeTab === "tous" ? projects : projects.filter((p) => p.category === activeTab);

  const openLightbox = useCallback((src: string, caption: string) => {
    setLightboxSrc(src);
    setLightboxCaption(caption);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  }, []);

  return (
    <section
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-ink-950 relative text-white"
      data-purpose="portfolio-gallery-section"
      id="galerie"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-cyan-300">
                Portfolio &amp; Travaux Réalisés
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-syne tracking-tight mt-1 text-white">
                Galerie
              </h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm">
              Explorez les créations d&apos;affiches, visuels publicitaires et mises en situation mockups pour marques et institutions.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-wrap items-center gap-3 mb-10 border-b border-white/10 pb-5">
          {galleryTabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`gallery-filter-btn px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-white text-ink-950 shadow-md"
                  : "bg-white/10 hover:bg-white/20 text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "chartes" && (
          <div className="mb-10 border-b border-white/10 pb-5">
            <span className="text-xs uppercase tracking-widest font-bold text-cyan-300 block mb-1">
              Sous-section • Identité de marque
            </span>
            <p className="text-slate-400 text-sm max-w-lg">
              Systèmes visuels complets : logotypes, codes couleurs, typographies et applications
              sur supports print et digitaux.
            </p>
          </div>
        )}
        {activeTab === "integration-web" && (
          <div className="mb-10 border-b border-white/10 pb-5">
            <span className="text-xs uppercase tracking-widest font-bold text-cyan-300 block mb-1">
              Sous-section • Intégration Web
            </span>
            <p className="text-slate-400 text-sm max-w-lg">
              Développement et intégration de solutions web pour institutions et services publics.
              Plateformes sur mesure avec gestion de base de données et suivi utilisateur.
            </p>
          </div>
        )}

        <div
          id="gallery-grid"
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${
            activeTab === "chartes" || activeTab === "integration-web" ? "lg:grid-cols-2" : ""
          }`}
        >
          {visibleProjects.map((project) => {
            const isExternal = Boolean(project.externalUrl);
            return (
              <div
                key={project.id}
                className="gallery-item group relative overflow-hidden rounded-2xl bg-ink-850 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 flex flex-col glass-panel-hover"
                data-category={project.category}
              >
                {isExternal ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div
                      className={`relative overflow-hidden bg-black/40 flex items-center justify-center p-3 ${
                        project.category === "chartes" || project.category === "integration-web"
                          ? "aspect-[4/3] sm:aspect-[16/10]"
                          : "aspect-[3/4]"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded-xl"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <span className="text-xs uppercase tracking-wider text-white font-mono bg-cyan-600 px-2.5 py-1 rounded-full">
                          {categoryLabels[project.category]}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white">
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-grow">
                      <div>
                        <span className="text-xs text-cyan-400 font-semibold tracking-wider uppercase">
                          {project.tag}
                        </span>
                        <h4 className="text-white font-bold text-lg mt-1 group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-slate-400 text-sm mt-1">{project.description}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider transition-colors w-fit">
                        Visiter le site
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ) : (
                  <>
                    <div
                      className={`relative overflow-hidden bg-black/40 flex items-center justify-center p-3 ${
                        project.category === "chartes"
                          ? "aspect-[4/3] sm:aspect-[16/10]"
                          : "aspect-[3/4]"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded-xl"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <span className="text-xs uppercase tracking-wider text-white font-mono bg-cyan-600 px-2.5 py-1 rounded-full">
                          {categoryLabels[project.category]}
                        </span>
                      </div>
                      <button
                        onClick={() => openLightbox(project.image, project.title)}
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
                        aria-label={`Agrandir ${project.title}`}
                      >
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-grow">
                      <div>
                        <span className="text-xs text-cyan-400 font-semibold tracking-wider uppercase">
                          {project.tag}
                        </span>
                        <h4 className="text-white font-bold text-lg mt-1 group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-slate-400 text-sm mt-1">{project.description}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        onClose={closeLightbox}
        src={lightboxSrc}
        caption={lightboxCaption}
      />
    </section>
  );
}
