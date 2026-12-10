export function sauvegarderPlantes(plants) {
  localStorage.setItem("floraDeskPlants", JSON.stringify(plants));
}
export async function chargerPlantes() {
    const aucunPlants = document.querySelector("#etat-vide");

    try {
    let plants;
    const storage = localStorage.getItem("floraDeskPlants");

    if (storage) {
          plants = JSON.parse(storage);
    }else{
        const response = await fetch("./Data/plants.json");

        if (!response.ok) {
          throw new Error("Impossible de charger plants.json");
        }

        const resultat = await response.json();
        plants = resultat.plants;
        sauvegarderPlantes(plants);
    }

    if (aucunPlants) {
        aucunPlants.hidden = plants.length > 0;
    }

    return plants;
    } catch (error) {
    console.log(error.message);

    if (aucunPlants) {
        aucunPlants.hidden = false;
    }
    return [];
  }
}
