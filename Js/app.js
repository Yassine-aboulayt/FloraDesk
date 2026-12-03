import { initialiserFiltres } from "./filters.js";
import { afficherMeteo, initialiserMeteo } from "./weather.js";
import { afficherStatistiques } from "./dashboard.js";
import { initialiserGestion } from "./crud.js";
import { chargerPlantes } from "./inventory.js";
import { afficherPlantes } from "./ui.js";

const plantes = await chargerPlantes();
afficherPlantes(plantes);
initialiserGestion(plantes);
initialiserFiltres(plantes);
afficherStatistiques(plantes);

afficherMeteo("Safi");
initialiserMeteo();
