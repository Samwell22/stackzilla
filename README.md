# STACKZILLA

**Stack food sky-high. TASTE × HEIGHT × MULT = DAMAGE.**

A roguelike deckbuilder in one static file. A street-food chef faces a
hungry kaiju: every card is a dish stacked onto a tower. **SERVE!** throws
the whole tower into the kaiju's mouth for `TASTE × HEIGHT × MULT` damage,
with the exact multiplier shown live in the banner.
**HOLD TOWER** keeps it standing into the next turn for a bigger combo,
but a hit that leaks through your Block **WOBBLES** the tower: Height
halves, Taste stays. Order matters: height first, multipliers last.

## The run

- 8 floors: Fight, Fight, Market, Elite, Fight, Market, Elite, Boss.
- 18 cards (Rice, Sambal, Satay, Rendang, Gold Tumpeng, Secret Sauce,
  Durian Bomb...), each tagged BASE, SPICY or CRISPY; pick 1 of 3 after
  each fight.
- Recipe combos fire automatically and stack into MULT: NASI CAMPUR
  (all 3 tags, +0.5 MULT), EXTRA PEDAS (2 SPICY, +25 Taste), CRUNCH
  (2 CRISPY, top card retriggers), MEGA FEAST (5+ cards, +0.8 MULT).
- Bumbu Rahasia: every recipe activation permanently adds +0.1 MULT
  (capped at +0.8) for the rest of the run; getting WOBBLED halves it.
- Every kaiju has a craving or gimmick: feed the craving for x1.4 damage,
  or respect SLIPPERY, HARD SHELL and SPIKY. The boss craving rotates
  every turn and turns HANGRY at half HP.
- 2 relics per run (Big Wok, MSG Shaker, Gas Stove).
- Markets let you heal, marinate a card to cost 1 less forever, or toss
  a card out of your deck.
- Victory earns a run grade (S/A/B) from retries, turns and best bite.
- A full run takes about 3-5 minutes. Death offers RETRY FIGHT.

## Play

Open `game/index.html` in a desktop browser. No build step, no network,
no external assets: every sprite is drawn procedurally on one 1280×800
canvas, every sound is synthesized with WebAudio.

Controls: click cards (or keys 1-8; on touch, tap once to preview,
tap again to play), Space to SERVE, E to hold/end turn,
S exports a screenshot, M mutes. Hovering a card previews the exact new
formula and the HP it would remove.

Demo states for screenshots: `game/index.html#shot1` through `#shot4`.
