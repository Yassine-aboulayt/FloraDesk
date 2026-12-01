export async function chargerPlantes() {
  const reponse = await fetch("./Data/plants.json");
  if (!reponse.ok) throw new Error("Erreur HTTP " + reponse.status);
  const donnees = await reponse.json();
  return donnees.plants;
}
