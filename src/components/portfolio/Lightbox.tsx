import { useEffect, useCallback } from "react";
import { CloseIcon } from "@/components/portfolio/icons";
import { cn } from "@/lib/utils";

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  src: string;
  caption: string;
}

export function Lightbox({ open, onClose, src, caption }: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md items-center justify-center p-4 flex"
      data-purpose="lightbox-view"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Aperçu grand format"
    >
      <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
        <button
          aria-label="Fermer la vue agrandie"
          className="absolute -top-12 right-0 text-white/80 hover:text-white text-sm uppercase tracking-wider font-bold flex items-center gap-1.5 bg-ink-800/80 px-3 py-1.5 rounded-full"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <span>Fermer</span>
          <CloseIcon className="w-4 h-4" />
        </button>
        <img
          alt="Aperçu grand format"
          className="max-h-[80vh] w-auto max-w-full rounded-lg shadow-2xl border border-white/10 object-contain"
          src={src}
        />
        <p className="text-sm font-semibold text-slate-300 mt-4 tracking-wide text-center">
          {caption}
        </p>
      </div>
    </div>
  );
}