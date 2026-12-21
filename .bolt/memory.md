# Project memory

## Product intent & audience

- **Diagnost'IA** : app web (Vite + React) proposant un diagnostic simple et pédagogique pour identifier des cas d'usage de l'IA dans une organisation.
- Audience : dirigeants et responsables d'entreprises (non experts IA).
- Parcours : accueil → questionnaire multi-étapes → page résultats (diagnostic généré par IA) → plan d'action priorisé.
- Étape 1 livrée : accueil (boutons « Démarrer mon diagnostic » en haut/milieu/bas), questionnaire en 7 écrans (secteur, taille, services, tâches répétitives, difficultés, objectifs + champ libre facultatif) avec barre de progression, page résultats, page plan d'action. Prochaine étape : connecter l'API IA.

## Brand personality & voice

- SaaS professionnel, rassurant, pédagogique ; ton clair et non jargonnant.
- Nommage cohérent « Démarrer mon diagnostic », récapitulatif des réponses affiché sur la page résultats.

## Visual design & UX direction

- Palette : bleu nuit, bleu clair, blanc, touches de violet.
- Typographies : Sora (titres) / Inter (corps).
- Cartes à coins légèrement arrondis, animations au survol, design minimaliste et épuré.
- Responsive desktop + mobile avec menu mobile inclus.
- Sélection de réponses claire : choix unique (secteur, taille) vs choix multiples (autres étapes) ; bouton Continuer désactivé tant que l'étape est incomplète.
- Navigation simple par liens directs (ex. `#questionnaire`).

## Decisions, constraints & rationale

- Aucune fausse IA ni résultats inventés : page résultats affiche un espace « diagnostic en préparation » ; page plan d'action montre une structure 3 phases (0-3, 3-6, 6-12 mois) explicitement étiquetée comme aperçu.
- Architecture préparée pour brancher une API IA externe ultérieurement.
- Réponses du questionnaire enregistrées dans Supabase (table diagnostics créée avec règles d'accès sécurisées) ; repli gracieux si l'enregistrement échoue — l'utilisateur accède quand même aux pages résultats/plan avec un message clair.
- Variables d'environnement Supabase non disponibles en local : à configurer pour activer la persistance.
- Données fictives uniquement pour les aperçus d'interface.

## Open questions & assumptions

- Quelle API IA / provider sera utilisé pour générer diagnostic et plan d'action réels ?
- Supabase reste-t-il le backend cible, ou simple choix par défaut ?
- Modèle de données du diagnostic IA généré (format, structure des recommandations) à définir.
- Authentification des utilisateurs : pas encore demandée ; à clarifier avant d'activer des règles d'accès plus strictes.