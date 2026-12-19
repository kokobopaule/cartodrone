// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== Déclaration des constantes =====
const logo = document.querySelector("#logo");
const formulaireContact = document.querySelector("#formulaire-contact");
const champNom = document.querySelector("#nom");
const confirmation = document.querySelector("#confirmation");
const descriptionSuggestion = document.querySelector("#description-suggestion");
const boutonsSuggestions = document.querySelectorAll(".gestion") 
// ===== Page d'acceuil =====
document.getElementById("logo").style.color= "#f5f5f5";



 
// ===== MENU =====


// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====
function afficherSuggestion(evenement){
    descriptionSuggestion.textContent = evenement.currentTarget.dataset.description ;

};

boutonsSuggestions.forEach((bouton) =>{
    
    bouton.addEventListener ( "mouseover" , afficherSuggestion);
    bouton.addEventListener ( "focus" , afficherSuggestion);
    console.log(bouton);
});

// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
formulaireContact.addEventListener("submit" , function( evenement){
   evenement.preventDefault();
   let nom = champNom.value.trim();
   confirmation.textContent = ` Merci de nous avoir contacté  ${nom}! un expert vous répondra bientôt.`;
   formulaireContact.reset();
});