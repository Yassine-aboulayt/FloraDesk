import { afficherPlantes } from "./ui.js";

export function initialiserFiltres(plantes) {
  const recherche = document.querySelector("#recherche");
  const category = document.querySelector("#categorie");
  const trie = document.querySelector("#tri");
  const aucunPlante = document.querySelector("#etat-vide");

  if (!recherche) return;

  function filtrer() {
    const value = recherche.value.toLowerCase().trim();
    const categorie = category.value;

    const resultat = plantes.filter((plante) => {
      const nomCorrespond = plante.name.toLowerCase().includes(value);
      const scientifiqueCorrespond = (plante.scientificName || "").toLowerCase().includes(value);

      return (
        (nomCorrespond || scientifiqueCorrespond) &&
        (categorie === "" || plante.category === categorie)
      );
    });

    const choix = trie.value;

    if (choix === "nom-asc") {
      resultat.sort((a, b) => a.name.localeCompare(b.name));
    } else if (choix === "nom-desc") {
      resultat.sort((a, b) => b.name.localeCompare(a.name));
    } else if (choix === "prix-asc") {
      resultat.sort((a, b) => a.price - b.price);
    } else if (choix === "prix-desc") {
      resultat.sort((a, b) => b.price - a.price);
    } else if (choix === "stock-asc") {
      resultat.sort((a, b) => a.quantity - b.quantity);
    } else if (choix === "stock-desc") {
      resultat.sort((a, b) => b.quantity - a.quantity);
    }

    afficherPlantes(resultat);

    if (aucunPlante) {
      aucunPlante.hidden = resultat.length > 0;
    }
  }

  recherche.addEventListener("input", filtrer);
  category.addEventListener("change", filtrer);
  trie.addEventListener("change", filtrer);

}
