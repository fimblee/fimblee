# Lesson 2 script: Two rolls, one route / Twee keer rollen, één route

**Draft for human review.** This script follows the [shared spec](two-rolls-spec.md). Step IDs and board behavior are shared; use only the selected locale's copy with learners. Predictions and explanations are observations, not automatically graded answers.

| Label | English | Nederlands |
|---|---|---|
| Board markers | Start (tile 0); Checkpoint (tile {checkpoint}); Flag (tile {target}); Bean (tile {stop}) | Start (vakje 0); Tussenstop (vakje {checkpoint}); Vlag (vakje {target}); Boontje (vakje {stop}) |
| Controls | Run; Reset; Start challenge; Finish lesson | Uitvoeren; Opnieuw beginnen; Start de uitdaging; Les afronden |

## 2A. Predict both stops

Show tiles 0–8, bean at 0, checkpoint at 2, flag at 6, and the fixed starter:

```js
roll(2);
roll(1);
```

**EN:** “There are two lines of code. JavaScript runs the top line first. Before you select Run, predict both stops: where will the bean be after the first line? Where will it be after the second?”

**NL:** “Er staan twee regels code. JavaScript voert de bovenste regel eerst uit. Voorspel vóór het uitvoeren beide stops: waar staat het boontje na de eerste regel? En waar staat het na de tweede?”

Record both predictions before Run. The stops are 2 and 3. Report both positions and both outcomes using the feedback below; unlock the arguments. No hint on this step.

## 2B. Reach the checkpoint and the flag

Leave the result of the starter visible until the next Run or Reset. Make both arguments editable (whole numbers 0–8). Keep checkpoint 2 and flag 6 fixed. Each Run starts at 0. Line two starts at line one's stop, even if it missed the checkpoint.

**EN:** “Make the first line stop exactly on the checkpoint and the second line stop exactly on the flag. Change only the numbers in the parentheses. Predict both stops, then select Run.”

**NL:** “Laat het boontje na de eerste regel precies op de tussenstop staan en na de tweede regel precies op de vlag. Verander alleen de getallen tussen de haakjes. Voorspel beide stops en kies dan Uitvoeren.”

After two valid editable runs that miss either requirement, show the guided hint once and keep it available until success or Reset. The starter and invalid inputs do not count.

**Hint EN:** “Use the first line to get from the start to the checkpoint. Then count the steps from the checkpoint, not from tile 0.”

**Hint NL:** “Gebruik de eerste regel om van de start naar de tussenstop te gaan. Tel daarna de stappen vanaf de tussenstop, niet vanaf vakje 0.”

After both conditions are met, hide the hint and show the explanation prompt and **Start challenge**. Ask for the explanation before advancing; don't require any particular wording.

**EN:** “Where did the second move start? What would change if you swapped the two lines? What would stay the same?”

**NL:** “Waar begon de tweede beweging? Wat zou er veranderen als je de twee regels omwisselt? Wat zou hetzelfde blijven?”

## 2C. Unaided challenge

Start fresh: bean at 0, checkpoint at 3, flag at 8, no previous results or hints, and both arguments editable:

```js
roll(1);
roll(2);
```

**EN:** “The checkpoint and flag have moved. Change the code so the bean stops on the checkpoint after the first line and on the flag after the second. Before your first run, tell me where you expect it to stop after each line.”

**NL:** “De tussenstop en de vlag staan op een andere plek. Verander de code zodat het boontje na de eerste regel op de tussenstop staat en na de tweede regel op de vlag. Vertel vóór je de code voor het eerst uitvoert waar je denkt dat het boontje na elke regel stopt.”

Report both outcomes but never show the guided hint or suggest arguments. On success, ask for the explanation and show **Finish lesson**. If the learner stops without meeting both conditions, record the last outcome and what reasoning they demonstrated; don't finish for them.

**EN:** “Why did your bean stop on both marked tiles? If you swapped the two lines, would the route still count?”

**NL:** “Waarom stopte je boontje op allebei de gemarkeerde vakjes? Als je de twee regels omwisselt, zou de route dan nog steeds kloppen?”

## Feedback and reset

For a valid run, show one message for line 1 and one for line 2. Add the success message only when both stops are exact. These messages stay readable without seeing movement or distinguishing colors.

| Condition | English | Nederlands |
|---|---|---|
| Line 1 hits checkpoint | After line 1: tile {first}, on the checkpoint. | Na regel 1: vakje {first}, op de tussenstop. |
| Line 1 misses checkpoint | After line 1: tile {first}, not on the checkpoint. | Na regel 1: vakje {first}, niet op de tussenstop. |
| Line 2 short | After line 2: tile {last}, before the flag. | Na regel 2: vakje {last}, vóór de vlag. |
| Line 2 exact | After line 2: tile {last}, on the flag. | Na regel 2: vakje {last}, op de vlag. |
| Line 2 overshot | After line 2: tile {last}, past the flag. | Na regel 2: vakje {last}, voorbij de vlag. |
| Both stops exact | You reached the checkpoint first and then landed on the flag. | Je stopte eerst op de tussenstop en daarna op de vlag. |
| Missing, fractional, or out-of-range argument | Line {line}: enter a whole number from 0 to 8. The bean did not move from tile 0. | Regel {line}: vul een geheel getal van 0 tot en met 8 in. Het boontje is op vakje 0 gebleven. |
| Off-board route | Line {line} would take the bean off the board. The bean did not move from tile 0. | Door regel {line} zou het boontje buiten het bord komen. Het boontje is op vakje 0 gebleven. |
| Wrong number of calls, if the editor permits it | This challenge uses two `roll()` calls, one on each line. The bean did not move from tile 0. | Deze uitdaging gebruikt twee aanroepen van `roll()`, één op elke regel. Het boontje is op vakje 0 gebleven. |

For invalid input, show the matching error instead of the two outcomes and keep edits available for correction. Reset restores the stage's starter and editing state, keeps the markers in place, and clears stage feedback and the guided hint counter. In the guided stage it returns to 2A; in the challenge it returns to the start of 2C. Only a successful Run of the current code enables **Start challenge** or **Finish lesson**, as applicable. Keep facilitator observations across resets.

## Teacher notes (not student-facing)

**EN:** The order of calls determines the route. The two distances still add to the same total if swapped, but the first stop can move. Watch for learners who restart at 0 on line two, treat line two's argument as a destination, count going through the checkpoint as a stop, or judge success by the flag alone. Ask learners to point to or name both stops before explaining why the order matters.

**NL:** De volgorde van de aanroepen bepaalt de route. Als je de twee afstanden omwisselt, blijft de totale afstand gelijk, maar de eerste stop kan veranderen. Let op leerlingen die bij regel twee opnieuw op vakje 0 beginnen, het getal op die regel als bestemming zien, langs de tussenstop rijden verwarren met er stoppen, of alleen naar de vlag kijken. Laat leerlingen beide stops aanwijzen of noemen voordat ze uitleggen waarom de volgorde uitmaakt.
