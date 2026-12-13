import { Navbar } from "@/components/layout/Navbar";
import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/logo/Logo";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { LogOut, ClipboardList, Compass } from "lucide-react";

export default function Auth() {
  const { user, logout } = useAuth();

  if (user) {
    return (
      <div className="min-h-screen bg-[#F7F3EB] pb-20 md:pb-0">
        <Navbar />
        <main className="max-w-lg mx-auto px-4 pt-10">
          <div className="bg-white rounded-[2rem] border border-[#332010]/8 shadow-sm p-6 md:p-8 text-center">
            <div className="flex justify-center mb-4">
              <Logo size="lg" variant="light" />
            </div>
            <h1 className="font-baloo font-bold text-2xl text-[#135B38]">
              Bonjour, {user.name}
            </h1>
            <p className="text-sm text-[#332010]/60 mt-2">
              {user.profile === "local"
                ? "Habitant local / Touriste"
                : "Diaspora"}
              {user.isGuest && " · Mode invité"}
            </p>

            <div className="bg-[#F7F3EB] rounded-2xl px-5 py-4 mt-6">
              <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#332010]/50">
                Votre identifiant unique
              </p>
              <p className="font-mono font-bold text-lg text-[#135B38] mt-1 tracking-wide">
                {user.id}
              </p>
            </div>

            <div className="text-left mt-6 space-y-2 text-sm">
              <p className="flex justify-between border-b border-[#332010]/8 pb-2">
                <span className="text-[#332010]/50 font-montserrat text-xs uppercase tracking-wide">
                  E-mail
                </span>
                <span className="font-semibold text-[#332010]">{user.email}</span>
              </p>
              {user.phone && (
                <p className="flex justify-between border-b border-[#332010]/8 pb-2">
                  <span className="text-[#332010]/50 font-montserrat text-xs uppercase tracking-wide">
                    Téléphone
                  </span>
                  <span className="font-semibold text-[#332010]">{user.phone}</span>
                </p>
              )}
              <p className="flex justify-between">
                <span className="text-[#332010]/50 font-montserrat text-xs uppercase tracking-wide">
                  Membre depuis
                </span>
                <span className="font-semibold text-[#332010]">
                  {new Date(user.createdAt).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-8">
              <Link
                to="/explorer"
                className="flex items-center justify-center gap-2 bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-4 py-3 rounded-full active:scale-95 transition-transform min-h-[48px]"
              >
                <Compass className="w-4 h-4" />
                Explorer
              </Link>
              <Link
                to="/suivi"
                className="flex items-center justify-center gap-2 bg-[#135B38] text-white font-montserrat font-bold text-sm px-4 py-3 rounded-full active:scale-95 transition-transform min-h-[48px]"
              >
                <ClipboardList className="w-4 h-4" />
                Mon suivi
              </Link>
            </div>

            <button
              onClick={logout}
              className="mt-4 inline-flex items-center gap-2 text-[#332010]/60 hover:text-red-600 font-montserrat font-semibold text-sm px-4 py-2 rounded-full active:bg-red-50 transition-colors min-h-[44px]"
            >
              <LogOut className="w-4 h-4" />
              Se déconnecter
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EB] pb-20 md:pb-0">
      <Navbar />
      <main className="max-w-lg mx-auto px-4 pt-8 md:pt-12 pb-10">
        <AuthForm />
      </main>
    </div>
  );
}
