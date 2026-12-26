SELF / ARCHIVE — COMPLETE WEBSITE PACKAGE (v4.1 — Phases 3 & 4 fixed)

CONTENTS
- index.html: original website with Phase 2 loader and reset/completion fixes.
- phase2.js: Path A music quiz (6 choices, randomized 12s segments) + Path B written answer.
- phase3.js: randomized Phases 3 and 4, question bank, and mini-game interruptions.
- audio/: full-length tracks for Path A + Path B track.

FIXES IN v4.1
- Phase 3/4 no longer loops back into Path A/B after completion (wrong finish callback on resume).
- Original ending function is preserved on window.__saOriginalFinish and used by Phase 3/4.
- Phase 2 will not re-open Path A/B if the examination is already finished.
- Audio seek for randomized segments is more reliable on full-length MP3s.
- Reboot mini-game counter now shows the real target (not always "/ 5").
- Window Overload copy corrected (three false alerts).

DEPLOY TO NETLIFY
1. Extract this ZIP.
2. Upload the CONTENTS of the extracted folder to your Netlify site (not the ZIP itself).
3. Keep index.html, phase2.js, phase3.js, and the audio folder together at the site root.
4. Open the site and use “Erase this run and start over” before testing from the beginning.

FLOW
- Original 10 puzzles → soft-lock sequence preserved.
- After puzzle 10: Path A (10 audio ID questions) or Path B (one written title).
- Then Phases 3 & 4 (20 randomized text questions + mini-game interruptions).
- Then original recovery screen and final letter.

If anything still fails after a full reset, hard-refresh (Ctrl/Cmd+Shift+R) so the new phase2.js / phase3.js are loaded.
