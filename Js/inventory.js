export async function chargerPlantes() {
  const reponse = await fetch("./Data/plants.json");
  if (!reponse.ok) throw new Error("Erreur HTTP " + reponse.status);
  const donnees = await reponse.json();
  return donnees.plants;
}

export function sauvegarderPlantes(plantes) {
  localStorage.setItem("floraDeskPlants", JSON.stringify(plantes));
}
export function lirePlantes() {
  const donnees = localStorage.getItem("floraDeskPlants");
  if (!donnees) return null;
  try {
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
  localStorage.setItem("floraDeskCity", ville);
}
export function lireVille() {
  return localStorage.getItem("floraDeskCity") || "Safi";
}
