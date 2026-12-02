const regexNom = /^\p{L}+(?:[ '’-]\p{L}+)*$/u;
const regexQuantite = /^[0-9]+$/;
const regexPrix = /^\d+([,.]\d+)?$/;
const regexImage = /^https?:\/\/\S+$/;
const categories = [
  "Plante d'intérieur",
  "Aromatique",
  "Arbre fruitier",
  "Succulente",
  "Plante ornementale",
];
const expositions = [
  "Soleil",
  "Plein soleil",
  "Mi-ombre",
  "Ombre",
  "Lumière indirecte",
];

export function validerNom(nom) {
  const valeur = nom.trim();
  return regexNom.test(valeur) && valeur.replace(/[^\p{L}]/gu, "").length >= 2;
}
export function validerQuantite(quantite) {
  return regexQuantite.test(quantite.trim()) && Number.isSafeInteger(Number(quantite));
}
export function validerPrix(prix) {
  return Number.isFinite(Number(prix)) && Number(prix) > 0 && regexPrix.test(prix.trim());
}
export function validerImage(image) {
  const valeur = image.trim();
  if (valeur === "") return true;
  if (!regexImage.test(valeur)) return false;
  try {
    const url = new URL(valeur);
    return (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname !== "" && url.username === "" && url.password === "";
  } catch {
    return false;
  }
}
export function validerCategorie(categorie) {
  return categories.includes(categorie);
}
export function validerExposition(exposition) {
  return expositions.includes(exposition);
}
