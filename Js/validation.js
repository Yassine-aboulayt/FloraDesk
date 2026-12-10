export function validation(plantes){
    const nom =document.querySelector("#edit-name");
    const scientifique = document.querySelector("#edit-scientific");
    const formPlante = document.querySelector("#form-plante");
    const quantity = document.querySelector("#edit-quantity")
    const prix = document.querySelector("#edit-price")
    const erreurTitre = document.querySelector("#edit-name-error")
    const erreurScientifique = document.querySelector("#edit-scientific-error")
    const erreurQuantite = document.querySelector("#edit-quantity-error")
    const erreurPrix = document.querySelector("#edit-price-error")
    
    const regex = /^[A-Za-zÀ-ÿ ]+$/ ;
    const regexQuantite = /^(0|[1-9]\d{0,3})$/;
    const regexPrix = /^\d{1,6}(.\d{1,2})?$/;
    
    
        if (!regex.test(nom.value.trim())) {
          erreurTitre.textContent = "Le nom doit contenir uniquement des lettres et des espaces.";
          return false;
        }
        if(!regex.test(scientifique.value.trim())){
            erreurScientifique.textContent = "Saisissez un nom scientifique avec des lettres et des espaces.";
            return false;
        }
         if (!regexQuantite.test(quantity.value.trim())) { 
          erreurQuantite.textContent = "Saisissez un entier de 0 à 9999.";
          return; 
        }
        if (!regexPrix.test(prix.value.trim())) {
          erreurPrix.textContent = "Saisissez un prix valide.";
           return; 
          }



        
        for (const plant of plantes) {
          const nomDouble = plant.name.toLowerCase() === nom.value.trim().toLowerCase();
          if (nomDouble && String(plant.id) !== formPlante.dataset.id) {
          alert("Cette plante existe déjà.");
          return false;
        }
      }
      erreurTitre.textContent = "";
      erreurQuantite.textContent = "";
      erreurPrix.textContent = "";
      erreurScientifique.textContent = "";
      return true
}
