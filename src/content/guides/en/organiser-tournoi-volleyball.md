---
app: volleyevent
page: organiser-tournoi-volleyball
order: 1
title: "Running a volleyball tournament: pools, schedule and bracket"
navTitle: Run a tournament
description: Divisions, pools, court schedule, refereeing, delays and the final bracket, with a worked example of 12 teams on 3 courts.
updated: 2026-12-18
faq:
  - q: How many matches does a pool of 4 teams play?
    a: Six. Each team meets the other three once, which gives three rounds of two matches.
  - q: How are teams ranked within a pool?
    a: Following the FIVB rule, by match points, then set ratio, then point ratio. Volley Event applies these criteria in that order.
  - q: How many teams can a Volley Event tournament have?
    a: The app sets no limit. The organizer chooses the maximum number of teams for each division, with a waiting list beyond it.
  - q: Are referees assigned automatically?
    a: No. The organizer picks the refereeing team for each match, and the app suggests the teams that are free during that time slot.
---

A volleyball tournament comes together in four stages: define the divisions, build the pools, lay out the court schedule, then move on to the final bracket. This guide follows each stage as it works in Volley Event, a free app with no limit on teams, and includes a worked example for estimating the length of a tournament day.

## Divisions and registration

A division groups the teams that play one another. It is defined by a level, a gender category (men's, women's or mixed) and a format: 2 vs 2, 4 vs 4 or 6 vs 6. One tournament can therefore host a recreational mixed 4x4 and a competitive women's 6x6 on the same day.

For each division the organizer sets the maximum number of teams and chooses whether registrations are accepted automatically or approved one by one. Teams beyond the maximum go on a waiting list. An event reserved for a club is joined with an access code.

## Match rules

Rules are set per tournament: sets per match, points per set, expected match length and use of a tiebreak set. The tiebreak can be off, used in pool play only, in the bracket only, or everywhere.

Match length sets the length of the time slots in the schedule. A best-of-two-sets match to 25 points usually takes 30 to 45 minutes depending on the level, which is the basis for the estimate below.

## Building the pools

Registered teams fill the pools in order, with four teams per pool by default. The organizer can then move a team to another pool, or bring in a team from the waiting list, by drag and drop.

Pool matches are generated automatically, every team meeting every other team following the Berger round-robin method. Match order is adjusted so that no team plays twice in a row. A variant, crossed pools, pairs teams from different pools with an adjustable number of matches per team.

| Teams per pool | Matches per pool | Matches per team |
|---|---|---|
| 3 | 3 | 2 |
| 4 | 6 | 3 |
| 5 | 10 | 4 |
| 6 | 15 | 5 |

## Court schedule

The schedule is a grid with courts as columns and time slots as rows. The "Fill the grid" button places matches slot by slot and court by court, following each pool's order of play. Bracket matches are placed only after the matches that feed them.

Rest between two matches of the same team is set to zero or one slot, one slot by default. The filler breaks this rule only as a last resort. A match can also be moved by hand: the app refuses the move when a team or the referee is already busy in that slot, and warns when the rest rule is no longer met.

## Refereeing

Each match gets a refereeing team, chosen by the organizer. In pool play the app suggests teams from the same pool. In the bracket it suggests teams that are free in that slot, starting with teams already eliminated.

## Delays during the day

A delay is declared for one court or for all of them, from a given time. The day's unstarted matches then shift by that amount, and bracket matches stay after the matches that feed them. When the delay has been made up, the organizer says so and the following matches move earlier, never overlapping the previous match.

## Scoring and pool standings

Scores are entered set by set, at the end of each set. Pool standings update right away, following the FIVB rule: match points, then set ratio, then point ratio.

A team that withdraws can be replaced by the first team on the waiting list. Otherwise its remaining matches count as forfeits.

## Final bracket

The organizer chooses how many teams qualify and how they are selected, among three options:

- the overall ranking across all pools;
- pool winners, completed by the best second-place teams;
- the top two teams of each pool.

The bracket fills automatically once every pool in the division has finished. The first seed meets the last qualifier, and pairings avoid two teams from the same pool meeting in the first round. When the number of qualifiers is not a power of two, byes are assigned automatically or by hand. A third-place match can be added after the semifinals.

## Worked example: 12 teams on 3 courts

Take a division of 12 teams, three courts and matches planned at 35 minutes. The 12 teams form three pools of four, for 18 pool matches. With all three courts in constant use, this takes at least six slots, about 3.5 hours of play.

Each team plays three matches and, with one rest slot, never plays two in a row. If the top two of each pool qualify, the bracket has six teams: the two best get a bye in the first round, then come the semifinals, the final and, if wanted, the third-place match. That adds four to five slots, for a day of about six hours including breaks.

| Stage | Matches | Slots on 3 courts |
|---|---|---|
| Pools (3 x 4 teams) | 18 | 6 |
| 6-team bracket with third-place match | 6 | 4 to 5 |
| Total | 24 | 10 to 11 |

These figures are an estimate for booking courts. The actual schedule is produced by the app from the registrations and the chosen rules.

## Display in the venue

On tournament day, a TV opened on the display link shows the current and next match on each court, then cycles through pool standings and the bracket. The guide on the [venue screen](/en/apps/volleyevent/ecran-salle-volleyball/) explains how to set it up.
