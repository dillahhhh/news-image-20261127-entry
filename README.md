# news-image-20261127-entry — v1

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/dillahhhh/news-image-20261127-entry/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/dillahhhh/news-image-20261127-entry/reward.svg)](https://make.fun/bounty/news-image-20261127)

**The World in One Day** — a newspaper front page summing up
Friday 27 November 2026 in one image: masthead date +
`WORLD NEWS SUMMARY` between gold bars, THE DAY IN UTC timeline,
3 big stories, 12 small stories in 2 rows of 6, full-width dotted
world map with numbered pins + IN THIS EDITION index, sources footer.

Drawn in pure code (Node 22, standard library only): `main.ts`
renders the page, `art.ts` draws the 15 story scenes as simple
geometric shapes (no human figures), `fonts.ts` holds real
anti-aliased Liberation Serif Bold / Noto Serif Condensed Bold /
Liberation Sans Bold glyphs rasterized with PIL in this session.
No garble, no watermark. Deterministic: two runs are byte-identical.

15 stories, every one verified as an event that happened or was
FIRST REPORTED on 27 Nov 2026:

1. Gulf of Oman — US jet disables the Pacific Archer, a bulk carrier
   running the Iran blockade; 2nd ship stopped (CBS, CONFIRMED).
   Strike was Thu; first reported Fri 27 Nov.
2. Washington — hackers breach the Air Force's flagship Cloud One
   (Reuters exclusive 27 Nov, CONFIRMED).
3. Indiana — United Fidelity Bank fails, $5.9bn assets; First Citizens
   takes over, biggest US bank failure since Apr 2024 (FDIC, OFFICIAL).
4. Shanghai — China stocks soar: Shanghai +3.74%, Shenzhen +7.24%
   (CNBC, OFFICIAL).
5. Berlin — Bundestag approves a record €139bn defence budget
   (Reuters, OFFICIAL).
6. Madrid — Spain votes Sunday; conservatives lead the polls
   (BBC, REPORTED).
7. Brussels — EU budget talks collapse after a 2-day summit, no deal
   (Euronews, OFFICIAL).
8. Rome — Tajani: the drone that killed 2 Italians in Kuwait was
   Iranian-made (MEE, REPORTED). The identification is the 27 Nov
   story; the attack itself was 26 Nov.
9. New York — Thanksgiving storms leave 100,000s without power;
   ~400 flights cancelled (BBC, CONFIRMED).
10. Gaza — Israeli strikes kill 4; Hamas chief's son survives
    (Al Jazeera, REPORTED).
11. Paris — France enters a technical recession (Reuters, OFFICIAL).
12. New York — Black Friday online sales top $13bn, up 12.8%
    (Reuters, CONFIRMED).
13. Washington — US goods trade deficit hits $149.5bn, imports at a
    record (Reuters, OFFICIAL).
14. Kampala — Uganda begins the first mRNA Ebola vaccine trial
    (RFI, REPORTED).
15. London — UK net migration falls to 77,000, lowest since 1997
    (ONS, OFFICIAL).

Deliberately left out (date traps, verified against Reuters/AP):
Ebola passing 12,021 cases (reported Thu 26 Nov, not 27 Nov);
de Cos to lead the ECB (appointed Thu 26 Nov); the Macy's parade
move (announced Wed 25 Nov); the Kenya court Ebola-site ruling,
Bangkok refinery blast, Kuwait drone attack and Abu Nada killing
(all Thu 26 Nov events).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Render: `out/entry.png` (1024x1024 PNG, <= 1 MiB, deterministic).

## Status

v1 built 29 Nov 2026 ~03:00 WIB. Not submitted — the coordinator
submits. Entries close 29 Nov 2026 07:00 WIB.
