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
  return donnees ? JSON.parse(donnees) : null;
}
export function sauvegarderVille(ville) {
  localStorage.setItem("floraDeskCity", ville);
}
export function lireVille() {
  return localStorage.getItem("floraDeskCity") || "Safi";
}
