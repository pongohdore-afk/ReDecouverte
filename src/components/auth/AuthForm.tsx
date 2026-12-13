import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, Lock, User, Eye, EyeOff, Globe, MapPin } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { generateUserId, type UserProfile } from "@/utils/idGenerator";
import {
  sanitizeInput,
  isValidEmail,
  isValidPhone,
  isValidName,
  isValidPassword,
} from "@/utils/validation";
import { Logo } from "@/components/logo/Logo";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "register";

export function AuthForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<AuthMode>("register");
  const [profile, setProfile] = useState<UserProfile>("local");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (mode === "register" && !isValidName(sanitizeInput(name))) {
      newErrors.name = "Nom invalide (2 à 60 caractères, lettres uniquement)";
    }
    if (!isValidEmail(email.trim())) {
      newErrors.email = "Adresse e-mail invalide";
    }
    if (phone && !isValidPhone(phone)) {
      newErrors.phone = "Numéro de téléphone invalide";
    }
    if (!isValidPassword(password)) {
      newErrors.password =
        "Mot de passe : 8 caractères minimum, avec lettres et chiffres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulation d'authentification (V1 démo — backend à brancher en V2)
    const userId = generateUserId(profile);
    login({
      id: userId,
      name: sanitizeInput(name) || "Utilisateur",
      email: email.trim().toLowerCase(),
      phone: phone ? sanitizeInput(phone) : undefined,
      profile,
      isGuest: false,
      createdAt: new Date().toISOString(),
    });

    setIsSubmitting(false);
    navigate("/");
  };

  const handleGuestAccess = () => {
    const userId = generateUserId("local");
    login({
      id: userId,
      name: "Invité",
      email: "invite@re-decouverte.cm",
      profile: "local",
      isGuest: true,
      createdAt: new Date().toISOString(),
    });
    navigate("/");
  };

  const handleGoogleLogin = () => {
    // V1 : connexion Google simulée — à brancher sur OAuth en production
    const userId = generateUserId(profile);
    login({
      id: userId,
      name: "Utilisateur Google",
      email: "utilisateur@gmail.com",
      profile,
      isGuest: false,
      createdAt: new Date().toISOString(),
    });
    navigate("/");
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Logo principal + titre */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-5">
          <span className="bg-white rounded-3xl px-6 py-4 shadow-sm border border-[#332010]/8">
            <Logo size="xl" variant="principal" />
          </span>
        </div>
        <p className="text-sm text-[#332010]/60 font-outfit">
          Le Cameroun, ses cultures et ses villes — à portée de main.
        </p>
      </div>

      {/* Sélecteur de mode */}
      <div className="flex bg-white rounded-full p-1 border border-[#332010]/10 mb-6">
        <button
          type="button"
          onClick={() => setMode("register")}
          className={cn(
            "flex-1 py-2.5 rounded-full text-sm font-montserrat font-bold transition-all min-h-[44px]",
            mode === "register"
              ? "bg-[#135B38] text-white shadow"
              : "text-[#332010]/60"
          )}
        >
          Inscription
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          className={cn(
            "flex-1 py-2.5 rounded-full text-sm font-montserrat font-bold transition-all min-h-[44px]",
            mode === "login"
              ? "bg-[#135B38] text-white shadow"
              : "text-[#332010]/60"
          )}
        >
          Connexion
        </button>
      </div>

      {/* Choix du profil */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => setProfile("local")}
          className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all min-h-[44px]",
            profile === "local"
              ? "border-[#FF7A00] bg-[#FF7A00]/5"
              : "border-[#332010]/10 bg-white"
          )}
        >
          <MapPin
            className={cn(
              "w-6 h-6",
              profile === "local" ? "text-[#FF7A00]" : "text-[#332010]/40"
            )}
          />
          <span className="text-xs font-montserrat font-bold text-[#332010] text-center leading-tight">
            Habitant local
            <br />
            <span className="font-normal text-[#332010]/60">/ Touriste</span>
          </span>
          <span className="text-[10px] font-mono text-[#135B38] bg-[#135B38]/10 px-2 py-0.5 rounded-full">
            RD-2026-LOC-XXXX
          </span>
        </button>

        <button
          type="button"
          onClick={() => setProfile("diaspora")}
          className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all min-h-[44px]",
            profile === "diaspora"
              ? "border-[#FF7A00] bg-[#FF7A00]/5"
              : "border-[#332010]/10 bg-white"
          )}
        >
          <Globe
            className={cn(
              "w-6 h-6",
              profile === "diaspora" ? "text-[#FF7A00]" : "text-[#332010]/40"
            )}
          />
          <span className="text-xs font-montserrat font-bold text-[#332010] text-center">
            Diaspora
          </span>
          <span className="text-[10px] font-mono text-[#135B38] bg-[#135B38]/10 px-2 py-0.5 rounded-full">
            RD-2026-DIA-XXXX
          </span>
        </button>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === "register" && (
          <div>
            <label
              htmlFor="auth-name"
              className="block text-xs font-montserrat font-bold text-[#332010] mb-1.5 uppercase tracking-wide"
            >
              Nom complet
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#332010]/40" />
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. : Amina Ngo Bell"
                autoComplete="name"
                className="w-full bg-white border border-[#332010]/15 rounded-full pl-10 pr-4 py-3 text-sm font-outfit text-[#332010] placeholder:text-[#332010]/35 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent min-h-[48px]"
              />
            </div>
            {errors.name && (
              <p className="text-xs text-red-600 mt-1.5 font-montserrat">
                {errors.name}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className="block text-xs font-montserrat font-bold text-[#332010] mb-1.5 uppercase tracking-wide"
          >
            Adresse e-mail
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#332010]/40" />
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              autoComplete="email"
              inputMode="email"
              className="w-full bg-white border border-[#332010]/15 rounded-full pl-10 pr-4 py-3 text-sm font-outfit text-[#332010] placeholder:text-[#332010]/35 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent min-h-[48px]"
            />
          </div>
          {errors.email && (
            <p className="text-xs text-red-600 mt-1.5 font-montserrat">
              {errors.email}
            </p>
          )}
        </div>

        {mode === "register" && (
          <div>
            <label
              htmlFor="auth-phone"
              className="block text-xs font-montserrat font-bold text-[#332010] mb-1.5 uppercase tracking-wide"
            >
              Téléphone <span className="normal-case font-normal text-[#332010]/50">(optionnel)</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#332010]/40" />
              <input
                id="auth-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+237 6XX XX XX XX"
                autoComplete="tel"
                inputMode="tel"
                className="w-full bg-white border border-[#332010]/15 rounded-full pl-10 pr-4 py-3 text-sm font-outfit text-[#332010] placeholder:text-[#332010]/35 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent min-h-[48px]"
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1.5 font-montserrat">
                {errors.phone}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="auth-password"
            className="block text-xs font-montserrat font-bold text-[#332010] mb-1.5 uppercase tracking-wide"
          >
            Mot de passe
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#332010]/40" />
            <input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="8 caractères min., lettres + chiffres"
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              className="w-full bg-white border border-[#332010]/15 rounded-full pl-10 pr-12 py-3 text-sm font-outfit text-[#332010] placeholder:text-[#332010]/35 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent min-h-[48px]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#332010]/40 hover:text-[#332010] p-1"
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-600 mt-1.5 font-montserrat">
              {errors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#FF7A00] text-white font-montserrat font-bold text-sm py-3.5 rounded-full active:scale-[0.98] transition-transform disabled:opacity-50 min-h-[52px] shadow-lg shadow-[#FF7A00]/25"
        >
          {isSubmitting
            ? "Traitement en cours…"
            : mode === "register"
              ? "Créer mon compte"
              : "Se connecter"}
        </button>
      </form>

      {/* Séparateur */}
      <div className="flex items-center gap-3 my-6">
        <span className="flex-1 h-px bg-[#332010]/10" />
        <span className="text-xs text-[#332010]/40 font-montserrat">ou</span>
        <span className="flex-1 h-px bg-[#332010]/10" />
      </div>

      {/* Connexion Google */}
      <button
        type="button"
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-3 bg-white border border-[#332010]/15 text-[#332010] font-montserrat font-semibold text-sm py-3 rounded-full active:scale-[0.98] transition-transform min-h-[48px]"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.58v3h3.88c2.27-2.09 3.57-5.17 3.57-8.77z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.1z"
          />
          <path
            fill="#EA4335"
            d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.98 11.98 0 0 0 12 0 12 12 0 0 0 1.28 6.61l4.01 3.1C6.23 6.87 8.88 4.76 12 4.76z"
          />
        </svg>
        Continuer avec Google
      </button>

      {/* Accès invité */}
      <button
        type="button"
        onClick={handleGuestAccess}
        className="w-full mt-3 text-[#135B38] font-montserrat font-semibold text-sm py-3 rounded-full active:bg-[#135B38]/10 transition-colors min-h-[48px]"
      >
        Continuer en mode invité / démonstration
      </button>

      <p className="text-center text-[11px] text-[#332010]/40 mt-4 leading-relaxed">
        En vous inscrivant, vous acceptez nos conditions d'utilisation.
        <br />
        Vos données restent sur votre appareil (V1 démo).
      </p>
    </div>
  );
}
