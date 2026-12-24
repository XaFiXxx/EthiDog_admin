import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import Sidebar, { navigation } from "./Sidebar";
import Header from "./Header";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const pageTitle = navigation.find(item =>
    item.path === "/" ? location.pathname === "/"
      : location.pathname.startsWith(item.path)
  )?.label ?? "Administration";

  return (
    <div className="min-h-screen bg-[#F5F6F3] text-[#1D3326]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-[#173F2B] lg:flex">
        <Sidebar onNavigate={() => setMenuOpen(false)} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Fermer le menu" onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/40" />
          <aside className="relative flex h-full w-64 flex-col bg-[#173F2B]">
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="min-h-screen lg:pl-64">
        <Header pageTitle={pageTitle} onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
