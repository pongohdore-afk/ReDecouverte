import { Link, useLocation } from "react-router-dom";
import { Home, Compass, ClipboardList, User } from "lucide-react";
import { Logo } from "@/components/logo/Logo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { path: "/", label: "Accueil", icon: Home },
  { path: "/explorer", label: "Explorer", icon: Compass },
  { path: "/suivi", label: "Suivi", icon: ClipboardList },
  { path: "/connexion", label: "Profil", icon: User },
];

export function Navbar() {
  const location = useLocation();

  return (
    <>
      {/* Desktop / Tablet top bar */}
      <header className="sticky top-0 z-50 hidden md:block bg-[#F7F3EB]/90 backdrop-blur-md border-b border-[#332010]/10 safe-top">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <Logo size="sm" variant="light" />
            <span className="font-baloo font-bold text-xl text-[#135B38] group-hover:text-[#FF7A00] transition-colors">
              Re-Découverte
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-montserrat font-semibold transition-all",
                    isActive
                      ? "bg-[#135B38] text-white"
                      : "text-[#332010]/70 hover:text-[#135B38] hover:bg-[#135B38]/10"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-50 md:hidden bg-[#F7F3EB]/95 backdrop-blur-md border-b border-[#332010]/10 safe-top">
        <div className="px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Logo size="sm" variant="light" />
            <span className="font-baloo font-bold text-lg text-[#135B38]">
              Re-Découverte
            </span>
          </Link>
          <Link
            to="/connexion"
            className="flex items-center gap-1.5 bg-[#FF7A00] text-white text-xs font-montserrat font-semibold px-3 py-2 rounded-full active:scale-95 transition-transform"
          >
            <User className="w-3.5 h-3.5" />
            Connexion
          </Link>
        </div>
      </header>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#332010]/10 safe-bottom">
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-[10px] font-montserrat font-semibold transition-colors min-h-[44px]",
                  isActive ? "text-[#FF7A00]" : "text-[#332010]/60"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "scale-110")} />
                {item.label}
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-[#FF7A00] -mt-0.5" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
