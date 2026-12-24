import { useEffect, useState } from "react";
import { Link } from "react-router";
import api, { getApiError } from "../../api";
import Alert from "../../components/Alert";
import type { BreedSection } from "../../types/BreedSection";
import type { BreedGroup } from "../../types/BreedGroup";

export default function BreedSections() {
  const [items, setItems] = useState<BreedSection[]>([]);
  const [groups, setGroups] = useState<BreedGroup[]>([]);
  const [groupFilter, setGroupFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [refresh, setRefresh] = useState(0);

  // Charger les données lorsque la page s'ouvre ou qu'on clique sur Actualiser.
  useEffect(() => {
    let cancelled = false;

    async function fetchItems() {
      setLoading(true);
      setError("");
      setLoadFailed(false);
      try {
        const response = await api.get<BreedSection[]>("/breed-sections");
        const groupResponse = await api.get<BreedGroup[]>("/breed-groups");
        if (!cancelled) {
          setItems(response.data);
          setGroups(groupResponse.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(getApiError(err, "Impossible de charger la liste."));
          setLoadFailed(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void fetchItems();
    return () => { cancelled = true; };
  }, [refresh]);

  async function handleDelete(item: BreedSection) {
    if (deletingId || !window.confirm("Supprimer « " + item.name + " » ?")) return;

    setDeletingId(item.id);
    setError("");
    setSuccess("");

    try {
      await api.delete("/breed-sections/" + item.id);
      setItems(previous => previous.filter(value => value.id !== item.id));
      setSuccess("Section supprimée.");
    } catch (err) {
      setError(getApiError(err, "La suppression a échoué."));
    } finally {
      setDeletingId(null);
    }
  }

  // Le backend trie déjà les résultats par numéro FCI.
  // La recherche filtre les éléments déjà reçus, sans nouvelle requête HTTP.
  const filteredItems = items
    .filter(item => item.name.toLowerCase().includes(search.trim().toLowerCase()) && (!groupFilter || item.breedGroupId === groupFilter));

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#7A887E]">Organise les sections au sein de chaque groupe FCI.</p>
        {!loading && !loadFailed && groups.length > 0 && (
          <Link className="admin-button" to="/breed-sections/create">+ Nouvelle section</Link>
        )}
      </div>

      <Alert message={error} />
      <Alert message={success} type="success" />
      {!loading && !loadFailed && groups.length === 0 && <p className="mb-4 text-sm">Crée d’abord un <Link className="underline" to="/breed-groups">groupe FCI</Link>.</p>}

      <div className="admin-panel overflow-hidden">
        <div className="flex flex-wrap items-end gap-3 border-b border-[#E2E7DF] p-4 sm:px-5">
          <label className="min-w-[180px] flex-1 text-sm font-medium">
            Rechercher
            <input type="search" className="admin-field" placeholder="Nom..."
              value={search} onChange={event => setSearch(event.target.value)} />
          </label>
          <label className="min-w-[180px] text-sm font-medium">
            Groupe
            <select className="admin-field" value={groupFilter} onChange={event => setGroupFilter(event.target.value)}>
              <option value="">Tous les groupes</option>
              {groups.map(group => <option key={group.id} value={group.id}>{group.fciGroupNumber} — {group.name}</option>)}
            </select>
          </label>
          <button type="button" className="admin-button-secondary"
            disabled={loading || deletingId !== null}
            onClick={() => setRefresh(refresh + 1)}>
            Actualiser
          </button>
        </div>

        {loading ? (
          <p role="status" className="p-8 text-center text-sm text-[#7A887E]">Chargement...</p>
        ) : loadFailed ? (
          <p className="p-8 text-center text-sm text-[#7A887E]">Actualise la liste pour réessayer.</p>
        ) : filteredItems.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#7A887E]">
            {items.length ? "Aucun résultat." : "Aucun élément enregistré."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#F5F6F3] text-xs font-semibold text-[#64796A]">
                <tr>
                  <th scope="col" className="px-5 py-3">N° FCI</th>
                  <th scope="col" className="px-5 py-3">Nom</th>
                  <th scope="col" className="px-5 py-3">Groupe</th>
                  <th scope="col" className="px-5 py-3">Description</th>
                  <th scope="col" className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7DF]">
                {filteredItems.map(item => (
                  <tr key={item.id} className="hover:bg-[#FAFBF9]">
                    <td className="px-5 py-4 font-semibold text-[#173F2B]">{item.fciSectionNumber}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-1 break-all text-xs text-[#7A887E]">{item.slug}</p>
                    </td>
                    <td className="px-5 py-4">{groups.find(group => group.id === item.breedGroupId)?.name ?? "Groupe introuvable"}</td>
                    <td className="max-w-xs px-5 py-4 text-[#617466]">
                      <p className="line-clamp-2" title={item.description ?? undefined}>{item.description || "—"}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2 whitespace-nowrap">
                        {deletingId === null && <Link className="admin-button-secondary" to={"/breed-sections/edit/" + item.id}>Modifier</Link>}
                        <button className="admin-button-delete" type="button"
                          disabled={deletingId !== null} onClick={() => handleDelete(item)}>
                          {deletingId === item.id ? "Suppression..." : "Supprimer"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!loading && !loadFailed && (
          <p className="border-t border-[#E2E7DF] px-5 py-3 text-xs text-[#7A887E]">
            {filteredItems.length} / {items.length} éléments
          </p>
        )}
      </div>
    </section>
  );
}
