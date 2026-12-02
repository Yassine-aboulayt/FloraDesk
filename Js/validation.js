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
  return image.trim() === "" || regexImage.test(image.trim());
}
export function validerCategorie(categorie) {
  return categories.includes(categorie);
}
export function validerExposition(exposition) {
  return expositions.includes(exposition);
}
