import { MapPin, Users } from "lucide-react";
import type { Region } from "@/data/cameroon";
import { SafeImage } from "./SafeImage";

interface RegionCardProps {
  region: Region;
  onClick?: () => void;
}

export function RegionCard({ region, onClick }: RegionCardProps) {
  return (
    <article
      onClick={onClick}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-[#332010]/5 card-hover cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={region.image}
          alt={region.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#332010]/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-baloo font-bold text-white text-xl leading-tight drop-shadow">
            {region.nameFr}
          </h3>
          <p className="text-white/90 text-xs font-montserrat flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />
            Capitale : {region.capital}
          </p>
        </div>
        <span className="absolute top-3 right-3 bg-[#FF7A00] text-white text-[10px] font-montserrat font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
          Région
        </span>
      </div>

      <div className="p-4">
        <p className="text-sm text-[#332010]/70 leading-relaxed line-clamp-2">
          {region.description}
        </p>
        <div className="flex items-center gap-1.5 mt-3 text-xs text-[#135B38] font-montserrat font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span className="truncate">
            {region.ethnicGroups.slice(0, 3).join(" · ")}
            {region.ethnicGroups.length > 3 && "…"}
          </span>
        </div>
      </div>
    </article>
  );
}
