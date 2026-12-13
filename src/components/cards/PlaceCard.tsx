import { MapPin, Clock, BadgeCheck, ExternalLink, Star } from "lucide-react";
import type { Place } from "@/data/cameroon";
import { SafeImage } from "./SafeImage";
import { getSafeUrl, SAFE_LINK_ATTRS } from "@/utils/validation";

interface PlaceCardProps {
  place: Place;
  onReserve?: (place: Place) => void;
}

const CATEGORY_LABELS: Record<Place["category"], string> = {
  restaurant: "Restaurant",
  musee: "Musée",
  manege: "Manège",
  "salle-de-jeux": "Salle de jeux",
  evenement: "Événement",
  site: "Site",
};

export function PlaceCard({ place, onReserve }: PlaceCardProps) {
  const safeWebsite = getSafeUrl(place.website);

  return (
    <article className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-[#332010]/5 card-hover">
      <div className="relative aspect-video overflow-hidden">
        <SafeImage
          src={place.image}
          alt={place.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#332010]/50 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 bg-[#135B38] text-white text-[10px] font-montserrat font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
          {CATEGORY_LABELS[place.category]}
        </span>
        {place.verified && (
          <span className="absolute top-3 right-3 bg-white/95 text-[#135B38] text-[10px] font-montserrat font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <BadgeCheck className="w-3 h-3" />
            Vérifié
          </span>
        )}
        {place.rating && (
          <span className="absolute bottom-3 right-3 bg-white/95 text-[#332010] text-xs font-montserrat font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#FF7A00] text-[#FF7A00]" />
            {place.rating.toFixed(1)}
            {place.reviewsCount && (
              <span className="text-[#332010]/50 font-normal">
                ({place.reviewsCount})
              </span>
            )}
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-baloo font-bold text-[#332010] text-lg leading-tight">
          {place.name}
        </h3>

        <div className="flex items-center gap-1 mt-1.5 text-xs text-[#332010]/60 font-montserrat">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#FF7A00]" />
          <span>
            {place.city}
            {place.address && ` · ${place.address}`}
          </span>
        </div>

        <p className="text-sm text-[#332010]/70 leading-relaxed mt-2 line-clamp-2">
          {place.description}
        </p>

        {place.hours && (
          <div className="flex items-start gap-1.5 mt-3 text-xs">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[#135B38] mt-0.5" />
            <span className="text-[#332010]/70">
              {place.hours}
              {!place.hoursVerified && (
                <span className="block text-[#FF7A00] font-semibold mt-0.5">
                  À vérifier auprès de l'établissement
                </span>
              )}
            </span>
          </div>
        )}

        <p className="text-[10px] text-[#332010]/40 mt-3 font-montserrat">
          Source : {place.source}
        </p>

        <div className="flex gap-2 mt-4">
          {safeWebsite && (
            <a
              href={safeWebsite}
              {...SAFE_LINK_ATTRS}
              className="flex-1 flex items-center justify-center gap-1.5 bg-[#FF7A00] text-white text-xs font-montserrat font-bold px-4 py-2.5 rounded-full active:scale-95 transition-transform min-h-[44px]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Site officiel
            </a>
          )}
          {onReserve && (
            <button
              onClick={() => onReserve(place)}
              className="flex-1 bg-[#135B38] text-white text-xs font-montserrat font-bold px-4 py-2.5 rounded-full active:scale-95 transition-transform min-h-[44px]"
            >
              Réserver / Contacter
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
