import { useState } from "react";
import { NavLink } from "react-router";
import api from "../api";

const LOGO = "/src/img/Logo.png";

export const navigation = [
  { label: "Tableau de bord", icon: "▦", path: "/" },
  { label: "Groupes FCI", icon: "▤", path: "/breed-groups" },
  { label: "Sections FCI", icon: "▧", path: "/breed-sections" },
];

export default function Sidebar({ onNavigate }: { onNavigate: () => void }) {
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      await api.post("/auth/logout");
      window.location.replace("/login");
    } catch {
      setLogoutError("Impossible de se déconnecter.");
      setLoggingOut(false);
    }
  }

  return (
    <>
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-5">
        <img
          src={LOGO}
          alt=""
          onError={event => { event.currentTarget.style.display = "none"; }}
          className="h-12 w-12 shrink-0 object-contain"
        />

        <div>
          <p className="text-lg font-bold tracking-tight text-white">
            Ethi<span className="text-[#D6AB73]">Dog</span>
          </p>

          <p className="text-xs text-[#A7BFAF]">
            Administration
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Navigation principale"
        className="flex-1 space-y-1 px-3 py-6"
      >
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#789A83]">
          Gestion
        </p>

        {navigation.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition " +
              (isActive ? "bg-white/10 font-semibold text-white" : "text-[#C6D8CB] hover:bg-white/10 hover:text-white")
            }
          >
            <span aria-hidden="true" className="w-6 text-center text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Déconnexion */}
      <div className="border-t border-white/10 p-4">
        {logoutError && (
          <p
            role="alert"
            className="mb-3 rounded-lg bg-red-500/15 p-3 text-xs text-red-200"
          >
            {logoutError}
          </p>
        )}

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#C6D8CB] transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span aria-hidden="true" className="text-lg">
            ↪
          </span>

          {loggingOut
            ? "Déconnexion..."
            : "Se déconnecter"}
        </button>
      </div>
    </>
  );
}
