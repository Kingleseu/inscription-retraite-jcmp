# Inscription - Grande Retraite des Jeunes (CMP)

Formulaire web multi-etapes pour l'inscription a la retraite des jeunes du Centre Missionnaire Philadelphie.

## Apercu

Ce projet fournit une interface d'inscription moderne avec:

- Un parcours en 6 etapes (Identite, Coordonnees, Participation, Paiement, Recapitulatif, Badge)
- Validation des champs cote client
- Date de naissance avec date picker (Flatpickr)
- Upload photo avec recadrage carre (Cropper.js) + compression automatique
- Upload de preuve de paiement (image/PDF)
- Generation d'un apercu de badge telechargeable (html2canvas)
- Sauvegarde temporaire de progression en sessionStorage

## Lancer le projet

Le projet est statique (HTML/CSS/JS), sans build obligatoire.

### Option 1: Ouvrir directement

Ouvrir le fichier [index.html](index.html) dans le navigateur.

### Option 2: Serveur local recommande

Depuis le dossier du projet:

```bash
python3 -m http.server 5500
```

Puis ouvrir:

```text
http://localhost:5500/index.html
```

## Structure du projet

```text
.
├── index.html
├── inscription_simulation.html
├── css/
│   ├── base.css
│   ├── badge.css
│   ├── buttons.css
│   ├── datepicker.css
│   ├── form.css
│   ├── payment.css
│   ├── recap.css
│   ├── stepper.css
│   ├── tokens.css
│   ├── uploads.css
│   └── utilities.css
└── js/
    ├── app.js
    ├── badge.js
    ├── datepicker.js
    ├── recap.js
    ├── state.js
    ├── stepper.js
    ├── storage.js
    ├── uploads.js
    └── validation.js
```

## Dependances externes (CDN)

Chargees dans [index.html](index.html):

- Bootstrap Icons
- Flatpickr + locale fr
- Cropper.js
- html2canvas
- Google Fonts (Poppins)

## Fichiers principaux

- [index.html](index.html): page principale du formulaire
- [js/app.js](js/app.js): initialisation globale et bindings d'evenements
- [js/validation.js](js/validation.js): validations par etape
- [js/uploads.js](js/uploads.js): photo profil, recadrage, compression, upload preuve
- [js/storage.js](js/storage.js): sauvegarde/restauration session
- [js/badge.js](js/badge.js): generation de l'etape badge

## Notes techniques

- Les donnees restent cote navigateur (aucune API backend incluse).
- Le recadrage photo est applique avant compression.
- La progression est conservee en session tant que l'onglet est actif.
- Si la case "Je ne fais partie d'aucun departement / cellule" est cochee, le champ departement est desactive.

## Ameliorations possibles

- Connecter un backend pour persister les inscriptions
- Ajouter des tests e2e (Playwright/Cypress)
- Ajouter une strategie offline (PWA)
- Ajouter i18n pour d'autres langues

## Licence

A definir.
