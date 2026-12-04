import {
  validerNom,
  validerQuantite,
  validerPrix,
  validerImage,
  validerCategorie,
  validerExposition,
} from "./validation.js";
import { ouvrirEdition, fermerEdition } from "./ui.js";
import { afficherStatistiques } from "./dashboard.js";
import { appliquerFiltres } from "./filters.js";
import { sauvegarderPlantes } from "./inventory.js";

const formulaire = document.getElementById("form-plante");
const liste = document.getElementById("liste-plantes");
const nom = document.getElementById("edit-name");
const scientifique = document.getElementById("edit-scientific");
const categorie = document.getElementById("edit-category");
const exposition = document.getElementById("edit-exposure");
const quantite = document.getElementById("edit-quantity");
const prix = document.getElementById("edit-price");
const image = document.getElementById("edit-image");

function effacerErreurs() {
  formulaire.querySelectorAll('[id$="-error"]').forEach((erreur) => {
    erreur.textContent = "";
    const champ = document.getElementById(erreur.id.replace(/-error$/, ""));
    if (champ) champ.removeAttribute("aria-invalid");
  });
}
function afficherErreur(champ, texte) {
  document.getElementById(champ.id + "-error").textContent = texte;
  if (texte) champ.setAttribute("aria-invalid", "true");
  else champ.removeAttribute("aria-invalid");
}
export function initialiserGestion(plantes) {
  let planteSelectionnee = null;
  const boutonAjouter = document.getElementById("ajouter-plante");
  boutonAjouter.disabled = false;

  function actualiser() {
    sauvegarderPlantes(plantes);
    appliquerFiltres(plantes);
    afficherStatistiques(plantes);
  }

  liste.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest(".edit-btn");
    if (!bouton) return;
    planteSelectionnee = plantes.find(
      (plante) => String(plante.id) === bouton.dataset.id,
    );
    if (!planteSelectionnee) return;
    effacerErreurs();
    nom.value = planteSelectionnee.name;
    scientifique.value = planteSelectionnee.scientificName || "";
    categorie.value = planteSelectionnee.category;
    exposition.value = planteSelectionnee.exposition;
    quantite.value = planteSelectionnee.quantity;
    prix.value = planteSelectionnee.price;
    image.value = planteSelectionnee.image || "";
    ouvrirEdition("Modifier une plante");
  });

  liste.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest(".delete-btn");
    if (!bouton) return;
    const planteASupprimer = plantes.find(
      (plante) => String(plante.id) === bouton.dataset.id,
    );
    if (!planteASupprimer) return;
    if (!confirm("Supprimer " + planteASupprimer.name + " ?")) return;
    const index = plantes.findIndex(
      (plante) => plante.id === planteASupprimer.id,
    );
    if (index === -1) return;
    if (planteSelectionnee === planteASupprimer) {
      planteSelectionnee = null;
      formulaire.reset();
      effacerErreurs();
      fermerEdition();
    }
    plantes.splice(index, 1);
    actualiser();
  });

  boutonAjouter.addEventListener("click", () => {
    planteSelectionnee = null;
    formulaire.reset();
    effacerErreurs();
    ouvrirEdition("Ajouter une plante");
  });
  document
    .getElementById("annuler-plante")
    .addEventListener("click", fermerEdition);

  nom.addEventListener("input", () => {
    afficherErreur(
      nom,
      validerNom(nom.value)
        ? ""
        : "Le nom doit contenir au moins deux lettres.",
    );
  });
  quantite.addEventListener("input", () => {
    afficherErreur(
      quantite,
      validerQuantite(quantite.value)
        ? ""
        : "La quantité doit être un entier positif ou nul.",
    );
  });
  prix.addEventListener("input", () => {
    afficherErreur(
      prix,
      validerPrix(prix.value) ? "" : "Le prix doit être supérieur à zéro.",
    );
  });
  image.addEventListener("input", () => {
    afficherErreur(image, validerImage(image.value) ? "" : "URL invalide.");
  });

  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    effacerErreurs();
    if (!validerNom(nom.value)) {
      afficherErreur(nom, "Le nom doit contenir au moins deux lettres.");
      document.querySelector('#form-plante [aria-invalid="true"]')?.focus();
      return;
    }
    if (!validerCategorie(categorie.value)) {
      afficherErreur(categorie, "Choisissez une catégorie valide.");
      document.querySelector('#form-plante [aria-invalid="true"]')?.focus();
      return;
    }
    if (!validerExposition(exposition.value)) {
      afficherErreur(exposition, "Choisissez une exposition valide.");
      document.querySelector('#form-plante [aria-invalid="true"]')?.focus();
      return;
    }
    if (!validerQuantite(quantite.value)) {
      afficherErreur(
        quantite,
        "La quantité doit être un entier positif ou nul.",
      );
      document.querySelector('#form-plante [aria-invalid="true"]')?.focus();
      return;
    }
    if (!validerPrix(prix.value)) {
      afficherErreur(prix, "Le prix doit être supérieur à zéro.");
      document.querySelector('#form-plante [aria-invalid="true"]')?.focus();
      return;
    }
    if (!validerImage(image.value)) {
      afficherErreur(image, "Saisissez une URL HTTP ou HTTPS valide.");
      document.querySelector('#form-plante [aria-invalid="true"]')?.focus();
      return;
    }
    const nouvellePlante = {
      id: crypto.randomUUID(),
      name: nom.value.trim(),
      scientificName: scientifique.value.trim(),
      category: categorie.value,
      exposition: exposition.value,
      quantity: Number(quantite.value),
      price: Number(prix.value),
      image: image.value.trim(),
    };
    if (planteSelectionnee === null) {
      plantes.push(nouvellePlante);
    } else {
      planteSelectionnee.name = nouvellePlante.name;
      planteSelectionnee.scientificName = nouvellePlante.scientificName;
      planteSelectionnee.category = nouvellePlante.category;
      planteSelectionnee.exposition = nouvellePlante.exposition;
      planteSelectionnee.quantity = nouvellePlante.quantity;
      planteSelectionnee.price = nouvellePlante.price;
      planteSelectionnee.image = nouvellePlante.image;
    }
    actualiser();
    formulaire.reset();
    fermerEdition();
  });
}
