import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { UserProfile } from "@/utils/idGenerator";

export interface AuthUser {
  id: string; // RD-2026-LOC-XXXX ou RD-2026-DIA-XXXX
  name: string;
  email: string;
  phone?: string;
  profile: UserProfile;
  isGuest: boolean;
  createdAt: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "rd_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  // Restauration de la session depuis le stockage local
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser;
        // Validation basique de l'intégrité des données stockées
        if (parsed.id && /^RD-2026-(LOC|DIA)-[A-Z0-9]{4}$/.test(parsed.id)) {
          setUser(parsed);
        }
      }
    } catch {
      // Données corrompues — on ignore et on repart proprement
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const login = (authUser: AuthUser) => {
    setUser(authUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
    } catch {
      // localStorage indisponible — session en mémoire uniquement
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: user !== null, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return ctx;
}
