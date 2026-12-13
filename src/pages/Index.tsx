import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, MapPin, BadgeCheck, Compass } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { RegionCard } from "@/components/cards/RegionCard";
import { PlaceCard } from "@/components/cards/PlaceCard";
import { SafeImage } from "@/components/cards/SafeImage";
import { Logo } from "@/components/logo/Logo";
import { REGIONS, PLACES } from "@/data/cameroon";
import { useAuth } from "@/contexts/AuthContext";

export default function Index() {
  const { user } = useAuth();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const featuredPlaces = PLACES.filter((p) => p.verified).slice(0, 3);
  const newPlaces = PLACES.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F7F3EB] pb-20 md:pb-0">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Hero */}
        <section className="pt-6 md:pt-12 pb-8">
          <div className="relative rounded-[2rem] overflow-hidden bg-[#135B38]">
            <div className="absolute inset-0 opacity-20">
              <SafeImage
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop"
                alt="Paysages du Cameroun"
                className="w-full h-full object-cover"
                eager
              />
            </div>
            <div className="relative px-6 py-10 md:py-16 md:px-12">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="bg-[#F7F3EB] rounded-2xl px-4 py-2.5 shadow-lg">
                  <Logo size="lg" variant="principal" />
                </span>
                <span className="bg-[#FF7A00] text-white text-[10px] font-montserrat font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  Cameroun · 10 régions
                </span>
              </div>
              {/* Déclinaison crème détourée, directement sur le fond vert */}
              <div className="mb-5 hidden md:block">
                <Logo size="md" variant="green" />
              </div>
              <h1 className="font-baloo font-bold text-white text-3xl md:text-5xl leading-tight max-w-2xl">
                Redécouvrez le Cameroun,{" "}
                <span className="text-[#FF7A00]">une région à la fois</span>
              </h1>
              <p className="text-white/80 text-sm md:text-base mt-4 max-w-xl leading-relaxed font-outfit">
                Cultures, ethnies, histoires officielles, gastronomie et
                adresses urbaines vérifiées — de Douala à Maroua, de Buea à
                Bertoua.
              </p>

              {user ? (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="bg-white/15 backdrop-blur text-white text-xs font-montserrat font-semibold px-4 py-2 rounded-full border border-white/20">
                    Bonjour, {user.name} ·{" "}
                    <span className="font-mono text-[#FF7A00]">{user.id}</span>
                  </span>
                  <Link
                    to="/explorer"
                    className="inline-flex items-center gap-2 bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-6 py-3 rounded-full active:scale-95 transition-transform min-h-[48px]"
                  >
                    <Compass className="w-4 h-4" />
                    Explorer
                  </Link>
                </div>
              ) : (
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/connexion"
                    className="inline-flex items-center gap-2 bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-6 py-3 rounded-full active:scale-95 transition-transform min-h-[48px]"
                  >
                    Créer mon compte gratuit
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/explorer"
                    className="inline-flex items-center gap-2 bg-white/15 backdrop-blur text-white font-montserrat font-semibold text-sm px-6 py-3 rounded-full border border-white/25 active:scale-95 transition-transform min-h-[48px]"
                  >
                    Découvrir sans compte
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Destinations proposées */}
        <section className="py-6">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="section-title !mb-1">Destinations proposées</h2>
              <p className="section-subtitle !mb-0">
                Les 10 régions du Cameroun, leurs capitales et leurs peuples.
              </p>
            </div>
            <Link
              to="/explorer"
              className="hidden md:inline-flex items-center gap-1 text-[#FF7A00] font-montserrat font-bold text-sm shrink-0"
            >
              Tout explorer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-5 md:overflow-visible snap-x">
            {REGIONS.slice(0, 5).map((region) => (
              <div
                key={region.id}
                className="w-[260px] md:w-auto shrink-0 snap-start"
              >
                <RegionCard
                  region={region}
                  onClick={() => setSelectedRegion(region.id)}
                />
              </div>
            ))}
          </div>

          {selectedRegion && (
            <div className="mt-4 bg-white rounded-3xl border border-[#135B38]/15 p-5 md:p-6">
              {(() => {
                const r = REGIONS.find((x) => x.id === selectedRegion);
                if (!r) return null;
                return (
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-baloo font-bold text-xl text-[#135B38]">
                        {r.nameFr} — {r.capital}
                      </h3>
                      <button
                        onClick={() => setSelectedRegion(null)}
                        className="text-xs font-montserrat font-bold text-[#332010]/50 hover:text-[#332010] px-3 py-1.5 rounded-full bg-[#F7F3EB] min-h-[36px]"
                      >
                        Fermer
                      </button>
                    </div>
                    <p className="text-sm text-[#332010]/70 mt-2 leading-relaxed">
                      {r.history}
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-xs font-montserrat font-bold uppercase tracking-wide text-[#FF7A00] mb-2">
                          Ethnies
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {r.ethnicGroups.map((g) => (
                            <span
                              key={g}
                              className="bg-[#135B38]/10 text-[#135B38] text-xs font-montserrat font-semibold px-2.5 py-1 rounded-full"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-montserrat font-bold uppercase tracking-wide text-[#FF7A00] mb-2">
                          Gastronomie
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {r.gastronomy.map((g) => (
                            <span
                              key={g}
                              className="bg-[#FF7A00]/10 text-[#332010] text-xs font-montserrat font-semibold px-2.5 py-1 rounded-full"
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-[#332010]/40 mt-4 font-montserrat">
                      Source : {r.source}
                    </p>
                  </div>
                );
              })()}
            </div>
          )}
        </section>

        {/* Destinations recommandées */}
        <section className="py-6">
          <div className="flex items-center gap-2 mb-1">
            <BadgeCheck className="w-5 h-5 text-[#135B38]" />
            <h2 className="section-title !mb-0">Recommandées pour vous</h2>
          </div>
          <p className="section-subtitle">
            Sites et institutions vérifiés auprès de sources officielles.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {/* Nouveautés */}
        <section className="py-6 pb-10">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-[#FF7A00]" />
            <h2 className="section-title !mb-0">Nouveautés</h2>
          </div>
          <p className="section-subtitle">
            Repères culturels et adresses récemment ajoutés à notre sélection.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {newPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-10">
          <div className="bg-[#332010] rounded-[2rem] px-6 py-10 md:px-12 text-center">
            <div className="flex justify-center mb-4">
              <Logo size="lg" variant="dark" />
            </div>
            <h2 className="font-baloo font-bold text-white text-2xl md:text-3xl">
              Prêt à explorer le Cameroun ?
            </h2>
            <p className="text-white/60 text-sm mt-3 max-w-md mx-auto leading-relaxed">
              Créez votre compte gratuit et recevez votre identifiant unique
              RD-2026 pour suivre vos demandes et réservations.
            </p>
            <Link
              to="/connexion"
              className="inline-flex items-center gap-2 bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-8 py-3.5 rounded-full mt-6 active:scale-95 transition-transform min-h-[52px]"
            >
              <MapPin className="w-4 h-4" />
              Commencer l'aventure
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#332010]/10 bg-white/50 pb-24 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Logo size="sm" variant="light" />
            <span className="font-baloo font-bold text-[#135B38]">
              Re-Découverte
            </span>
          </div>
          <p className="text-xs text-[#332010]/50 text-center font-outfit">
            Informations vérifiées auprès de sources officielles. Les horaires
            variables sont signalés « À vérifier auprès de l'établissement ».
          </p>
          <p className="text-xs text-[#332010]/40 font-montserrat">
            © 2026 Re-Découverte · Cameroun
          </p>
        </div>
      </footer>
    </div>
  );
}
