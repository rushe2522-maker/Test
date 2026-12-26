SELF / ARCHIVE — COMPLETE WEBSITE PACKAGE (v4 — Phases 3 & 4 added)

CONTENTS
- index.html: original website with Phase 2 loader and reset/completion fixes.
- phase2.js: second-stage hijack, Path A music quiz, Path B written answer, score screen.
- phase3.js: randomized Phases 3 and 4, question bank, and mini-game interruptions.
- audio/: full-length tracks for Path A (randomized 12 s segments) + Path B track.

CHANGES IN THIS VERSION
- All Path A audio files replaced with full-length songs.
- Path A now uses 6 multiple-choice options (was 4).
- Each question plays a randomized ~12-second segment of the full track (start position is chosen once per question and reused on replay).
- Correct answer on first play = 2 pts; after replay = 1 pt. Bonus still available on track 09.

DEPLOY TO NETLIFY
1. Extract this ZIP.
2. Upload the CONTENTS of the extracted folder to your Netlify site (not the ZIP itself).
3. Keep index.html, phase2.js, and the audio folder together at the site root.
4. Open the site and use “Erase this run and start over” before testing from the beginning.

FLOW
- The original 10 puzzles and soft-lock sequence are preserved.
- After the original tenth puzzle, the new hijack offers Path A or Path B.
- Both paths now lead to Phases 3 and 4 before the original recovery screen and final letter.

PHASES 3 & 4
- 20 randomized text-only discography questions per run (10 in each phase), selected from a 34-question bank.
- Questions are grouped across five challenge categories per phase.
- 2–4 unique mini-game interruptions are selected per run.
- Run progress and the selected questions are saved in localStorage; refresh resumes the current question or mini-game.
- Reset clears Phase 3/4 state as well as the earlier phases.
- No live recordings or live-version questions are used.
- The original final letter remains unchanged: “Something is waiting upstairs.”

Path A track order:
  01 He’ll Use Me for His Needle Show
  02 The Rhumba of Death
  03 Under a Monochromatic Sky
  04 Venetian Blind Man
  05 1fish2fish
  06 The Better to Eat You With
  07 Mr. Fregoli and the Diathesis-Stress Supermodel…
  08 You Liked This
  09 Destroy to Enjoy (bonus)
  10 Ferryman

Path B: Big Fat Bitchie’s Blueberry Pie… (full catalogue entry required)
