import { cn } from "@/lib/utils";

interface LogoSVGProps {
  className?: string;
  width?: number | string;
  height?: number | string;
  /**
   * Context-aware color variant.
   * - 'light': On cream/white background — R in green (#135B38), plane in orange (#FF7A00)
   * - 'orange': On orange background — monogram in dark (#332010)
   * - 'green': On green background — monogram in cream/white (#F7F3EB)
   * - 'dark': On dark background (#332010) — monogram in orange (#FF7A00)
   * - 'mono': Single color (uses currentColor)
   */
  variant?: "light" | "orange" | "green" | "dark" | "mono";
}

export function LogoSVG({
  className,
  width = 48,
  height = 48,
  variant = "light",
}: LogoSVGProps) {
  const getColors = () => {
    switch (variant) {
      case "light":
        return { r: "#135B38", plane: "#FF7A00", trail: "#FF7A00" };
      case "orange":
        return { r: "#332010", plane: "#332010", trail: "#332010" };
      case "green":
        return { r: "#F7F3EB", plane: "#F7F3EB", trail: "#F7F3EB" };
      case "dark":
        return { r: "#FF7A00", plane: "#FF7A00", trail: "#FF7A00" };
      case "mono":
      default:
        return { r: "currentColor", plane: "currentColor", trail: "currentColor" };
    }
  };

  const { r, plane, trail } = getColors();

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block shrink-0", className)}
      aria-label="Re-Découverte"
      role="img"
    >
      <defs>
        <filter
          id="logo-shadow"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-opacity="0.15" />
        </filter>
      </defs>

      {/* Monogram "R" — vertical stem + bowl + leg */}
      <path
        d="M8 2V30h2c2.2 0 4-1.8 4-4V8h6c4.4 0 8-3.6 8-8S20.4 0 16 0H8z"
        fill={r}
        filter="url(#logo-shadow)"
      />
      {/* Inner negative space of the R bowl — cutout */}
      <path
        d="M12 8h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4z"
        fill="inherit"
      />

      {/* Airplane body */}
      <path
        d="M11 13.5l2.5-1.5 1 1.5 2.5 1 1.5 2.5-1 1-2.5-1-1-1.5-2.5 1.5z"
        fill={plane}
        filter="url(#logo-shadow)"
      />
      {/* Airplane wing (top) */}
      <path
        d="M11.5 12.5l-1.5-1 0.5-0.5 1.5 1z"
        fill={plane}
        filter="url(#logo-shadow)"
      />
      {/* Airplane wing (bottom) */}
      <path
        d="M13 15.5l-1 1.5-0.5-0.5 1-1.5z"
        fill={plane}
        filter="url(#logo-shadow)"
      />
      {/* Curved trail behind the plane */}
      <path
        d="M0 16c2 0 4-1 6-2 2-1 4-1 6-1 1 0 2 0.5 3 1 1 0.5 2 1 3 1.5 1 0.5 2 1 3 1.5"
        fill="none"
        stroke={trail}
        strokeWidth="2.5"
        strokeLinecap="round"
        filter="url(#logo-shadow)"
      />
    </svg>
  );
}
