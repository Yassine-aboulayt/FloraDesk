export function afficherStatistiques(plantes) {
  const Refvalue = document.querySelector("#total-references");
  const stockValue = document.querySelector("#total-stock");
  const stockTotal = document.querySelector("#valeur-stock");

  if (!Refvalue) return;

  const statistiques = plantes.reduce((total, plant) => {
      total.references++;
      total.stock += plant.quantity;
      total.prix += plant.price * plant.quantity;

      return total;
    },
    { references: 0, stock: 0, prix: 0 }
  );

  Refvalue.textContent = statistiques.references;
  stockValue.textContent = statistiques.stock;
  stockTotal.textContent = statistiques.prix;
}
