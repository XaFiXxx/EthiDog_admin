import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import api, { getApiError } from "../../api";
import Alert from "../../components/Alert";
import type { BreedGroupInput } from "../../types/BreedGroup";

export default function CreateBreedGroup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [description, setDescription] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const fciNumber = Number(number);
    if (!name.trim() || !Number.isInteger(fciNumber) || fciNumber < 1 || fciNumber > 10) {
      setError("Vérifie les champs obligatoires.");
      return;
    }

    // Le DTO envoyé à ASP.NET Core ne contient pas le slug ni l'identifiant.
    // Le backend génère le slug et applique ses propres règles métier.
    const dto: BreedGroupInput = {
      name: name.trim(),
      fciGroupNumber: fciNumber,
      description: description.trim() || null,
    };

    setSaving(true);
    setError("");

    try {
      await api.post("/breed-groups", dto);
      navigate("/breed-groups");
    } catch (err) {
      setError(getApiError(err, "L'enregistrement a échoué."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="max-w-3xl">
      <Link to="/breed-groups" className="mb-5 inline-block text-sm font-medium text-[#173F2B] hover:underline">
        ← Retour à la liste
      </Link>
      <div className="admin-panel p-5 sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-[#173F2B]">Nouveau groupe</h2>
        <Alert message={error} />

        <form onSubmit={handleSubmit}>
          <fieldset disabled={saving} className="space-y-5">

            <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
              <label className="block text-sm font-medium">
                Nom
                <input className="admin-field" required maxLength={100}
                  value={name} onChange={event => setName(event.target.value)} />
              </label>
              <label className="block text-sm font-medium">
                Numéro FCI
                <input className="admin-field" type="number" min={1} max={10} step={1} required
                  value={number} onChange={event => setNumber(event.target.value)} />
              </label>
            </div>

            <label className="block text-sm font-medium">
              Description (facultative)
              <textarea className="admin-field" rows={4} maxLength={1000}
                value={description} onChange={event => setDescription(event.target.value)} />
            </label>

            <div className="flex flex-wrap justify-end gap-3">
              <Link to="/breed-groups" className="admin-button-secondary">Annuler</Link>
              <button type="submit" className="admin-button" disabled={saving}>
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </fieldset>
        </form>

      </div>
    </section>
  );
}
