<div align="center">

# 🕵️ The Unsolved

**Fifty cases. Three lives. One truth hidden in every file.**

A noir detective game that tests your observation, deduction, memory and logic.

### [▶ Play now: logicloop123.github.io/the-unsolved](https://logicloop123.github.io/the-unsolved/)

Free · No sign-up · Works on phone and desktop

</div>

---

## About the game

*The Unsolved* is a browser-based mystery game that mixes a Sherlock Holmes–style investigation, an escape room and a brain-training puzzle. Each case is an original mystery: a stolen artefact, a forged signature, a vanished witness, a poisoned toast. Your job is to find the one person whose story doesn't hold up.

It rewards **thinking, not guessing**. Every case has a single, logically defensible solution that you can reach from the evidence alone, with no outside knowledge needed.

## How to play

1. **Read the briefing.** The story sets the scene, but it never names the culprit.
2. **Interview the suspects.** Everyone has a motive and an alibi. Having a motive isn't proof of guilt.
3. **Examine the evidence.** Open each sealed exhibit. Some contradict an alibi, some fix the timeline, and some are red herrings. Exhibits that belong together are tied with a red thread.
4. **Work the analysis desk.** Rebuild timelines, verify alibis, match evidence and spot statements that are *technically true but built to mislead*. You get two attempts at each challenge, and they never cost lives.
5. **Make your accusation.** Name the **culprit**, the **motive** and the **method**. All three must be right.

A wrong accusation costs **one of your three lives**. Lose all three and the case goes cold, and you must retry it.

| Rating | How it's earned |
|---|---|
| ★★★ | Solved without losing a life |
| ★★ | Solved after one wrong accusation |
| ★ | Solved on your final life |

## Features

- **50 original cases** across six difficulty tiers: Beginner, Easy, Intermediate, Advanced, Expert and Master Detective. Later cases need more steps of reasoning, not just more clues.
- **Level-by-level campaign.** Solve a case to unseal the next, and replay solved cases any time.
- **Daily Mystery.** A new case every day, the same for every player, with one attempt and a spoiler-free result to share with friends.
- **Analytical challenges:** timeline ordering, alibi checks, contradiction spotting, evidence matching, motive analysis and pattern recognition.
- **Full case reports.** After each case, see what really happened, why every other suspect was innocent, the evidence that cracked it, and where your reasoning went wrong.
- **Detective profile:** statistics, streaks, ranks from Rookie to Master Detective, and 13 achievements.
- **Saves automatically.** Your progress stays in your browser, and refreshing never restores lost lives.
- **Noir design.** Evidence-board styling, illustrated suspect portraits and animations that stay smooth on mobile.
- **Original music and sound.** A calm, investigative theme plays while you think, turning tense when you make an accusation, with sound effects for opening evidence, linking clues, stamping deductions and every verdict. Music and effects can each be switched off or turned down.

## Progress and privacy

There are no accounts and no servers, and nothing about you is collected. Progress is saved only in **your own browser**, so each person and each device has its own casebook. Clearing your browser data, or using a private window, starts a fresh one.

---

## For developers

The game is plain **HTML, CSS and JavaScript**, with no frameworks, build step or backend.

```
index.html   page shell
style.css    noir theme, animations, responsive layout
game.js      game engine: screens, saving, lives, daily mode, achievements
cases.js     all mystery content and game settings
```

### Run locally

Clone the repository and open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
```

### Settings

At the top of `cases.js`:

```js
window.GAME_CONFIG = {
  dailyLaunchDate: '2026-11-30', // date of Daily Mystery #1
  startingLives: 3,
  challengeAttempts: 2
};
```

### Adding a case

All content lives in `cases.js`, and the engine builds every screen from it, so new cases need **no changes to `game.js`**. Copy an existing case, give it the next `id`, and add it to the end of `window.CASES`. Open the browser console: on start-up the game checks every case and lists any problems.

<details>
<summary><b>Case format</b></summary>

```js
{
  id: 51,
  title: "The Glass Key",
  tier: "Master Detective",          // Beginner | Easy | Intermediate | Advanced | Expert | Master Detective
  category: "Locked-Room Mystery",
  scene: "key",                      // crime-scene illustration (icon name)  location: "Harrow House, the Library",
  time: "Sunday, 10 PM – midnight",
  incident: "One-line summary.",
  story: "100–200 words. Separate paragraphs with \n\n. Never name the culprit.",

  suspects: [                        // 4–5
    { id: "s1", name: "Ada Finch", avatar: "👩‍🔬",
      background: "...", motive: "...", alibi: "...", personality: "...",
      portrait: "portraits/51-s1.jpg",        // optional photo
      questions: [["Where were you at nine?", "In the library, reading."]] }   // optional interrogation (unlimited asks)
  ],

  clues: [                           // 6–10, sealed until opened
    { id: "c1", icon: "phone", title: "Phone Record", text: "...", links: ["c4"],
      doc: "log",                     // optional: receipt | log | report | statement | letter | news | object
      photo: "evidence/51.jpg" }      // optional evidence photograph
  ],

  challenges: [                      // never cost lives
    { type: "choice", skill: "Contradiction Detection", prompt: "...", options: ["A", "B", "C"], answer: 1, insight: "..." },
    { type: "multi",  skill: "Alibi Verification",      prompt: "...", options: ["A", "B", "C"], answer: [0, 2], insight: "..." },
    { type: "order",  skill: "Timeline Reconstruction", prompt: "...", items: ["first", "second", "third"], insight: "..." },
    { type: "match",  skill: "Evidence Matching",       prompt: "...", left: ["X", "Y"], right: ["1", "2"], answer: [0, 1], insight: "..." }
  ],

  motives: ["correct", "wrong", "wrong"],     // 3–4, shown shuffled
  methods: ["correct", "wrong", "wrong"],     // 3–4, shown shuffled

  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Full explanation.",
    innocent: { s2: "Why s2 is innocent.", s3: "..." },   // every other suspect
    keyClues: ["c1", "c4"],
    pitfalls: ["Common reasoning mistakes."]
  }
}
```

Write timeline items in the correct order; the game shuffles them. Answer options, motives, methods and suspects are shuffled too. Icon names: run `TheUnsolved.icons` in the browser console.

</details>

### Deploying

The repository is a ready-to-serve static site. It is published with **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root) and also works on Cloudflare Pages, Netlify or any static host, with no build command.

---

<div align="center">

**Can you solve today's mystery?**

[logicloop123.github.io/the-unsolved](https://logicloop123.github.io/the-unsolved/)

</div>
