export function render(plants) {
    const list = document.querySelector("#liste-plantes");
    let html = "";

    plants.forEach((plant,i) => {
        html += `<div class="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
        <article class="bg-white border rounded-lg p-4">
          <h3
            id="name-${i}"
            class="font-bold text-green-900"
          ></h3>

          <p
            id="sci-${i}"
            class="text-sm italic text-gray-500"
          ></p>

          <p
            id="info-${i}"
            class="text-sm text-gray-500 mt-2"
          ></p>

          <p
            id="price-${i}"
            class="text-green-900 mt-3"
          ></p>

          <p
            id="low-${i}"
            hidden
            class="text-red-700 mt-2"
          >
            Stock critique
          </p>

          <div class="flex gap-2 mt-3">
            <button
              id="modifier-${i}"
              type="button"
              class="border rounded p-1 focus:ring-2"
            >
              Modifier
            </button>

            <button
              id="supprimer-${i}"
              type="button"
              class="border rounded p-1 text-red-700 focus:ring-2"
            >
              Supprimer
            </button>
          </div>
        </article>
      </div>
    `;
    });
    list.innerHTML = html

    plants.forEach((plant,i)=> {
        document.querySelector("#name-" + i).textContent = plant.name;
        document.querySelector("sci-" + i).textContent = plant.scientificName || "";
        document.querySelector("#info-" + i).textContent = `${plant.category} · ${plant.exposition}`;
        document.querySelector("#price-" + i).textContent = `${plant.category} DH | Stock : ${plant.quantity}`;
        document.querySelector("#low-" + i).hidden = plant.quantity > 5;
        document.querySelector("#modifier-" + i).setAttribute(
            "aria-label",
            "modifier " + plant.name
        );
        document.querySelector("#supprimer-" + i).setAttribute(
            "aria-label",
            "supprimer " + plant.name
        );
    });

    document.querySelector("#nombre-plantes").textContent = `${plantes.length} plantes`;
    document.querySelector("#etat-vide").textContent = "Aucune plante à afficher. Ajoutez une plante ou changez les filtres.";
}
