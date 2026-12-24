import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import api from "./api";

interface AdminUser {
  email: string;
  role: string;
}

interface AuthState {
  user: AdminUser | null;
  loading: boolean;
  error: string;
}

const AuthContext = createContext<AuthState>({
  user: null,
  loading: true,
  error: "",
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      try {
        const response = await api.get<AdminUser>("/auth/me");
        if (!cancelled) setUser(response.data);
      } catch (err) {
        if (cancelled) return;

        if (axios.isAxiosError(err) &&
            (err.response?.status === 401 || err.response?.status === 403)) {
          setUser(null);
        } else {
          setError("Impossible de contacter l'API. Actualise la page.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void checkAuth();
    return () => { cancelled = true; };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
