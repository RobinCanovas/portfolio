# Robin Canovas · Portfolio

Mon site personnel : expériences, projets et formation, en français et en anglais.

**En ligne :** <https://robincanovas.github.io/portfolio/>

![Aperçu du site](public/robin-canovas-og.jpg)

## En bref

- **Stack** : Vite, React 19, TypeScript strict, Tailwind CSS v4, Framer Motion, Lucide.
- **Qualité** : tests unitaires et d'intégration avec Vitest et Testing Library ; typecheck, tests et build lancés par GitHub Actions sur chaque pull request et sur `main`.
- **Déploiement** : la branche `main` est publiée automatiquement sur GitHub Pages.
- **CV** : sources LaTeX dans [`cv/`](cv/), en français et en anglais.

## Démarrer

Prérequis : **Node.js 20+** (https://nodejs.org → version LTS).

```bash
npm install        # installe les dépendances
npm run logos      # télécharge les logos officiels des entreprises dans public/logos/
npm run dev        # http://localhost:5173
```

## Vérifier

```bash
npm test           # tests unitaires + intégration (Vitest + Testing Library)
npm run test:watch # tests en continu pendant le dev
npm run typecheck  # TypeScript strict
npm run check      # typecheck + tests + build : à lancer avant chaque push
npm run build      # build statique dans dist/
npm run preview    # sert dist/ en local
```

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Textes, expériences, projets, compétences, liens | `src/data/profile.ts` (anglais), `src/data/fr.ts` (français) |
| Textes d'interface | `src/i18n/ui.ts` (les deux langues) |
| Logos d'entreprise (fichiers locaux) | `public/logos/` (via `npm run logos`, ou déposer les vôtres) |
| CV / photo | `public/Robin-Canovas-CV.pdf`, `public/robin-canovas.jpg` |
| Démos de projets statiques | `public/projects/` |
| CV en LaTeX (sources et PDF) | `cv/` |
| Menus déroulants | `src/components/Navbar.tsx` |
| Palette de commandes (Ctrl K) | `src/components/CommandPalette.tsx` |

Les logos sont chargés dans cet ordre : fichier local → logo officiel distant → monogramme généré.

## Déploiement (GitHub Pages)

Le workflow `.github/workflows/ci.yml` lance typecheck, tests et build à chaque push/PR, puis déploie `main` sur GitHub Pages.
Une seule fois : GitHub → *Settings* → *Pages* → *Source* : **GitHub Actions**.
