import { sauvegarderPlantes } from "./inventory.js";
import { afficherPlantes, ouvrirEdition, fermerEdition } from "./ui.js";
import { validation } from "./validation.js";

export function initialiserGestion(plantes) {
  const formulaire = document.getElementById("form-plante");
  const liste = document.getElementById("liste-plantes");
  const boutonAjouter = document.getElementById("ajouter-plante");
  const nom = document.getElementById("edit-name");
  const scientifique = document.getElementById("edit-scientific");
  const categorie = document.getElementById("edit-category");
  const exposition = document.getElementById("edit-exposure");
  const quantite = document.getElementById("edit-quantity");
  const prix = document.getElementById("edit-price");
  const image = document.getElementById("edit-image");

  boutonAjouter.disabled = false;
  boutonAjouter.addEventListener("click", () => {
    formulaire.reset();
    delete formulaire.dataset.id;
    ouvrirEdition("Ajouter une plante");
  });
  document.getElementById("annuler-plante").addEventListener("click", fermerEdition);

  liste.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest(".edit-btn");
    if (!bouton) return;

    const plante = plantes.find((element) => String(element.id) === bouton.dataset.id);
    if (!plante) return;

    nom.value = plante.name;
    scientifique.value = plante.scientificName || "";
    categorie.value = plante.category;
    exposition.value = plante.exposition;
    quantite.value = plante.quantity;
    prix.value = plante.price;
    image.value = plante.image || "";
    formulaire.dataset.id = plante.id;
    ouvrirEdition("Modifier une plante");
  });

  liste.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest(".delete-btn");
    if (!bouton) return;
    if (!confirm("Supprimer cette plante ?")) return;

    const plantesRestantes = plantes.filter(
      (plante) => String(plante.id) !== bouton.dataset.id,
    );
    plantes.length = 0;
    for (const plante of plantesRestantes) {
      plantes.push(plante);
    }
    sauvegarderPlantes(plantes);
    afficherPlantes(plantes);
  });

  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    if (!validation(plantes)) return;

    const id = formulaire.dataset.id;
    const nouvellePlante = {
      name: nom.value.trim(),
      scientificName: scientifique.value.trim(),
      category: categorie.value,
      exposition: exposition.value,
      quantity: Number(quantite.value),
      price: Number(prix.value),
      image: image.value,
    };
    if (id) {
      const plante = plantes.find((element) => String(element.id) === id);
      if (!plante) return;
      Object.assign(plante, nouvellePlante);
      alert("La plante a été modifiée.");
    } else {
      nouvellePlante.id = Date.now();
      plantes.push(nouvellePlante);
      alert("La plante a été ajoutée.");
    }

    sauvegarderPlantes(plantes);
    delete formulaire.dataset.id;
    afficherPlantes(plantes);
    formulaire.reset();
    fermerEdition();
  });
}
