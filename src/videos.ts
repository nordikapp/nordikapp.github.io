// Vidéos d'aide par application, publiées sous /apps/<app>/help/.
// Fichiers : public/apps/<app>/videos/<file>.mp4 et sa vignette <file>.webp.
// Les vidéos sont muettes, avec des légendes en français.
import type { Lang } from './i18n';

type L10n = Record<Lang, string>;
export interface Video { file: string; seconds: number; title: L10n; text: L10n; wide?: boolean }
export interface VideoGroup { id: string; topic: 'league' | 'tournament'; role: 'organizer' | 'player'; videos: Video[] }

export const videosUpdated = new Date('2026-12-25');

export const videoGroups: Record<string, VideoGroup[]> = {
  volleyevent: [
    {
      id: 'league-organizer', topic: 'league', role: 'organizer',
      videos: [
        { file: 'creer-une-ligue-de-joueurs', seconds: 56,
          title: { fr: 'Créer une ligue de joueurs', en: 'Create a player league' },
          text: { fr: 'Nom, lieu, date, format des poules et publication.', en: 'Name, venue, date, pool format and publishing.' } },
        { file: 'ajouter-les-joueurs', seconds: 52,
          title: { fr: 'Ajouter les joueurs', en: 'Add the players' },
          text: { fr: 'Remplir les poules, avec ou sans compte pour chaque joueur.', en: 'Fill the pools, whether or not each player has an account.' } },
        { file: 'creer-une-ligue-d-equipes', seconds: 60,
          title: { fr: "Créer une ligue d'équipes", en: 'Create a team league' },
          text: { fr: "Nombre d'équipes, heure, terrain et planification des matchs.", en: 'Number of teams, time, court and match scheduling.' } },
        { file: 'nommer-les-equipes', seconds: 40,
          title: { fr: 'Nommer les équipes', en: 'Name the teams' },
          text: { fr: 'Donner un nom à chaque équipe ou reprendre une équipe existante.', en: 'Name each team or reuse an existing one.' } },
        { file: 'gerer-les-remplacants', seconds: 45,
          title: { fr: 'Gérer les remplaçants', en: 'Manage substitutes' },
          text: { fr: 'Remplacer un joueur absent pour la semaine.', en: 'Replace an absent player for the week.' } },
      ],
    },
    {
      id: 'tournament-organizer', topic: 'tournament', role: 'organizer',
      videos: [
        { file: 'tournoi-1-creer-un-tournoi', seconds: 54,
          title: { fr: 'Créer un tournoi', en: 'Create a tournament' },
          text: { fr: 'Nom, lieu, date, terrains et première catégorie.', en: 'Name, venue, date, courts and first category.' } },
        { file: 'tournoi-2-regler-un-tournoi', seconds: 56,
          title: { fr: 'Régler un tournoi', en: 'Set up a tournament' },
          text: { fr: 'Règles des matchs, horaires de la journée et noms des terrains.', en: 'Match rules, hours of the day and court names.' } },
        { file: 'tournoi-3-regler-les-inscriptions', seconds: 44,
          title: { fr: 'Régler les inscriptions', en: 'Set up registration' },
          text: { fr: "Nombre de places, liste d'attente et validation automatique.", en: 'Number of spots, waiting list and automatic approval.' } },
        { file: 'tournoi-5-gerer-les-equipes', seconds: 45,
          title: { fr: 'Gérer les équipes', en: 'Manage the teams' },
          text: { fr: "Valider une équipe, noter son paiement, la retirer ou faire entrer une équipe en attente.", en: 'Approve a team, record its payment, remove it or bring in a waiting team.' } },
        { file: 'tournoi-6-placer-les-matchs', seconds: 53, wide: true,
          title: { fr: 'Placer les matchs', en: 'Schedule the matches' },
          text: { fr: "Remplir la grille d'une touche, puis glisser un match. Plus facile sur tablette ou ordinateur.", en: 'Fill the grid in one tap, then drag a match. Easier on a tablet or computer.' } },
        { file: 'tournoi-7-lancer-et-saisir-les-scores', seconds: 61,
          title: { fr: 'Lancer le tournoi et saisir les scores', en: 'Start the tournament and enter scores' },
          text: { fr: 'Passer le tournoi en cours, entrer les points et corriger une erreur.', en: 'Switch the tournament to in progress, enter points and fix a mistake.' } },
        { file: 'tournoi-9-declarer-un-retard', seconds: 52,
          title: { fr: 'Déclarer un retard', en: 'Declare a delay' },
          text: { fr: "Décaler les matchs d'un terrain ou de tous les terrains.", en: 'Shift the matches of one court or of every court.' } },
        { file: 'tournoi-8-tableau-final', seconds: 53,
          title: { fr: 'Jouer le tableau final', en: 'Play the final bracket' },
          text: { fr: 'Des demi-finales à la finale.', en: 'From the semi-finals to the final.' } },
      ],
    },
    {
      id: 'tournament-player', topic: 'tournament', role: 'player',
      videos: [
        { file: 'joueur-1-creer-et-inscrire-mon-equipe', seconds: 58,
          title: { fr: 'Créer et inscrire mon équipe', en: 'Create and register my team' },
          text: { fr: "Créer une équipe réutilisable, puis l'inscrire à un tournoi.", en: 'Create a reusable team, then register it for a tournament.' } },
        { file: 'tournoi-4-inscrire-une-equipe', seconds: 51,
          title: { fr: 'Inscrire une équipe', en: 'Register a team' },
          text: { fr: 'Inscrire une nouvelle équipe directement depuis le tournoi.', en: 'Register a new team directly from the tournament.' } },
        { file: 'joueur-2-suivre-mon-tournoi', seconds: 46,
          title: { fr: 'Suivre mon tournoi', en: 'Follow my tournament' },
          text: { fr: 'Trouver ses matchs, entrer son score, voir ses horaires et son classement.', en: 'Find your matches, enter your score, see your schedule and standings.' } },
      ],
    },
  ],
};
