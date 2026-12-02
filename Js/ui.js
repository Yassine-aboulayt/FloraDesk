const liste = document.getElementById("liste-plantes");
const modele = document.getElementById("modele-plante");
export function afficherPlantes(plantes) {
  liste.replaceChildren();
  document.getElementById("nombre-plantes").textContent =
    plantes.length + " plantes affichées";
  const etatVide = document.getElementById("etat-vide");
  etatVide.hidden = plantes.length > 0;
  etatVide.textContent = "Aucune plante trouvée.";
  for (const plante of plantes) {
    const carte = modele.content.cloneNode(true);
    if (plante.image) {
      const photo = document.createElement("img");
      photo.src = plante.image;
      photo.alt = plante.name;
      photo.loading = "lazy";
      photo.className = "w-full h-40 object-cover rounded mb-3 bg-green-50";
      photo.addEventListener("error", () => {
        photo.hidden = true;
      });
      carte.querySelector("article").prepend(photo);
    }
    carte.querySelector('[data-field="nom"]').textContent = plante.name;
    carte.querySelector('[data-field="scientifique"]').textContent =
      plante.scientificName;
    carte.querySelector('[data-field="categorie"]').textContent =
      plante.category;
    carte.querySelector('[data-field="exposition"]').textContent =
      "Exposition : " + plante.exposition;
    carte.querySelector('[data-field="prix"]').textContent =
      Number(plante.price).toFixed(2) + " DH";
    carte.querySelector('[data-field="quantite"]').textContent =
      "Stock : " + plante.quantity;
    carte.querySelector('[data-field="critique"]').hidden = plante.quantity > 5;
    carte.querySelector(".edit-btn").dataset.id = plante.id;
    carte.querySelector(".delete-btn").dataset.id = plante.id;
    liste.append(carte);
  }
}
export function ouvrirEdition(titre) {
  document.getElementById("edit-title").textContent = titre;
  const panneau = document.getElementById("edition-plante");
  panneau.hidden = false;
  panneau.scrollIntoView({ behavior: "smooth", block: "center" });
  document.getElementById("edit-name").focus({ preventScroll: true });
}
export function fermerEdition() {
  document.getElementById("edition-plante").hidden = true;
}
