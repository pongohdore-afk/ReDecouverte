import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getTransparentLogo } from "@/utils/removeBackground";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  /**
   * Déclinaison selon le fond (charte officielle Re-Découverte) :
   * - 'light'  : fond clair / crème #F7F3EB → logo secondaire 3 (R vert)
   * - 'orange' : fond orange #FF7A00 → logo secondaire 1 (R brun foncé)
   * - 'green'  : fond vert #135B38 → logo secondaire 2 (R crème)
   * - 'dark'   : fond sombre #332010 → logo secondaire 4 (R orange)
   * - 'principal' : logo principal horizontal (R + « e-Découverte »)
   *
   * Le fond uni de chaque fichier est automatiquement détouré
   * (transparence) pour une intégration naturelle sur n'importe quel fond.
   */
  variant?: "light" | "orange" | "green" | "dark" | "principal";
}

const SIZE_MAP: Record<string, string> = {
  sm: "h-8 w-auto",
  md: "h-12 w-auto",
  lg: "h-16 w-auto",
  xl: "h-24 w-auto",
};

const VARIANT_SRC: Record<NonNullable<LogoProps["variant"]>, string> = {
  light: "/logo/logo-secondaire-3.png",
  orange: "/logo/logo-secondaire-1.png",
  green: "/logo/logo-secondaire-2.png",
  dark: "/logo/logo-secondaire-4.png",
  principal: "/logo/logo-principal.png",
};

const VARIANT_ALT: Record<NonNullable<LogoProps["variant"]>, string> = {
  light: "Re-Découverte — logo",
  orange: "Re-Découverte — logo sur fond orange",
  green: "Re-Découverte — logo sur fond vert",
  dark: "Re-Découverte — logo sur fond sombre",
  principal: "Re-Découverte — Tourisme & Culture, Cameroun",
};

export function Logo({
  className,
  size = "md",
  variant = "light",
}: LogoProps) {
  const src = VARIANT_SRC[variant];
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getTransparentLogo(src).then((result) => {
      if (!cancelled) setTransparentSrc(result);
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <img
      src={transparentSrc ?? src}
      alt={VARIANT_ALT[variant]}
      className={cn(
        SIZE_MAP[size],
        "object-contain shrink-0 transition-opacity duration-300",
        transparentSrc ? "opacity-100" : "opacity-0",
        className
      )}
      draggable={false}
    />
  );
}
