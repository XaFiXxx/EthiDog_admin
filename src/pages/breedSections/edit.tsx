import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api, { getApiError } from "../../api";
import Alert from "../../components/Alert";
import type { BreedSectionInput, BreedSection } from "../../types/BreedSection";
import type { BreedGroup } from "../../types/BreedGroup";

export default function EditBreedSection() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [description, setDescription] = useState("");
  const [groups, setGroups] = useState<BreedGroup[]>([]);
  const [breedGroupId, setBreedGroupId] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setLoadFailed(false);
      setError("");
      try {
        if (!id) { setError("Identifiant manquant."); setLoadFailed(true); return; }
        const response = await api.get<BreedSection>("/breed-sections/" + id);
        const groupResponse = await api.get<BreedGroup[]>("/breed-groups");
        if (cancelled) return;
        setName(response.data.name);
        setNumber(String(response.data.fciSectionNumber));
        setDescription(response.data.description ?? "");
        setGroups(groupResponse.data);
        setBreedGroupId(response.data.breedGroupId);
      } catch (err) {
        if (!cancelled) {
          setError(getApiError(err, "Impossible de charger les données."));
          setLoadFailed(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => { cancelled = true; };
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !id) return;

    const fciNumber = Number(number);
    if (!name.trim() || !Number.isInteger(fciNumber) || fciNumber < 1 || fciNumber > 2147483647 || !breedGroupId) {
      setError("Vérifie les champs obligatoires.");
      return;
    }

    // Le DTO envoyé à ASP.NET Core ne contient pas le slug ni l'identifiant.
    // Le backend génère le slug et applique ses propres règles métier.
    const dto: BreedSectionInput = {
      name: name.trim(),
      fciSectionNumber: fciNumber,
      description: description.trim() || null,
      breedGroupId,
    };

    setSaving(true);
    setError("");

    try {
      await api.put("/breed-sections/" + id, dto);
      navigate("/breed-sections");
    } catch (err) {
      setError(getApiError(err, "L'enregistrement a échoué."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="max-w-3xl">
      <Link to="/breed-sections" className="mb-5 inline-block text-sm font-medium text-[#173F2B] hover:underline">
        ← Retour à la liste
      </Link>
      <div className="admin-panel p-5 sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-[#173F2B]">Modifier la section</h2>
        <Alert message={error} />

        {loading ? <p role="status">Chargement...</p> : loadFailed ? null : (
          <>
            {groups.length === 0 && <p className="mb-4 text-sm">Aucun groupe disponible. <Link className="underline" to="/breed-groups/create">Créer un groupe</Link>.</p>}
            <form onSubmit={handleSubmit}>
              <fieldset disabled={saving || groups.length === 0} className="space-y-5">
                <label className="block text-sm font-medium">
                  Groupe FCI
                  <select className="admin-field" required value={breedGroupId}
                    onChange={event => setBreedGroupId(event.target.value)}>
                    <option value="">Sélectionne un groupe</option>
                    {groups.map(group => (
                      <option key={group.id} value={group.id}>{group.fciGroupNumber} — {group.name}</option>
                    ))}
                  </select>
                </label>
                <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
                  <label className="block text-sm font-medium">
                    Nom
                    <input className="admin-field" required maxLength={150}
                      value={name} onChange={event => setName(event.target.value)} />
                  </label>
                  <label className="block text-sm font-medium">
                    Numéro FCI
                    <input className="admin-field" type="number" min={1} max={2147483647} step={1} required
                      value={number} onChange={event => setNumber(event.target.value)} />
                  </label>
                </div>

                <label className="block text-sm font-medium">
                  Description (facultative)
                  <textarea className="admin-field" rows={4} maxLength={1000}
                    value={description} onChange={event => setDescription(event.target.value)} />
                </label>

                <div className="flex flex-wrap justify-end gap-3">
                  <Link to="/breed-sections" className="admin-button-secondary">Annuler</Link>
                  <button type="submit" className="admin-button" disabled={saving || groups.length === 0}>
                    {saving ? "Enregistrement..." : "Enregistrer"}
                  </button>
                </div>
              </fieldset>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
