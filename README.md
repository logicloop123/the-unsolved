🕵️ The Unsolved
Fifty cases. Three lives. One truth hidden in every file.

A noir detective game that tests your observation, deduction, memory and logic.

▶ Play now: logicloop123.github.io/the-unsolved
Free · No sign-up · Works on phone and desktop

About the game
The Unsolved is a browser-based mystery game that mixes a Sherlock Holmes–style investigation, an escape room and a brain-training puzzle. Each case is an original mystery: a stolen artefact, a forged signature, a vanished witness, a poisoned toast. Your job is to find the one person whose story doesn't hold up.

It rewards thinking, not guessing. Every case has a single, logically defensible solution that you can reach from the evidence alone, with no outside knowledge needed.

How to play
Read the briefing. The story sets the scene, but it never names the culprit.
Interview the suspects. Everyone has a motive and an alibi. Having a motive isn't proof of guilt.
Examine the evidence. Open each sealed exhibit. Some contradict an alibi, some fix the timeline, and some are red herrings. Exhibits that belong together are tied with a red thread.
Work the analysis desk. Rebuild timelines, verify alibis, match evidence and spot statements that are technically true but built to mislead. You get two attempts at each challenge, and they never cost lives.
Make your accusation. Name the culprit, the motive and the method. All three must be right.
A wrong accusation costs one of your three lives. Lose all three and the case goes cold, and you must retry it.

Rating	How it's earned
★★★	Solved without losing a life
★★	Solved after one wrong accusation
★	Solved on your final life
Features
50 original cases across six difficulty tiers: Beginner, Easy, Intermediate, Advanced, Expert and Master Detective. Later cases need more steps of reasoning, not just more clues.
Level-by-level campaign. Solve a case to unseal the next, and replay solved cases any time.
Daily Mystery. A new case every day, the same for every player, with one attempt and a spoiler-free result to share with friends.
Analytical challenges: timeline ordering, alibi checks, contradiction spotting, evidence matching, motive analysis and pattern recognition.
Full case reports. After each case, see what really happened, why every other suspect was innocent, the evidence that cracked it, and where your reasoning went wrong.
Detective profile: statistics, streaks, ranks from Rookie to Master Detective, and 13 achievements.
Saves automatically. Your progress stays in your browser, and refreshing never restores lost lives.
Noir design. Evidence-board styling, illustrated suspect portraits and animations that stay smooth on mobile.
Progress and privacy
There are no accounts and no servers, and nothing about you is collected. Progress is saved only in your own browser, so each person and each device has its own casebook. Clearing your browser data, or using a private window, starts a fresh one.

For developers
The game is plain HTML, CSS and JavaScript, with no frameworks, build step or backend.

index.html   page shell
style.css    noir theme, animations, responsive layout
game.js      game engine: screens, saving, lives, daily mode, achievements
cases.js     all mystery content and game settings
Run locally
Clone the repository and open index.html in a browser, or serve the folder with any static server:

npx serve .
Settings
At the top of cases.js:

window.GAME_CONFIG = {
  dailyLaunchDate: '2026-11-30', // date of Daily Mystery #1
  startingLives: 3,
  challengeAttempts: 2
};
Adding a case
All content lives in cases.js, and the engine builds every screen from it, so new cases need no changes to game.js. Copy an existing case, give it the next id, and add it to the end of window.CASES. Open the browser console: on start-up the game checks every case and lists any problems.

Case format
Deploying
The repository is a ready-to-serve static site. It is published with GitHub Pages (Settings → Pages → Deploy from branch → main / root) and also works on Cloudflare Pages, Netlify or any static host, with no build command.

Can you solve today's mystery?

logicloop123.github.io/the-unsolved

