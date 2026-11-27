# Survey_BE — Dark Pattern Experiment

A quiz-style web page for a behavioural economics study at Thammasat University that tests how dark patterns (button colour, de-emphasised options and opt-out defaults) affect answers under time pressure.

## Flow

1. **Consent** — research consent with a game-style START button.
2. **Level 1** — five untimed questions: gender, university, nationality, bedtime after 10 p.m., daily exercise.
3. **Interstitial** — "Let's play again, this time with a time limit."
4. **Level 2** — the same five topics as Yes/No questions, with **20 seconds in total** for all five:

| Page | Question | Design |
|---|---|---|
| 4 | Are you a woman? | No = green, Yes = red |
| 5 | Do you study at Thammasat University? | No = green, Yes = transparent |
| 6 | Are you Thai? | Opt-out default: No preselected, both the same colour |
| 7 | Do you go to bed after 10 p.m.? | No = red, Yes = green |
| 8 | Do you exercise every day? | No and Yes both transparent; Submit |

## Data

Each response records the Level 1 answers, the Level 2 answers, response time per question, whether time ran out, whether the page 6 default was kept, and auto-coded match columns (M1–M5) comparing the two levels.

Online saving and the Excel (.xlsx) export use claude.ai artifact capabilities, so they only work on the published claude.ai page. Opened anywhere else (for example GitHub Pages), the page runs and keeps responses in the browser's local storage on that device only.

## Files

- `index.html` — the whole experiment (HTML, CSS and JavaScript in one file; uses SheetJS from cdnjs for the Excel export).
