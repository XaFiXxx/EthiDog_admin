import { Link } from "react-router";

const modules = [
  { title: "Groupes FCI", description: "Créer et organiser les groupes de races.", path: "/breed-groups", icon: "▤" },
  { title: "Sections FCI", description: "Gérer les sections rattachées aux groupes.", path: "/breed-sections", icon: "▧" },
];

export default function Dashboard() {
  return (
    <>
      <h2 className="text-2xl font-bold text-[#173F2B]">Vue d'ensemble</h2>
      <p className="mb-8 mt-2 text-sm text-[#7A887E]">Accès aux modules de gestion du catalogue.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map(module => (
          <Link to={module.path} key={module.path} className="rounded-xl border border-[#E2E7DF] bg-white p-6 transition hover:border-[#799B80] hover:shadow-sm">
            <span aria-hidden="true" className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3EC] text-2xl">{module.icon}</span>
            <h3 className="font-bold text-[#173F2B]">{module.title}</h3>
            <p className="mt-2 text-sm text-[#7A887E]">{module.description}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#173F2B]">Gérer →</span>
          </Link>
        ))}
      </div>
    </>
  );
}
