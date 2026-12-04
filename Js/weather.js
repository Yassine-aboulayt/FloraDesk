import { sauvegarderVille, lireVille } from "./inventory.js";
const chargement = document.querySelector('#meteo [role="status"]');
const erreur = document.querySelector('#meteo [role="alert"]');
const contenu = document.querySelector("#meteo article");
const valeurs = contenu.querySelectorAll(".font-bold.text-green-900");
const conseil = contenu.querySelector(".bg-green-100 p");
const formulaire = document.querySelector("#meteo form");
const villeSelectionnee = document.getElementById("ville");
export async function chercherCoordonnees(ville) {
  const reponse = await fetch(
    "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(ville) +
      "&count=1&language=fr",
  );
  if (!reponse.ok) throw new Error("Erreur HTTP " + reponse.status);
  const donnees = await reponse.json();
  if (!Array.isArray(donnees.results) || donnees.results.length === 0)
    throw new Error("Ville introuvable");
  if (!Number.isFinite(donnees.results[0]?.latitude) ||
      !Number.isFinite(donnees.results[0]?.longitude))
    throw new Error("Coordonnées météo indisponibles");
  return {
    latitude: donnees.results[0].latitude,
    longitude: donnees.results[0].longitude,
  };
}
export async function chercherMeteo(latitude, longitude) {
  const reponse = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=" +
      latitude +
      "&longitude=" +
      longitude +
      "&current=temperature_2m,wind_speed_10m&daily=precipitation_sum&forecast_days=1&timezone=auto",
  );
  if (!reponse.ok) throw new Error("Erreur HTTP " + reponse.status);
  const donnees = await reponse.json();
  if (!Number.isFinite(donnees.current?.temperature_2m) ||
      !Number.isFinite(donnees.current?.wind_speed_10m) ||
      !Number.isFinite(donnees.daily?.precipitation_sum?.[0]))
    throw new Error("Données météo incomplètes");
  return {
    ...donnees.current,
    precipitation: donnees.daily.precipitation_sum[0],
  };
}
let derniereRecherche = 0;
export async function afficherMeteo(ville) {
  const recherche = ++derniereRecherche;
  try {
    chargement.hidden = false;
    erreur.hidden = true;
    contenu.hidden = true;
    const coordonnees = await chercherCoordonnees(ville);
    if (recherche !== derniereRecherche) return;
    const meteo = await chercherMeteo(
      coordonnees.latitude,
      coordonnees.longitude,
    );
    if (recherche !== derniereRecherche) return;
    valeurs[0].textContent = ville;
    valeurs[1].textContent = meteo.temperature_2m + " °C";
    valeurs[2].textContent = meteo.wind_speed_10m + " km/h";
    valeurs[3].textContent = meteo.precipitation + " mm";
    contenu.setAttribute("aria-label", "Conditions météo à " + ville);
    if (meteo.precipitation > 0)
      conseil.textContent = "Réduisez l'arrosage extérieur.";
    else if (meteo.temperature_2m >= 30)
      conseil.textContent = "Surveillez l'hydratation des plantes.";
    else if (meteo.wind_speed_10m >= 40)
      conseil.textContent = "Protégez les plantes fragiles.";
    else if (meteo.temperature_2m <= 5)
      conseil.textContent = "Protégez les plantes du froid.";
    else
      conseil.textContent = "Bonnes conditions pour l'entretien des plantes.";
    contenu.hidden = false;
    sauvegarderVille(ville);
  } catch (probleme) {
    if (recherche !== derniereRecherche) return;
    erreur.textContent = probleme.message;
    erreur.hidden = false;
    contenu.hidden = true;
  } finally {
    if (recherche === derniereRecherche) chargement.hidden = true;
  }
}
export function initialiserMeteo() {
  villeSelectionnee.value = lireVille();
  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    const ville = villeSelectionnee.value.trim();
    if (!ville) return;
    afficherMeteo(ville);
  });
}
