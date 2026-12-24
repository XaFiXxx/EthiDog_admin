import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

// Identity utilise des cookies. Les requêtes qui modifient les données
// doivent également transmettre le jeton CSRF fourni par le serveur.
api.interceptors.request.use(async (config) => {
  const method = config.method?.toUpperCase();

  if (method === "POST" || method === "PUT" ||
      method === "PATCH" || method === "DELETE") {
    const response = await api.get<{ token: string }>("/auth/csrf");
    config.headers.set("X-CSRF-TOKEN", response.data.token);
  }

  return config;
});

type ApiError = {
  message?: string;
  title?: string;
  errors?: Record<string, string[]>;
};

export function getApiError(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiError>(error)) {
    const response = error.response;
    const data = response?.data;

    if (response?.status === 401) return "Session expirée. Reconnecte-toi.";
    if (response?.status === 403) return "Accès refusé.";
    if (data?.errors) return Object.values(data.errors).flat().join(" ");
    if (data?.message) return data.message;
    if (response?.status === 400) return "Requête invalide ou jeton CSRF expiré.";
    if (response?.status === 404) return "Élément introuvable.";
  }
  return fallback;
}

export default api;
