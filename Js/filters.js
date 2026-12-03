import { afficherPlantes } from "./ui.js";
const recherche = document.getElementById("recherche");
const categorie = document.getElementById("categorie");
const tri = document.getElementById("tri");

export function rechercherPlantes(plantes, texte) {
  const valeur = texte.toLowerCase().trim();
  return plantes.filter((plante) => {
    const nom = plante.name.toLowerCase();
    const scientifique = (plante.scientificName || "").toLowerCase();
    return nom.includes(valeur) || scientifique.includes(valeur);
  });
}
export function filtrerPlantes(plantes, choix) {
  if (choix === "") return plantes;
  return plantes.filter((plante) => plante.category === choix);
}
export function trierPlantes(plantes, choix) {
  const resultat = [...plantes];
  if (choix === "nom-asc")
    resultat.sort((a, b) => a.name.localeCompare(b.name));
  else if (choix === "nom-desc")
    resultat.sort((a, b) => b.name.localeCompare(a.name));
  else if (choix === "prix-asc") resultat.sort((a, b) => a.price - b.price);
  else if (choix === "prix-desc") resultat.sort((a, b) => b.price - a.price);
  else if (choix === "stock-asc")
    resultat.sort((a, b) => a.quantity - b.quantity);
  else if (choix === "stock-desc")
    resultat.sort((a, b) => b.quantity - a.quantity);
  return resultat;
}
export function appliquerFiltres(plantes) {
  let resultat = [...plantes];
  resultat = rechercherPlantes(resultat, recherche.value.trim());
  resultat = filtrerPlantes(resultat, categorie.value);
  resultat = trierPlantes(resultat, tri.value);
  afficherPlantes(resultat);
}
export function initialiserFiltres(plantes) {
  recherche.addEventListener("input", () => appliquerFiltres(plantes));
  categorie.addEventListener("change", () => appliquerFiltres(plantes));
  tri.addEventListener("change", () => appliquerFiltres(plantes));
}
