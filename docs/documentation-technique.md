# CartoDrone — documentation technique

> Remplacez chaque ligne en italique par votre texte, puis supprimez ce message.

## Description

ce site sert à présenter de façon  synoptique et intéractive, la cartographie d'un terrain et des propriétés du sol. Pour les élèves et agriculteurs en vue de savoir comment réalise une cartographie , une fosse pédologique et analyser un sol.

## Liens

- Site en ligne (GitHub Pages) : https://kokobopaule.github.io/cartodrone/
- Dépôt GitHub : https://github.com/kokobopaule/cartodrone.git
- Maquette (Figma) : https://www.figma.com/design/52nlytyIaBdHWYs7hQgjTr/Sans-titre?node-id=1-17&p=f&t=LvMPJs9DtQwvt8ej-0

## Arborescence

```
cartodrone/
├── README.md                 ← cette consigne (à renommer en CONSIGNE.md avant le rendu)
├── index.html                ← accueil : le projet et son intérêt
├── pages/
│   ├── cartographie.html     ← la cartographie par drone et GPS
│   ├── fosse.html            ← la réalisation de la fosse pédologique
│   ├── analyses.html         ← les analyses physico-chimiques du sol
│   ├── recommandation.html   ← l'outil de recommandation de cultures
│   ├── a-propos.html         ← vous, le contexte, les crédits
│   └── contact.html          ← le formulaire de contact amélioré
├── css/
│   └── style.css             ← UNE feuille de style pour toutes les pages
├── js/
│   ├── script.js             ← UN script pour toutes les pages
│   └── donnees.js            ← les données de l'outil : votre sol et les besoins des cultures
├── images/                   ← vos photos et illustrations, optimisées
├── videos/                   ← vos capsules vidéo, compressées
└── docs/
    ├── documentation-technique.md
    ├── rapport-fosse.md
    └── rapport-cartographie.md
```

## Pages et fonctionnalités

- index.html : page d'acceuil présentant le projet et son intérêt 
- cartographie.html : Explique comment la parcelle a été cartographiée avec un drone et un GPS: planification de la mission, collecte, traitement, carte obtenue et surface.
- Fosse.html : Explique comment réaliser une fosse pédologique et décrit les horizons
      observés (profondeur, couleur, texture, structure, racines), avec des photos,
      des capsules vidéo.
- analyse.html : Présente les analyses physico-chimiques des échantillons (pH, azote,
      phosphore, potassium, matière organique…) : méthode, résultats, interprétation. 
- recommandation.html : L'utilisateur choisit une culture. La page lui indique : si la culture peut réussir ou non dans les conditions actuelles du sol ;les quantités de chaque élément à ajouter (par hectare et pour la parcelle).      
- a-propos.html : Présentation de l'auteur, le contexte du projet (formation, cours de pédologie),les partenaires du terrain, les sources de vos données et les crédits ; des images et des vidéos.
- contact.html : Formulaire de contact 

## Choix techniques

### HTML

- Balises sémantiques utilisées : header , main , footer, section,
- Accessibilité : aria label ,  aria-live

### CSS

*Charte graphique (variables), mise en page (Flexbox, Grid), points de rupture choisis et pourquoi.*

### JavaScript

- *Menu : comment il fonctionne, au clavier compris.*
- *Outil de recommandation : les données (`donnees.js`), le calcul (formules, unités), l'affichage du résultat.*
- *Formulaire de contact : les champs ajoutés, la validation, les messages.*

### Performances

*Poids des images et des vidéos avant et après optimisation, score Lighthouse.*

## Tests réalisés

| Test | Outil | Résultat |
|---|---|---|
| Validation HTML (chaque page) | validator.w3.org | |
| Validation CSS | jigsaw.w3.org/css-validator | |
| Accessibilité | WAVE ou axe DevTools | |
| Navigateurs | Chrome, Firefox, Edge, Safari | |
| Appareils | téléphone, tablette, ordinateur | |
| Lighthouse | outils de développement de Chrome | |

## Difficultés rencontrées et solutions

*Au moins 3 : le symptôme, la cause, la correction.*

## Sources et crédits

*Sources des données agronomiques, des images, des vidéos et des musiques.*
