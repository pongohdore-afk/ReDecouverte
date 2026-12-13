import { useState, useEffect, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Search, ClipboardList, BadgeCheck, Clock, XCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { isValidRdId, parseRdId } from "@/utils/idGenerator";
import { sanitizeInput } from "@/utils/validation";

interface TrackingItem {
  code: string;
  placeId?: string;
  placeName?: string;
  type: string;
  date: string;
  status: string;
}

const TYPE_LABELS: Record<string, string> = {
  URB: "Urbain — réservation / contact",
  CUL: "Culture — demande",
  LOC: "Habitant local / Touriste",
  DIA: "Diaspora",
  TRK: "Suivi général",
};

export default function Tracking() {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<TrackingItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [myItems, setMyItems] = useState<TrackingItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("rd_tracking");
      if (stored) {
        setMyItems(JSON.parse(stored) as TrackingItem[]);
      }
    } catch {
      setMyItems([]);
    }
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const code = sanitizeInput(query).toUpperCase();
    setError(null);
    setResult(null);

    if (!isValidRdId(code)) {
      setError(
        "Format invalide. Utilisez un code au format RD-2026-XXX-XXXX (ex. RD-2026-URB-A3K9)."
      );
      return;
    }

    // Recherche dans les demandes locales enregistrées
    const found = myItems.find((item) => item.code === code);
    if (found) {
      setResult(found);
      return;
    }

    // Code valide mais non retrouvé localement (V1 démo)
    const parsed = parseRdId(code);
    setResult({
      code,
      type: parsed?.type || "TRK",
      date: new Date().toISOString(),
      status: "Code reconnu — aucune demande locale associée (démo V1)",
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F3EB] pb-20 md:pb-0">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 pt-6 md:pt-10 pb-10">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-[#135B38] flex items-center justify-center shrink-0">
            <ClipboardList className="w-5 h-5 text-white" />
          </span>
          <div>
            <h1 className="font-baloo font-bold text-2xl md:text-3xl text-[#135B38] leading-tight">
              Suivi de vos demandes
            </h1>
            <p className="text-xs md:text-sm text-[#332010]/60">
              Retrouvez vos réservations et contacts grâce à vos codes RD-2026.
            </p>
          </div>
        </div>

        {user && (
          <div className="bg-white rounded-2xl border border-[#332010]/8 px-5 py-4 mt-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#332010]/50">
                Votre identifiant
              </p>
              <p className="font-mono font-bold text-[#135B38]">{user.id}</p>
            </div>
            <span className="text-xs font-montserrat font-semibold text-[#332010]/60">
              {user.profile === "local" ? "Habitant local / Touriste" : "Diaspora"}
            </span>
          </div>
        )}

        {/* Recherche par code */}
        <form onSubmit={handleSearch} className="mt-6">
          <label
            htmlFor="tracking-code"
            className="block text-xs font-montserrat font-bold uppercase tracking-wide text-[#332010] mb-2"
          >
            Rechercher un code de suivi
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#332010]/40" />
              <input
                id="tracking-code"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="RD-2026-URB-XXXX"
                className="w-full bg-white border border-[#332010]/15 rounded-full pl-11 pr-4 py-3 text-sm font-mono text-[#332010] placeholder:text-[#332010]/35 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent min-h-[48px] uppercase"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            <button
              type="submit"
              className="bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-6 rounded-full active:scale-95 transition-transform min-h-[48px] shrink-0"
            >
              Suivre
            </button>
          </div>
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-red-600 mt-2 font-montserrat">
              <XCircle className="w-3.5 h-3.5 shrink-0" />
              {error}
            </p>
          )}
        </form>

        {/* Résultat de recherche */}
        {result && (
          <div className="bg-white rounded-[1.5rem] border-2 border-[#135B38]/20 p-5 mt-6">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-[#135B38] text-lg">
                {result.code}
              </span>
              <span className="flex items-center gap-1.5 bg-[#135B38]/10 text-[#135B38] text-xs font-montserrat font-bold px-3 py-1.5 rounded-full">
                <BadgeCheck className="w-3.5 h-3.5" />
                {result.status}
              </span>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex justify-between border-b border-[#332010]/8 pb-2">
                <span className="text-[#332010]/50 font-montserrat text-xs uppercase tracking-wide">
                  Type
                </span>
                <span className="font-semibold text-[#332010]">
                  {TYPE_LABELS[result.type] || result.type}
                </span>
              </p>
              {result.placeName && (
                <p className="flex justify-between border-b border-[#332010]/8 pb-2">
                  <span className="text-[#332010]/50 font-montserrat text-xs uppercase tracking-wide">
                    Établissement
                  </span>
                  <span className="font-semibold text-[#332010]">
                    {result.placeName}
                  </span>
                </p>
              )}
              <p className="flex justify-between">
                <span className="text-[#332010]/50 font-montserrat text-xs uppercase tracking-wide">
                  Date
                </span>
                <span className="font-semibold text-[#332010]">
                  {new Date(result.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Mes demandes */}
        <h2 className="font-baloo font-bold text-xl text-[#332010] mt-10 mb-4">
          Mes demandes enregistrées
        </h2>

        {myItems.length === 0 ? (
          <div className="bg-white rounded-[1.5rem] border border-[#332010]/8 p-8 text-center">
            <Clock className="w-8 h-8 text-[#332010]/30 mx-auto mb-3" />
            <p className="font-semibold text-[#332010]">
              Aucune demande pour le moment
            </p>
            <p className="text-sm text-[#332010]/50 mt-1.5 leading-relaxed">
              Vos réservations et contacts effectués depuis la section
              Explorer apparaîtront ici avec leur code de suivi RD-2026.
            </p>
            <Link
              to="/explorer"
              className="inline-flex items-center gap-2 bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-6 py-3 rounded-full mt-5 active:scale-95 transition-transform min-h-[48px]"
            >
              Découvrir des adresses
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myItems.map((item) => (
              <div
                key={item.code}
                className="bg-white rounded-2xl border border-[#332010]/8 px-5 py-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="font-mono font-bold text-[#135B38]">
                    {item.code}
                  </p>
                  <p className="text-xs text-[#332010]/60 mt-0.5">
                    {item.placeName || TYPE_LABELS[item.type] || item.type}
                  </p>
                </div>
                <span className="bg-[#FF7A00]/10 text-[#FF7A00] text-xs font-montserrat font-bold px-3 py-1.5 rounded-full">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="text-[11px] text-[#332010]/40 mt-8 leading-relaxed font-outfit">
          V1 démonstration : les demandes sont conservées uniquement sur cet
          appareil. La synchronisation avec nos serveurs arrivera en V2.
        </p>
      </main>
    </div>
  );
}
