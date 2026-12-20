# CartoDrone — documentation technique

> Remplacez chaque ligne en italique par votre texte, puis supprimez ce message.

## Description

ce site sert à présenter de façon  synoptique et intéractive, la cartographie d'un terrain et des propriétés du sol. Pour les élèves et agriculteurs en vue de savoir comment réalise une cartographie , une fosse pédologique et analyser un sol.

## Liens

- Site en ligne (GitHub Pages) :
- Dépôt GitHub : https://github.com/kokobopaule/cartodrone.git
- Maquette (Figma) : https://www.figma.com/design/52nlytyIaBdHWYs7hQgjTr/Sans-titre?node-id=0-1&p=f&t=LvMPJs9DtQwvt8ej-0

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

index.html : page d'acceuil présentant l'intérêt 

## Choix techniques

### HTML

*Balises sémantiques utilisées, accessibilité (textes alternatifs, labels, attributs `aria-*`…).*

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
