# Diagnose the Patient — Scenario Learning Game

A beginner-friendly **scenario-based learning game**: you play a doctor, ask questions, order tests, and make a diagnosis — and the game teaches you why each step matters.

## What it does

- **Branching story:** every choice you make leads to a different scene — just like a real case
- **Clue system:** the X-ray and the blood test each give you one piece of evidence (2 clues total)
- **Teaching moments:** rushing to prescribe antibiotics gets you a gentle correction, not a punishment
- **Scored ending:** your result depends on whether you gathered the evidence first, not just on guessing right

## Try it

Just open `index.html` in any browser. No install, no server, no build step.

## How the story works

1. A patient arrives with fever, cough and chest pain
2. You choose: ask questions, order an X-ray, order a blood test — or rush to treatment
3. Each test reveals a clue
4. You make the final diagnosis: pneumonia, common cold, or asthma

## What you will learn (as a builder)

- How to model a **branching story** with a plain JavaScript object
- How to track game state (clues found) with a `Set`
- How to build buttons dynamically with `document.createElement`
- How to give feedback that teaches, not just "right / wrong"

## Tech used

- **HTML** — page structure
- **CSS** — styling (in `style.css`)
- **JavaScript** — the story engine and the scoring (in `script.js`, commented line by line)

No frameworks, no libraries, no backend.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: story text, choices and result |
| `style.css` | All the styling |
| `script.js` | The scenes, the choices and the scoring |

## Ideas to extend it

- Add a second patient case (for example, a child with a rash)
- Add a timer or a "lives" system for wrong choices
- Add a score screen that lists which clues the player missed

> An educational game, not medical advice.
