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
export function stats(plants) {
    const values = document.querySelectorAll("#tableau article p.text-2xl"
);
const stock = plants.reduce((total, plant)=>{
    return total + plant.quantity;
}, 0);
const value = plants.reduce((total, plant)=>{
    return total + plant.price * plant.quantity;
}, 0);

value[0].textContent = plants.length;
value[1].textContent = stock;
value[2].textContent = `${value} DH`;
}

export function critical(plants){
    const low = plants.filter(plant => plant.quantity <= 5);
    const values = document.querySelectorAll("##tableau article p.text-2xl");
    values[3].textContent = low.length;
    let html = "";

    low.forEach((plant, i)=>{
        if (i<4){
            document.querySelector("#stock-" + i).textContent = `${plant.name} : ${plant.quantity} unite(s)`
        }
    });
}

export function open(plant) {
    document.querySelectorAll("#form-plante input, #form-plante select").forEach(field=>{
        field.value = "";
    });
    document.querySelector("#edit-title").textContent = "Ajouter une plante";
    document.querySelector("#edit-quantity").value = "0";
    if(plant){
        document.querySelector("#edit-title").textContent = "Modifier une plante";
        document.querySelector("#edit-name").value = plant.name;
        document.querySelector("#edit-scientific").value = plant.scientificName || "";
        document.querySelector("#edit-category").value = plant.category;
        document.querySelector("#edit-exposure").value = plant.exposition;
        document.querySelector("#edit-quantity").value = plant.quantity;
        document.querySelector("#edit-price").value = plant.price;
        document.querySelector("#edit-image").value = plant.image || "";
    }
    document.querySelector("#edition-plante").hidden = false;
    document.querySelector("#edit-name").focus();
}
