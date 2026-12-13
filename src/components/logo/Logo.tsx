import { LogoSVG } from "./LogoSVG";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "light" | "orange" | "green" | "dark" | "mono";
}

const SIZE_MAP: Record<string, number> = {
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
};

export function Logo({
  className,
  size = "md",
  variant = "light",
}: LogoProps) {
  return (
    <LogoSVG
      width={SIZE_MAP[size]}
      height={SIZE_MAP[size]}
      variant={variant}
      className={className}
    />
  );
}
