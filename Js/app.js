import { chargerPlantes, lirePlantes, lireVille } from "./inventory.js";
import { afficherPlantes } from "./ui.js";
import { afficherStatistiques } from "./dashboard.js";
import { initialiserGestion } from "./crud.js";
import { initialiserFiltres } from "./filters.js";
import { afficherMeteo, initialiserMeteo } from "./weather.js";

const message = document.getElementById("message-plantes");
try {
  message.textContent = "Chargement des plantes...";
  let plantes = lirePlantes();
  if (plantes === null) plantes = await chargerPlantes();
  afficherPlantes(plantes);
  afficherStatistiques(plantes);
  initialiserGestion(plantes);
  initialiserFiltres(plantes);
  message.textContent = "";
} catch (erreur) {
  message.textContent =
    "Impossible de charger les plantes. Veuillez réessayer.";
  console.error(erreur);
}

afficherMeteo(lireVille());
initialiserMeteo();
