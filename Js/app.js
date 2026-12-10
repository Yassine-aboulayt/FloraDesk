import { chargerPlantes } from "./inventory.js";
import { afficherPlantes } from "./ui.js";
import { afficherStatistiques } from "./dashboard.js";
import { initialiserGestion } from "./crud.js";
import { initialiserFiltres } from "./filters.js";
import { loadweather, searchcity } from "./weather.js";

const plantes = await chargerPlantes();
afficherStatistiques(plantes);
afficherPlantes(plantes);
initialiserGestion(plantes);
initialiserFiltres(plantes);

if (document.querySelector("#meteo form")) {
  searchcity();
  loadweather("Safi");
}
