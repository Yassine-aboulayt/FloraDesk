export async function chargerPlantes() {
  const reponse = await fetch("./Data/plants.json");
  if (!reponse.ok) throw new Error("Erreur HTTP " + reponse.status);
  const donnees = await reponse.json();
  return donnees.plants;
}

export function sauvegarderPlantes(plantes) {
  try {
    localStorage.setItem("floraDeskPlants", JSON.stringify(plantes));
  } catch (erreur) {
    console.warn("Impossible de sauvegarder les plantes sur cet appareil.", erreur);
  }
}
export function lirePlantes() {
  try {
    const donnees = localStorage.getItem("floraDeskPlants");
    if (!donnees) return null;
    const plantes = JSON.parse(donnees);
    if (!Array.isArray(plantes) || !plantes.every((plante) =>
      plante && typeof plante.name === "string" &&
      Number.isFinite(plante.price) && plante.price > 0 &&
      Number.isSafeInteger(plante.quantity) && plante.quantity >= 0
    )) return null;
    return plantes;
  } catch {
    return null;
  }
}
export function sauvegarderVille(ville) {
  try {
    localStorage.setItem("floraDeskCity", ville);
  } catch (erreur) {
    console.warn("Impossible de sauvegarder la ville sur cet appareil.", erreur);
  }
}
export function lireVille() {
  try {
    return localStorage.getItem("floraDeskCity") || "Safi";
  } catch {
    return "Safi";
  }
}
