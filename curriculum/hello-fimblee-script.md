# Lesson 1 script: Hello, Fimblee! / Hallo, Fimblee!

**Draft for human review.** This script follows the [shared spec](hello-fimblee-spec.md). Step IDs and board behavior are shared; use only the selected locale's copy with learners. Predictions and explanations can be spoken, pointed out, or written down for the facilitator; the lesson does not grade them.

| Label | English | Nederlands |
|---|---|---|
| Board markers | Start (tile 0); Flag (tile {target}); Bean (tile {stop}) | Start (vakje 0); Vlag (vakje {target}); Boontje (vakje {stop}) |
| Controls | Run; Reset; Start challenge; Finish lesson | Uitvoeren; Opnieuw beginnen; Start de uitdaging; Les afronden |

## 1A. Predict the starter

Show tiles 0–8, bean at 0, flag at 4, and fixed code:

```js
roll(2);
```

**EN:** “Help the bean reach the flag. `roll` is a JavaScript function that Fimblee gives you. Before you select Run, predict: which tile will the bean stop on? Now run the code and compare.”

**NL:** “Help het boontje om bij de vlag te komen. `roll` is een JavaScript-functie die Fimblee voor je klaarzet. Voorspel vóór het uitvoeren: op welk vakje stopt het boontje? Voer de code daarna uit en kijk of je voorspelling klopt.”

Record the prediction before Run. The bean stops at 2; show the short feedback below and unlock the argument. No hint on this step.

## 1B. Edit the argument and explain

Keep the flag at 4 and the bean at 2 until the next Run or Reset. Make only the whole-number argument editable (0–8). Each Run starts at 0; the new stopping tile is the supplied argument.

**EN:** “Change only the number inside the parentheses. Predict where the bean will stop, then select Run. Try to land on the flag, not just go past it.”

**NL:** “Verander alleen het getal tussen de haakjes. Voorspel waar het boontje stopt en kies dan Uitvoeren. Probeer precies op de vlag te landen, niet er voorbij.”

After two valid editable runs that miss the flag, show the guided hint once and keep it available until success or Reset. The starter and invalid inputs do not count.

**Hint EN:** “Count the steps from tile 0 to the flag. How many times does the bean need to move to the next tile?”

**Hint NL:** “Tel de stappen vanaf vakje 0 tot aan de vlag. Hoe vaak moet het boontje naar het volgende vakje?”

On an exact landing, hide the hint and show the explanation prompt and **Start challenge**. Ask for the explanation before advancing; don't require any particular wording.

**EN:** “What did you change in the code? Why did that change where the bean stopped?”

**NL:** “Wat heb je in de code veranderd? Waarom stopte het boontje daardoor op een ander vakje?”

## 1C. Unaided challenge

Start fresh: bean at 0, flag at 6, editable `roll(2);`, and no prior results or hints.

**EN:** “The flag is in a new place. Change the code so the bean stops on the flag. Before your first run, tell me where you expect it to stop.”

**NL:** “De vlag staat op een andere plek. Verander de code zodat het boontje op de vlag stopt. Vertel vóór je de code voor het eerst uitvoert waar je denkt dat het boontje stopt.”

Use the same outcome feedback, but never show the guided hint or suggest a number. On success, ask why the code worked and show **Finish lesson**. If the learner stops without landing, record the last outcome and what reasoning they demonstrated; don't finish the task for them.

**EN:** “Why did your code stop the bean on the flag?”

**NL:** “Waarom stopte het boontje met jouw code precies op de vlag?”

## Feedback and reset

| Condition | English | Nederlands |
|---|---|---|
| Short | The bean stopped on tile {stop}, before the flag. | Het boontje stopte op vakje {stop}, vóór de vlag. |
| Exact | The bean stopped on tile {stop}, right on the flag. | Het boontje stopte op vakje {stop}, precies op de vlag. |
| Overshot | The bean stopped on tile {stop}, past the flag. | Het boontje stopte op vakje {stop}, voorbij de vlag. |
| Missing, fractional, or out-of-range argument, if the editor permits entry | Enter a whole number from 0 to 8. The bean did not move from tile 0. | Vul een geheel getal van 0 tot en met 8 in. Het boontje is op vakje 0 gebleven. |

An invalid Run leaves the bean at tile 0, shows the error instead of an outcome, and keeps the input available for correction. Reset restores the stage's original code and editing state, leaves the flag in place, and clears stage feedback and the guided hint counter. In the guided stage it returns to 1A; in the challenge it returns to the start of 1C. Only a successful Run of the current code enables **Start challenge** or **Finish lesson**, as applicable. Keep facilitator observations across resets.

## Teacher notes (not student-facing)

**EN:** The argument is a distance, not a destination; it looks like a destination here only because each run starts at 0. `roll` is supplied by Fimblee, not built into JavaScript. Watch for learners counting tile 0 as the first step, expecting a rerun to continue from the last stop, or treating passing the flag as success. `roll(0);` stays at 0. A landing after repeated guesses is not the same as explaining how the argument controls the move.

**NL:** Het argument geeft een afstand aan, geen bestemming. Dat het getal hier ook het eindvakje aangeeft, komt doordat elke uitvoering op vakje 0 begint. `roll` komt van Fimblee en zit niet standaard in JavaScript. Let op leerlingen die vakje 0 als eerste stap meetellen, denken dat een volgende uitvoering doorgaat vanaf het laatste vakje, of voorbij de vlag gaan ook goed vinden. Met `roll(0);` blijft het boontje op vakje 0. Na een paar keer gokken op de vlag uitkomen is niet hetzelfde als kunnen uitleggen hoe het argument de beweging bepaalt.
