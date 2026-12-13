import { useMemo, useState } from "react";
import { Search, Landmark, Building2, MapPin, Users, UtensilsCrossed, CalendarDays, BookOpen } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { RegionCard } from "@/components/cards/RegionCard";
import { PlaceCard } from "@/components/cards/PlaceCard";
import { REGIONS, PLACES, CATEGORIES, type Place } from "@/data/cameroon";
import { sanitizeSearchQuery } from "@/utils/validation";
import { generateTrackingCode } from "@/utils/idGenerator";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

type ExploreTab = "culture" | "urbain";

export default function Explore() {
  const { user } = useAuth();
  const [tab, setTab] = useState<ExploreTab>("culture");
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedRegion, setExpandedRegion] = useState<string | null>(null);
  const [trackingCodes, setTrackingCodes] = useState<Record<string, string>>({});

  const filteredPlaces = useMemo(() => {
    const q = sanitizeSearchQuery(search).toLowerCase();
    return PLACES.filter((p) => {
      const matchesRegion =
        selectedRegion === "all" || p.region === selectedRegion;
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesRegion && matchesCategory && matchesSearch;
    });
  }, [search, selectedRegion, selectedCategory]);

  const handleReserve = (place: Place) => {
    const code = generateTrackingCode("URB");
    setTrackingCodes((prev) => ({ ...prev, [place.id]: code }));
    // Persistance locale du suivi
    try {
      const key = "rd_tracking";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      existing.push({
        code,
        placeId: place.id,
        placeName: place.name,
        type: "URB",
        date: new Date().toISOString(),
        status: "Enregistrée",
      });
      localStorage.setItem(key, JSON.stringify(existing));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EB] pb-20 md:pb-0">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-10 pb-10">
        <h1 className="font-baloo font-bold text-3xl md:text-4xl text-[#135B38]">
          Explorer le Cameroun
        </h1>
        <p className="text-sm md:text-base text-[#332010]/60 mt-2 max-w-2xl leading-relaxed">
          Deux univers : la <strong className="text-[#135B38]">Culture</strong>{" "}
          des 10 régions et l'<strong className="text-[#FF7A00]">Urbain</strong>{" "}
          — restaurants, musées, loisirs et événements vérifiés.
        </p>

        {/* Onglets */}
        <div className="flex bg-white rounded-full p-1 border border-[#332010]/10 mt-6 max-w-md">
          <button
            onClick={() => setTab("culture")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-montserrat font-bold transition-all min-h-[44px]",
              tab === "culture"
                ? "bg-[#135B38] text-white shadow"
                : "text-[#332010]/60"
            )}
          >
            <Landmark className="w-4 h-4" />
            Culture
          </button>
          <button
            onClick={() => setTab("urbain")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-montserrat font-bold transition-all min-h-[44px]",
              tab === "urbain"
                ? "bg-[#FF7A00] text-white shadow"
                : "text-[#332010]/60"
            )}
          >
            <Building2 className="w-4 h-4" />
            Urbain
          </button>
        </div>

        {tab === "culture" ? (
          <section className="mt-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {REGIONS.map((region) => (
                <RegionCard
                  key={region.id}
                  region={region}
                  onClick={() =>
                    setExpandedRegion(
                      expandedRegion === region.id ? null : region.id
                    )
                  }
                />
              ))}
            </div>

            {expandedRegion && (
              <div className="mt-6 bg-white rounded-[2rem] border border-[#135B38]/15 p-5 md:p-8 shadow-sm">
                {(() => {
                  const r = REGIONS.find((x) => x.id === expandedRegion);
                  if (!r) return null;
                  return (
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="font-baloo font-bold text-2xl text-[#135B38]">
                            {r.nameFr}
                          </h2>
                          <p className="text-sm text-[#332010]/60 flex items-center gap-1 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#FF7A00]" />
                            Capitale régionale : {r.capital}
                          </p>
                        </div>
                        <button
                          onClick={() => setExpandedRegion(null)}
                          className="text-xs font-montserrat font-bold text-[#332010]/60 hover:text-[#332010] px-4 py-2 rounded-full bg-[#F7F3EB] min-h-[40px]"
                        >
                          Fermer
                        </button>
                      </div>

                      <p className="text-sm md:text-base text-[#332010]/75 leading-relaxed mt-4">
                        {r.description}
                      </p>

                      <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <div>
                          <h3 className="flex items-center gap-2 text-xs font-montserrat font-bold uppercase tracking-widest text-[#FF7A00] mb-3">
                            <Users className="w-4 h-4" /> Ethnies
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {r.ethnicGroups.map((g) => (
                              <span
                                key={g}
                                className="bg-[#135B38]/10 text-[#135B38] text-xs font-montserrat font-semibold px-3 py-1.5 rounded-full"
                              >
                                {g}
                              </span>
                            ))}
                          </div>

                          <h3 className="flex items-center gap-2 text-xs font-montserrat font-bold uppercase tracking-widest text-[#FF7A00] mt-6 mb-3">
                            <BookOpen className="w-4 h-4" /> Histoire documentée
                          </h3>
                          <p className="text-sm text-[#332010]/70 leading-relaxed">
                            {r.history}
                          </p>
                        </div>

                        <div>
                          <h3 className="flex items-center gap-2 text-xs font-montserrat font-bold uppercase tracking-widest text-[#FF7A00] mb-3">
                            <CalendarDays className="w-4 h-4" /> Activités culturelles
                          </h3>
                          <ul className="space-y-2">
                            {r.culturalActivities.map((a) => (
                              <li
                                key={a}
                                className="flex items-start gap-2 text-sm text-[#332010]/75"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] mt-2 shrink-0" />
                                {a}
                              </li>
                            ))}
                          </ul>

                          <h3 className="flex items-center gap-2 text-xs font-montserrat font-bold uppercase tracking-widest text-[#FF7A00] mt-6 mb-3">
                            <UtensilsCrossed className="w-4 h-4" /> Gastronomie locale
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {r.gastronomy.map((g) => (
                              <span
                                key={g}
                                className="bg-[#FF7A00]/10 text-[#332010] text-xs font-montserrat font-semibold px-3 py-1.5 rounded-full"
                              >
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] text-[#332010]/40 mt-6 font-montserrat">
                        Source : {r.source} · Informations générales — les dates
                        d'événements peuvent varier, vérifiez auprès des
                        organisateurs.
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}
          </section>
        ) : (
          <section className="mt-8">
            {/* Recherche */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#332010]/40" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un lieu, une ville…"
                className="w-full bg-white border border-[#332010]/15 rounded-full pl-11 pr-4 py-3 text-sm font-outfit text-[#332010] placeholder:text-[#332010]/35 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent min-h-[48px]"
                aria-label="Rechercher un lieu"
              />
            </div>

            {/* Filtre région */}
            <div className="flex gap-2 overflow-x-auto pb-2 mt-5 -mx-4 px-4 md:mx-0 md:px-0">
              <button
                onClick={() => setSelectedRegion("all")}
                className={cn(
                  "shrink-0 px-4 py-2 rounded-full text-xs font-montserrat font-bold transition-all min-h-[40px]",
                  selectedRegion === "all"
                    ? "bg-[#135B38] text-white"
                    : "bg-white text-[#332010]/70 border border-[#332010]/10"
                )}
              >
                Toutes les régions
              </button>
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRegion(r.id)}
                  className={cn(
                    "shrink-0 px-4 py-2 rounded-full text-xs font-montserrat font-bold transition-all min-h-[40px]",
                    selectedRegion === r.id
                      ? "bg-[#135B38] text-white"
                      : "bg-white text-[#332010]/70 border border-[#332010]/10"
                  )}
                >
                  {r.nameFr}
                </button>
              ))}
            </div>

            {/* Filtre catégorie */}
            <div className="flex gap-2 overflow-x-auto pb-2 mt-2 -mx-4 px-4 md:mx-0 md:px-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "shrink-0 px-4 py-2 rounded-full text-xs font-montserrat font-bold transition-all min-h-[40px]",
                    selectedCategory === cat.id
                      ? "bg-[#FF7A00] text-white"
                      : "bg-white text-[#332010]/70 border border-[#332010]/10"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Résultats */}
            <p className="text-xs font-montserrat text-[#332010]/50 mt-4">
              {filteredPlaces.length} adresse{filteredPlaces.length > 1 ? "s" : ""}{" "}
              trouvée{filteredPlaces.length > 1 ? "s" : ""}
              {user && (
                <span className="ml-2 text-[#135B38] font-semibold">
                  · Connecté en tant que {user.id}
                </span>
              )}
            </p>

            {filteredPlaces.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-[2rem] border border-[#332010]/8 mt-4">
                <p className="font-baloo font-bold text-lg text-[#332010]">
                  Aucun résultat
                </p>
                <p className="text-sm text-[#332010]/50 mt-2">
                  Essayez d'élargir votre recherche ou de changer de région.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-4">
                {filteredPlaces.map((place) => (
                  <div key={place.id}>
                    <PlaceCard place={place} onReserve={handleReserve} />
                    {trackingCodes[place.id] && (
                      <div className="mt-2 bg-[#135B38] text-white rounded-2xl px-4 py-3 flex items-center justify-between">
                        <span className="text-xs font-montserrat">
                          Demande enregistrée
                        </span>
                        <span className="font-mono font-bold text-sm text-[#FF7A00]">
                          {trackingCodes[place.id]}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
