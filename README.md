# Diagnost'IA

**Application de diagnostic et d'accompagnement à l'intégration de l'intelligence artificielle en entreprise.**

![Capture d'écran de Diagnost'IA](public/img/screen-app.png)

Diagnost'IA est une application web permettant aux entreprises d'identifier des opportunités d'utilisation de l'intelligence artificielle adaptées à leur activité, leur organisation et leurs besoins.

À partir d'un questionnaire, l'application génère automatiquement un diagnostic personnalisé ainsi qu'une feuille de route proposant des pistes d'amélioration et des actions concrètes pour intégrer progressivement l'IA dans les processus de l'entreprise.

## Objectifs du projet

L'objectif est de rendre l'intelligence artificielle plus accessible aux entreprises, notamment aux structures qui souhaitent découvrir ses possibilités sans disposer nécessairement de compétences techniques en interne.

L'application vise à :
- Identifier les tâches répétitives et les difficultés rencontrées par l'entreprise.
- Détecter des opportunités d'utilisation pertinentes de l'IA.
- Hiérarchiser les cas d'usage selon leur priorité et leur difficulté de mise en œuvre.
- Proposer un plan d'action progressif pour accompagner les premiers déploiements.

## Fonctionnalités

- **Questionnaire personnalisé** : collecte des informations relatives au secteur d'activité, à la taille de l'entreprise, aux services concernés, aux tâches répétitives, aux difficultés et aux objectifs.
- **Diagnostic IA** : analyse des réponses et génération d'une synthèse personnalisée.
- **Identification des opportunités** : propositions de cas d'usage avec description, bénéfices attendus, niveau de difficulté, priorité et points de vigilance.
- **Feuille de route** : génération d'un plan d'action structuré en trois phases de mise en œuvre.
- **Sauvegarde des diagnostics** : conservation des réponses et des résultats pour pouvoir retrouver un diagnostic ultérieurement.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React | Interface utilisateur |
| TypeScript | Typage et fiabilité du code |
| Vite | Environnement de développement et build |
| Tailwind CSS | Mise en forme et responsive design |
| Supabase | Base de données et persistance des diagnostics |
| Supabase Edge Functions | Exécution sécurisée de la logique de génération IA |
| OpenRouter | Accès à l'API de génération de texte |
| NVIDIA Nemotron | Modèle de langage utilisé pour les diagnostics |
| Lucide React | Bibliothèque d'icônes |

## Architecture et fonctionnement

Le fonctionnement de l'application repose sur plusieurs étapes :

1. L'utilisateur renseigne le questionnaire.
2. Les réponses sont enregistrées dans la base de données Supabase.
3. Une Edge Function récupère les réponses et construit une requête destinée au modèle d'IA.
4. Le modèle analyse les informations et retourne un résultat structuré au format JSON.
5. Le résultat est enregistré dans Supabase : synthèse, opportunités et plan d'action.
6. L'application récupère et affiche les résultats à l'utilisateur.

La génération IA est exécutée côté serveur via une Edge Function afin de ne pas exposer la clé API dans le navigateur.

## Installation et lancement

### Prérequis

- Node.js
- npm
- Un projet Supabase
- Une clé API OpenRouter

### Installation

Cloner le dépôt :

```bash
git clone https://github.com/maelle-lagarde/diagnost-ia.git
cd diagnost-ia
```

Installer les dépendances :

```bash
npm install
```

### Configuration des variables d'environnement

Créer un fichier `.env.local` à la racine du projet :

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Remplacer les valeurs par celles de votre projet Supabase.

### Configuration de Supabase

Le projet utilise une table `diagnostics` pour stocker :
- Les réponses au questionnaire.
- Le statut de génération.
- Les résultats du diagnostic.
- Le plan d'action.
- Les dates de création et de mise à jour.

Les règles de sécurité RLS permettent de limiter l'accès aux diagnostics à l'aide d'un identifiant de session.

Une Edge Function nommée `generate-diagnostic` assure la génération des résultats.

La clé API OpenRouter doit être configurée côté serveur dans les secrets Supabase :

```env
OPENROUTER_API_KEY=YOUR_OPENROUTER_API_KEY
```

Le modèle utilisé est `nvidia/nemotron-3.5-lightning:free`.

### Lancement en développement

```bash
npm run dev
```

L'application est alors accessible à l'adresse locale indiquée par Vite dans le terminal.

### Vérification du projet

Vérification TypeScript :

```bash
npm run typecheck
```

Build de production :

```bash
npm run build
```

## Pistes d'évolution

Plusieurs améliorations pourraient être envisagées dans une version ultérieure :

- Affiner la personnalisation des recommandations selon les métiers et les secteurs.
- Enrichir les cas d'usage avec des exemples d'outils et de solutions adaptés.
- Ajouter une fonctionnalité d'export du diagnostic en PDF.
- Permettre de comparer plusieurs diagnostics.
- Développer un espace de suivi des projets IA et de leur progression.
- Renforcer l'authentification et la gestion des accès pour un usage professionnel.

## À propos du projet

Diagnost'IA est un projet personnel de démonstration visant à explorer les possibilités de l'intelligence artificielle dans l'accompagnement des entreprises.

Il a été conçu et développé de bout en bout : définition du besoin, conception du parcours utilisateur, structuration des données, intégration des services, conception des prompts et tests fonctionnels.

**Projet réalisé par Maëlle Lagarde - 2026.**