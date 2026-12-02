export function afficherStatistiques(plantes) {
  const references = plantes.filter((plante) => plante.quantity > 0).length;
  const stock = plantes.reduce((total, plante) => total + plante.quantity, 0);
  const valeur = plantes.reduce(
    (total, plante) => total + plante.quantity * plante.price,
    0,
  );
  document.getElementById("total-references").textContent = references;
  document.getElementById("total-stock").textContent = stock;
  document.getElementById("valeur-stock").textContent =
    valeur.toFixed(2) + " DH";
}
