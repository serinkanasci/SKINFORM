# Skinform — Plateforme de gestion des consentements

Application React (Vite) pour la gestion des consentements clients en instituts de beauté / centres laser.

## Stack

- **React 18** + **Vite 5**
- Zéro dépendance UI (styles inline)
- Polices : Cormorant Garamond + DM Sans (Google Fonts)

## Installation

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173)

## Identifiants démo

| Email | Mot de passe |
|---|---|
| demo@skinform.fr | demo1234 |

## Structure

```
src/
├── App.jsx                  # Racine : state global, routing, modals
├── main.jsx                 # Entry point React
├── data/
│   └── index.js             # Données mock + constantes
├── styles/
│   ├── global.css           # Reset + scrollbar
│   └── theme.js             # Couleurs + styles partagés
└── components/
    ├── Login.jsx            # Page de connexion
    ├── Sidebar.jsx          # Navigation latérale
    ├── Modal.jsx            # Composant modal générique
    ├── ClientTable.jsx      # Tableau clients réutilisable
    ├── SignatureCanvas.jsx  # Canvas de signature tactile/souris
    ├── Dashboard.jsx        # Page dashboard
    ├── Clients.jsx          # Page liste clients
    ├── Formulaires.jsx      # Page formulaires avec filtres
    ├── NouveauFormulaire.jsx # Page création formulaire
    ├── Equipe.jsx           # Page équipe
    ├── Parametres.jsx       # Page paramètres salon
    └── ClientForm.jsx       # Vue publique cliente (signature)
```

## Fonctionnalités V1

- [x] Login salon
- [x] Dashboard avec stats dynamiques
- [x] Liste clients avec recherche
- [x] Formulaires avec filtres (Tous / Signés / En attente / Expirés)
- [x] Création formulaire + ajout dynamique dans la liste
- [x] Gestion équipe + ajout de membres
- [x] Paramètres salon + abonnement
- [x] Vue cliente : OTP + signature manuscrite + validation
- [x] Modal lien de signature

## Roadmap V2

- [ ] Backend API (Node.js / Express ou Supabase)
- [ ] Authentification JWT réelle
- [ ] Envoi email (Resend / Sendgrid)
- [ ] Génération PDF signé (pdf-lib)
- [ ] Stockage photos avant/après
- [ ] Fiches de suivi de séances
- [ ] RGPD : export données, droit à l'oubli
