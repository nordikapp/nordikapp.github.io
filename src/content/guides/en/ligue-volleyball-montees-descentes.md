---
app: volleyevent
page: ligue-volleyball-montees-descentes
order: 2
title: "Volleyball league with promotion and relegation between courts"
navTitle: League with promotion and relegation
description: Player or team leagues, nightly standings, promotion and relegation, substitutes and season standings in Volley Event.
updated: 2026-12-18
faq:
  - q: How are promotion and relegation decided?
    a: At the end of each night, the last player or team on each court swaps places with the first on the next court down. In a mixed player league the swap is done by gender, one man and one woman at each boundary between courts.
  - q: Can a player move up two courts in one night?
    a: No. Nobody changes courts more than once a week.
  - q: What happens when a player is absent?
    a: The organizer enters a substitute, for one night or permanently. An option moves the replaced player down one court.
  - q: Can a league skip promotion and relegation?
    a: Yes. Another option builds random pools each week while keeping the balance between men and women.
---

A recreational volleyball league often plays one night a week on several courts ranked from strongest to weakest. The best on each court move up, the last move down, and the level of each court tightens over the season. Volley Event works out these moves from the night's scores and keeps the season standings up to date.

## Player leagues and team leagues

The app offers two kinds of leagues. In a player league, each participant signs up alone and teams change from match to match: for each match the organizer forms team A, and team B gathers the other players on the court. In a team league, set teams play each other all season and the teams themselves move up or down.

| Type | Ranked unit | Team composition |
|---|---|---|
| Player league | Each player, by gender | Rebuilt for every match |
| Team league | Each team | Fixed for the season |

## A league night

Each court forms a pool. The night's matches are played there and scores are entered set by set, at the end of each set. The following week stays locked until every score of the night has been entered, so promotions are never computed from incomplete results.

For team leagues, the night's schedule is generated with one of three methods (offset, strict alternation or optimized). They spread matches across courts and alternate pools that share a court, so their matches follow one another without overlapping. The organizer can then move a match by drag and drop, and the app can alternate start times from week to week so that the same team does not always play in the first slot.

## Nightly standings

On each court, the nightly standings count sets won first, then the ratio of points scored to points conceded, then points scored. A perfect tie is broken by the previous week's order. In a player league, men and women are ranked separately.

## Promotion and relegation

At the end of the night, the last on each court swaps places with the first on the court below. In a mixed player league the swap is done by gender, one man and one woman at each boundary between two courts, which keeps the make-up of each court stable. Nobody changes courts more than once in the same week.

Take a league with three courts. After the night, the last on court 1 moves down to court 2 and the first on court 2 moves up to court 1. At the same time, the last on court 2 moves down to court 3 and the first on court 3 moves up to court 2. A player who finishes first on court 3 can therefore only reach court 2 the following week.

Leagues that would like to mix players can replace this mechanism with random pools drawn every week, keeping the balance between men and women on each court.

## Substitutes

A substitute is entered for one night or permanently. So that an absent player does not keep a spot on an upper court thanks to a stronger substitute, an option moves the replaced player down one court.

## Season standings

Season standings add up the results of every night. Each night earns a court bonus, higher on the upper courts, plus the place reached on the court counted in reverse (first place earns the most points). The gap between two courts is set so that the last on a court always scores more than the first on the court below. In a player league, season standings are kept separately by gender.

| Court | Bonus with 8 players per court on 3 courts | Night points, from last to first |
|---|---|---|
| Court 1 | 27 | 28 to 35 |
| Court 2 | 18 | 19 to 26 |
| Court 3 | 9 | 10 to 17 |

The table shows the calculation for a league of three courts with eight players each: the bonus is 9 per court level and the reversed place adds 1 to 8 points.

## Sharing and privacy

Nightly and season standings can be shared as an image, for a group chat or a social network. A private league can only be joined with an access code. In the gym, the [venue screen](/en/apps/volleyevent/ecran-salle-volleyball/) shows, for each court, the current match, the next ones and the night's standings marked up, down or stay.
