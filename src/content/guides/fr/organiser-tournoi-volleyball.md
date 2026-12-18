---
app: volleyevent
page: organiser-tournoi-volleyball
order: 1
title: "Organiser un tournoi de volleyball : poules, horaire et tableau"
navTitle: Organiser un tournoi
description: Catégories, poules, horaire par terrain, arbitrage, retards et tableau final, avec un exemple chiffré à 12 équipes sur 3 terrains.
updated: 2026-12-18
faq:
  - q: Combien de matchs compte une poule de 4 équipes ?
    a: Six. Chaque équipe rencontre les trois autres une fois, ce qui fait trois rondes de deux matchs.
  - q: Comment sont départagées les équipes d'une poule ?
    a: Selon la règle de la FIVB, par les points de match, puis le quotient de sets, puis le quotient de points. Volley Event applique ces critères dans cet ordre.
  - q: Combien d'équipes peut-on inscrire dans Volley Event ?
    a: Il n'y a pas de limite dans l'application. L'organisateur fixe lui-même le nombre maximal d'équipes de chaque catégorie, avec une liste d'attente au-delà.
  - q: Les arbitres sont-ils attribués automatiquement ?
    a: Non. L'organisateur choisit l'équipe d'arbitrage de chaque match, et l'application lui propose les équipes disponibles sur le créneau.
---

Un tournoi de volleyball se prépare en quatre temps : définir les catégories, former les poules, bâtir l'horaire par terrain, puis enchaîner sur le tableau final. Ce guide décrit chaque étape telle qu'elle se déroule dans Volley Event, application gratuite et sans limite d'équipes, avec un exemple chiffré pour estimer la durée d'une journée.

## Catégories et inscriptions

Une catégorie réunit les équipes qui jouent entre elles. Elle se définit par un niveau, un genre (masculin, féminin ou mixte) et un format de jeu, en 2 contre 2, 4 contre 4 ou 6 contre 6. Un même tournoi peut ainsi accueillir un 4x4 mixte récréatif et un 6x6 féminin compétitif le même jour.

Pour chaque catégorie, l'organisateur fixe le nombre maximal d'équipes et choisit si les inscriptions sont acceptées d'office ou validées une à une. Au-delà du maximum, les équipes passent en liste d'attente. Un événement réservé à un club se rejoint avec un code d'accès.

## Règles de match

Les règles se règlent par tournoi : nombre de sets par match, points par set, durée prévue d'un match et emploi d'un tie-break. Le tie-break peut ne jamais s'appliquer, s'appliquer en poule seulement, au tableau seulement, ou partout.

La durée d'un match fixe la longueur des créneaux de l'horaire. Un match en deux sets de 25 points dure en pratique entre 30 et 45 minutes selon le niveau, ce qui sert de base à l'estimation plus bas.

## Formation des poules

Les équipes inscrites remplissent les poules dans l'ordre, et la taille par défaut d'une poule est de quatre équipes. L'organisateur peut ensuite déplacer une équipe d'une poule à l'autre, ou faire entrer une équipe de la liste d'attente, par glisser-déposer.

Les matchs de poule se génèrent seuls, chaque équipe rencontrant toutes les autres selon la méthode de Berger. L'ordre des matchs est ajusté pour éviter qu'une équipe joue deux fois de suite. Une variante, les poules croisées, fait rencontrer des équipes de poules différentes avec un nombre de matchs par équipe réglable.

| Équipes par poule | Matchs par poule | Matchs par équipe |
|---|---|---|
| 3 | 3 | 2 |
| 4 | 6 | 3 |
| 5 | 10 | 4 |
| 6 | 15 | 5 |

## Horaire par terrain

L'horaire se présente comme une grille, avec les terrains en colonnes et les créneaux en lignes. Le bouton « Remplir la grille » place les matchs créneau par créneau, terrain par terrain, en respectant l'ordre de jeu de chaque poule. Les matchs du tableau final ne sont placés qu'après ceux qui les alimentent.

Le repos se règle à zéro ou un créneau entre deux matchs d'une même équipe, un créneau par défaut. Le remplissage ne déroge à cette règle qu'en dernier recours. Un match peut aussi être déplacé à la main : l'application refuse le déplacement si une équipe ou l'arbitre est déjà occupé sur ce créneau, et avertit quand le repos n'est plus respecté.

## Arbitrage

Chaque match reçoit une équipe d'arbitrage, choisie par l'organisateur. En poule, l'application propose les équipes de la même poule. Au tableau final, elle propose les équipes libres sur le créneau, en commençant par les équipes déjà éliminées.

## Retards pendant la journée

Un retard se déclare pour un terrain ou pour tous, à partir d'une heure donnée. Les matchs non commencés de la journée sont alors décalés d'autant, et les matchs du tableau restent placés après leurs matchs d'alimentation. Quand le retard est rattrapé, l'organisateur le signale et les matchs suivants avancent, sans jamais chevaucher le match précédent.

## Pointage et classement de poule

Le pointage se saisit set par set, à la fin de chaque set. Le classement de la poule se met à jour aussitôt, selon la règle de la FIVB : points de match, puis quotient de sets, puis quotient de points.

Une équipe qui se désiste peut être remplacée par la première équipe de la liste d'attente. Sinon, ses matchs restants sont comptés comme des forfaits.

## Tableau final

L'organisateur choisit le nombre d'équipes qualifiées et la façon de les retenir, parmi trois options :

- le classement général de toutes les poules ;
- les premiers de poule complétés par les meilleurs deuxièmes ;
- les deux premiers de chaque poule.

Le tableau se remplit automatiquement quand toutes les poules de la catégorie sont terminées. La tête de série 1 rencontre la dernière qualifiée, et l'appariement évite de faire se retrouver deux équipes d'une même poule au premier tour. Quand le nombre de qualifiés n'est pas une puissance de deux, des exemptions sont attribuées automatiquement ou à la main. Un match pour la troisième place peut s'ajouter aux demi-finales.

## Exemple chiffré : 12 équipes sur 3 terrains

Prenons une catégorie de 12 équipes, trois terrains et des matchs prévus en 35 minutes. Les 12 équipes forment trois poules de quatre, soit 18 matchs de poule. Avec trois terrains occupés en permanence, il faut au minimum six créneaux, soit environ 3 h 30 de jeu.

Chaque équipe joue trois matchs et, avec un créneau de repos, n'enchaîne jamais deux matchs. Si l'on qualifie les deux premiers de chaque poule, le tableau compte six équipes : les deux meilleures sont exemptées du premier tour, puis viennent les demi-finales, la finale et, au besoin, le match pour la troisième place. Il faut compter quatre à cinq créneaux de plus, soit une journée d'environ six heures avec les pauses.

| Étape | Matchs | Créneaux sur 3 terrains |
|---|---|---|
| Poules (3 x 4 équipes) | 18 | 6 |
| Tableau à 6 équipes, avec match pour la 3e place | 6 | 4 à 5 |
| Total | 24 | 10 à 11 |

Ces chiffres sont une estimation pour planifier la réservation des terrains. L'horaire réel est produit par l'application à partir des inscriptions et des règles choisies.

## Affichage dans la salle

Le jour du tournoi, un téléviseur ouvert sur le lien de diffusion affiche, terrain par terrain, le match en cours et le suivant, puis fait défiler les classements de poule et le tableau. Le guide sur l'[écran de salle](/apps/volleyevent/ecran-salle-volleyball/) décrit sa mise en place.
