const regexNom = /^[a-zA-ZÀ-ÿ ]{2,}$/;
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
  return regexNom.test(nom.trim());
}
export function validerQuantite(quantite) {
  return regexQuantite.test(quantite.trim());
}
export function validerPrix(prix) {
  return Number(prix) > 0 && regexPrix.test(prix.trim());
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
