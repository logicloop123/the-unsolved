# The Unsolved

A noir detective game: 50 original cases that get harder as you go, analytical deduction challenges, three lives per investigation and a new Daily Mystery every day.

It's plain HTML, CSS and JavaScript, with no frameworks, build tools or backend. It runs as a static site on GitHub Pages, Cloudflare Pages or any static host.

```
the-unsolved/
├── index.html   – page shell
├── style.css    – noir theme, animations, responsive layout
├── game.js      – game engine (rendering, saving, lives, daily mode, achievements)
├── cases.js     – ALL mystery content + game config
└── README.md
```

---

## How the game works

| Stage | What the player does |
|---|---|
| Briefing | Reads the story, location, time and incident. |
| Suspects | 4–5 dossiers with background, motive, alibi and personality. Can mark suspects *Suspicious* or *Cleared* (free). |
| Evidence | 6–10 sealed exhibits, revealed one at a time (free). Exhibits that belong together are linked by a red thread. |
| Analysis | Unlocks once every exhibit is open. Choice, multi-select, timeline ordering and evidence-matching challenges. 2 attempts each, **never costs a life**. |
| Accuse | Pick the culprit, motive **and** method. A wrong accusation costs **1 of 3 lives**. |
| Results | Solved/failed, stars, full explanation, why the others are innocent, key evidence, and an analysis of the player's own mistakes. |

**Stars:** ★★★ no lives lost · ★★ one lost · ★ two lost. Losing all three fails the case. The solution stays sealed and the player must retry. They can choose to reveal it, but their next first-time solve of that case is then capped at one star.

**Progression:** Level 1 is open from the start. Solving a level unseals the next, and failing never does. Solved cases can be replayed at any time without losing best stars.

**Daily Mystery:** One case per calendar day, the same for everyone on the same date, independent of campaign progress. One attempt per day, a countdown to the next one, and a spoiler-free share card.

**Saving:** Progress, open investigations, lives, revealed clues and challenge attempts are saved to `localStorage` after every action, so refreshing the page never restores lost lives. Saves are signed, and a hand-edited save fails the integrity check and falls back to the last valid backup. This only deters casual tampering. Anything stored in a browser can be changed by a determined player.

---

## Run it locally

Any static file server works. For example:

```powershell
npx serve .
```

Or with Python, if installed:

```powershell
python -m http.server 8000
```

Then open the address it prints. Opening `index.html` directly from disk also works in most browsers.

---

## Upload to GitHub

1. Create a free account at <https://github.com> if you don't have one.
2. Click **New repository** and name it, for example `the-unsolved`. Leave "Add a README" unticked, then click **Create repository**.
3. **Upload in the browser:** on the new repository page click **uploading an existing file**, drag in `index.html`, `style.css`, `game.js`, `cases.js` and `README.md`, then click **Commit changes**.

   **Or with Git** (run inside the `the-unsolved` folder; replace `YOUR-NAME`):

   ```powershell
   git init
   ```
   ```powershell
   git add index.html style.css game.js cases.js README.md
   ```
   ```powershell
   git commit -m "The Unsolved: initial release"
   ```
   ```powershell
   git branch -M main
   ```
   ```powershell
   git remote add origin https://github.com/YOUR-NAME/the-unsolved.git
   ```
   ```powershell
   git push -u origin main
   ```

The four game files must sit at the **root** of the repository, not inside a subfolder.

---

## Deploy on Cloudflare Pages

1. Sign in at <https://dash.cloudflare.com> (a free account is enough).
2. In the sidebar open **Workers & Pages**, then **Create** → **Pages** → **Connect to Git**.
3. Authorise GitHub and select the `the-unsolved` repository → **Begin setup**.
4. Build settings:
   - **Project name:** `the-unsolved` (this becomes `the-unsolved.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
5. Click **Save and Deploy**. After about a minute the game is live at `https://<project-name>.pages.dev`.
6. Every push to `main` now redeploys automatically. Pushes to other branches get their own preview URL.
7. *(Optional)* Add your own domain under **Custom domains** → **Set up a custom domain**.

Without Git, choose **Upload assets** in step 2 and drag in the folder instead. You'll need to re-upload by hand for each update.

---

## Configuration

At the top of `cases.js`:

```js
window.GAME_CONFIG = {
  dailyLaunchDate: '2026-11-30', // Daily Mystery #1 goes live on this date (player's local calendar)
  startingLives: 3,
  challengeAttempts: 2
};
```

Before the launch date, the Daily screen shows a countdown to launch. The daily case is picked from the campaign cases by a fixed, seeded shuffle that cycles through every case before repeating. To give the daily mode its own exclusive cases, define `window.DAILY_CASES = [ ... ]` in `cases.js` using the same format, and the engine will use that pool instead.

---

## Adding a new case

The engine builds every screen from `window.CASES`. **You never need to edit `game.js`.**

1. Open `cases.js` and copy any existing case object.
2. Give it the next `id` (campaign order is ascending `id`) and the right `tier`.
3. Paste it before the closing `];` of `window.CASES`.
4. Open the game, then the browser console (F12). On start-up the engine validates every case and prints either `50 campaign case(s) validated ✔` or a list of exact problems (missing fields, bad answer indexes, suspects without an innocence explanation, unknown clue links, and so on).

### Exact format of one complete case

```js
{
  id: 51,
  title: "The Glass Key",
  tier: "Master Detective",          // Beginner | Easy | Intermediate | Advanced | Expert | Master Detective
  category: "Locked-Room Mystery",
  scene: "key",                       // crime-scene illustration: an icon name (see below) or an emoji
  location: "Harrow House, the Library",
  time: "Sunday, 10 PM – midnight",
  incident: "One-line summary shown on the briefing card.",
  story: "100–200 words. Never name the culprit.\n\nSeparate paragraphs with a blank line.",

  suspects: [                          // 4–5 suspects, shown in a fixed shuffled order
    {
      id: "s1",
      name: "Ada Finch",
      avatar: "👩‍🔬",                 // hint for the generated portrait (age, hat, glasses…)
      // portrait: "img/ada.jpg",      // optional: use your own image instead
      // look: "f",                    // optional: force portrait style "f" or "m"
      background: "Who they are and how they relate to the victim.",
      motive: "Why they might have done it.",
      alibi: "Their statement, in their own words.",
      personality: "A short character sketch."
    }
    // …
  ],

  clues: [                             // 6–10 clues, all sealed until the player opens them
    { id: "c1", icon: "phone", title: "Phone Record", text: "What the exhibit shows.", links: ["c4"] }
    // icon: one of the drawn icon names below (or an emoji, which is mapped to the closest icon)
    // links (optional): exhibits that connect; a red thread appears once both are open
  ],

  challenges: [                        // analytical tasks — never cost lives
    { type: "choice", skill: "Contradiction Detection", prompt: "…?",
      options: ["A", "B", "C"], answer: 1, insight: "Shown when solved." },
    { type: "multi", skill: "Alibi Verification", prompt: "Select all that apply.",
      options: ["A", "B", "C", "D"], answer: [0, 2], insight: "…" },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Put these in order.",
      items: ["First event", "Second event", "Third event"],   // write them IN THE CORRECT ORDER
      insight: "…" },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each exhibit.",
      left: ["Exhibit A", "Exhibit B"], right: ["Meaning X", "Meaning Y"],
      answer: [0, 1],                  // answer[i] = index in `right` that matches left[i]
      insight: "…" }
  ],
  // Recognised skill names: Contradiction Detection, Alibi Verification, Timeline Reconstruction,
  // Evidence Matching, Logical Elimination, Motive Analysis, Pattern Recognition, Misleading Statement.

  motives: ["Correct motive", "Plausible wrong motive", "Another", "Another"],   // 3–4
  methods: ["Correct method", "Plausible wrong method", "Another"],             // 3–4

  solution: {
    culprit: "s1",                     // a suspect id
    motive: 0,                         // index into motives
    method: 0,                         // index into methods
    summary: "The full explanation. Paragraphs allowed.",
    innocent: {                        // one entry for EVERY other suspect
      s2: "Why s2 is innocent.",
      s3: "Why s3 is innocent."
    },
    keyClues: ["c1", "c4"],            // the exhibits that crack the case
    pitfalls: ["Common reasoning mistakes to warn the player about."]
  }
}
```

**Drawn icons available** for `scene` and clue `icon`: doc, scroll, letter, phone, mobile, camera, video, clock, stopwatch, key, lock, unlock, footprint, shoe, rain, sun, snow, wave, money, bank, card, speech, eye, flask, magnifier, map, pin, car, train, ship, passport, building, house, church, door, cup, glass, tool, book, jewel, ring, crown, computer, signal, medical, pill, thermometer, chart, list, cabinet, receipt, calendar, music, bell, mic, headphones, light, pen, nib, candle, fire, animal, frame, palette, mask, hanger, chess, scale, thread, fingerprint, people, person, sprig, bin, bag, package, smoke, bed, ball, info, check, warning, mountain, telescope, dna, urn, fedora, star, trophy, heart, shield, brain, puzzle, newspaper, folder, compass, hourglass. Run `TheUnsolved.icons` in the browser console for the live list.

Suspect portraits are generated automatically from each suspect's description, so no artwork is needed.

Answer options, motives, methods, timeline items, matching columns and suspects are all shuffled in a fixed way per case. You can write the correct answer first without giving it away.

### Writing a fair case: checklist

- Every suspect has a believable motive. Exactly one is guilty, and every other one is cleared by a specific exhibit.
- The culprit can be found from the exhibits alone, with no outside knowledge. If a fact matters (a tide time, an ink property), state it in a clue.
- Include at least one red herring that has an innocent explanation in `solution.innocent`.
- Wrong motive and method options should be tempting but clearly contradicted by the evidence.
- Harder tiers should need *more steps of reasoning*, not just more clues: combine independent facts, break false alibis, and expose statements that are literally true but misleading.

---

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. Sharing uses the native share sheet where available and falls back to copying the result to the clipboard.
