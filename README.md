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

Every submitted answer is added as a new row in a Google Sheet that only the researcher can see. The Sheet can be opened in Excel or downloaded as .xlsx at any time (File → Download → Microsoft Excel). A copy is also kept in the browser's local storage on the device used.

## Setup: connect the Google Sheet (one time, about 5 minutes)

1. Create a new Google Sheet at https://sheets.new (name it, for example, "Survey_BE responses").
2. In the Sheet, open **Extensions → Apps Script**. Delete the sample code, paste the contents of `apps-script/Code.gs`, and click **Save**.
3. Click **Deploy → New deployment**. Choose type **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy**. Approve the permission prompt (choose your account → Advanced → Go to project → Allow).
4. Copy the **Web app URL** (it ends in `/exec`).
5. In `index.html`, paste that URL into `const SHEET_URL = "";` near the top of the script, then commit.

"Who has access: Anyone" only lets the survey page send rows to the Sheet; the Sheet itself stays private to you.

## Running the survey

Host the page on GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/`) and send participants the Pages link, for example `https://cheerakanch-gif.github.io/Survey_BE/`. Participants do not need to sign in.

## Files

- `index.html` — the whole experiment (HTML, CSS and JavaScript in one file).
- `apps-script/Code.gs` — Google Apps Script that receives answers and appends them to the Sheet.
