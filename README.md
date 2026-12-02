# Rare Find: a "rarer answer = more points" trivia game

My own game, built on the same mechanic as the viral daily trivia game **Krillion** (krillion.io). That mechanic comes from the British TV quiz *Pointless*.

## How to run
Open a terminal in this folder and run:
```
python -m http.server 8765
```
Then go to http://localhost:8765. You can also double-click `index.html` to open it directly.

## Files
| File | What it does |
|---|---|
| `index.html` | The three screens: start, game and results |
| `style.css` | Layout and colours |
| `questions.js` | The question bank: 25 prompts, answers sorted by rarity tier, plus Learn-mode facts and near-miss hints for each prompt |
| `game.js` | Game logic: the drilling world and camera, answer checking, timer, scoring, daily seed, saved stats |

## Research: how Krillion works
- Free browser game. Every player gets the **same 7 prompts each day** (the "Daily Dive") and has **25 seconds** per prompt.
- Each prompt has many correct answers, for example "name a country". Being correct gets your answer accepted. How **rare** it is sets the points.
- There are 6 tiers, from *Plankton* (10 pts) to *One in a Krillion* (100 pts). The max is 700 points, shown as "depth" in meters (×10).
- Rarity comes from a curated list built from reference data, familiarity data and manual judgment. It is **not** live player data.
- It also has Unlimited, Archive and Themed packs, plus a party/multiplayer mode.
- Known weak points: valid answers sometimes get rejected (missing from the list), typo matching is imperfect, players can't see why an answer has its tier, and there is no app.

Sources: [Fast Company](https://www.fastcompany.com/91647974/krillion-is-hooking-gen-z-and-gen-alpha-heres-what-you-need-to-know-about-the-viral-word-game), [aiidelist guide](https://aiidelist.com/blog/krillion-game-guide-how-to-play-rare-answers)

## What version 1 already does
- 7 prompts per game, picked from the question bank, with a 25 s timer each
- 5 rarity tiers: Pebble 10, Bronze 25, Silver 50, Gold 75, Diamond 100
- **Daily mode:** the date is the seed for a random generator, so everyone gets the same prompts that day
- **Practice mode:** random prompts
- **Typo tolerance:** Levenshtein edit distance. 1 typo is allowed from 5 letters, 2 from 9 letters. Short answers must be exact, so "C" and "R" stay different answers.
- **Alternative spellings:** "Den Haag" = "The Hague", "Côte d'Ivoire" = "Ivory Coast"
- Results screen with emoji share line and the Diamond answers you missed
- Stats (games played, best score, today's score) saved in `localStorage`

## Version 2 (done)
- **Drilling world with motion.** Instead of switching pages, you drill down through the earth, and **1 point = 1 metre**. The camera follows the drill through 6 layers: Topsoil → Clay → Bedrock → Fossil Beds → Crystal Caves (glowing crystals) → Magma Core (flickering fire, reached at 560 m). It has a depth meter, a banner when you enter a new layer, flying dirt particles, a spinning drill bit, and a "clunk" bounce on a wrong answer. It also gets darker the deeper you go, with the drill's lamp lighting up the area around it.
  - How it works: the world is one very tall `div`. The "camera" is a CSS `transform: translateY(...)` with a transition, so the browser animates the movement smoothly.
- **Learn mode** (on/off switch on the start screen): after every answer you get a fun fact. If you got it wrong or have no fact for your answer, you get a fact about a rare answer you could have given. The game waits until you press **Next** (or Enter). Facts also appear on the results screen.

## Version 3 (done)
- **25 prompts instead of 11.** New prompts: Dutch provinces, US states, Asian capitals, moons, scientists and inventors (including Dutch ones like Huygens, Lorentz and Dijkstra), programming concepts, computer parts (Dutch words like "moederbord" work too), social media, Roman emperors, Greek gods, painters, musical instruments, fruit and pizza toppings. Every prompt has fun facts.
- **Facts are now stored per question** (in `questions.js`) instead of in one big list. Before, "Mercury" the planet showed the fact about mercury the metal. `facts.js` was removed.
- **Daily streaks.** The start screen shows your streak 🔥, your best streak and the last 7 days. A streak counts days in a row on which you played the Daily dig. If you haven't played yet today, yesterday's streak still counts until midnight. Only your first Daily attempt each day counts, and the button shows when you've already played.

## Version 4 (done)
- **Many more accepted answers:** about 1,900 across 25 prompts. Highlights:
  - All 118 chemical elements and dozens more moons.
  - Scotland and Wales, plus about 100 more Dutch towns.
  - Lots more instruments, fruits, sea animals, painters and scientists.
  - Dutch spellings (Duitsland, Kenia, zuurstof, aardbei, schaatsen…) and sequels (Toy Story 3, Frozen 2).
- **Plurals:** "sharks" counts as shark and "blueberries" as blueberry.
- **Try again:** a wrong answer is no longer the end. The drill bonks on a rock, the input shakes, your wrong try appears as a chip, and you can answer again until the timer runs out. You can't submit the same wrong answer twice, and an empty answer is ignored. If you give up, the **Give up** button skips the prompt. If time runs out, whatever is in the box is still checked, so an answer typed at the last second counts.
- **Hints for near-misses:** common wrong answers get a helpful message instead of a plain ❌. Examples:
  - "HTML" for programming languages: it's a markup language.
  - "Julius Caesar" for Roman emperors: he was never emperor.
  - "Shrek" for Disney: that's DreamWorks.
  - "Thor" for Greek gods: he's Norse.
  - "Ice hockey" for the Summer Olympics: it's a Winter sport.
  - "Dubai" for Asian capitals: the capital is Abu Dhabi.

  Hints are checked *before* typo-correction, so "Greenland" can't accidentally be "corrected" to Griekenland.
- **Suggest missing answers:** on the results screen, each wrong try has a 👍 *should count* button. Suggestions are saved, and the start screen shows how many are waiting, with a **Copy list** button. Use that list to add good answers to `questions.js` in the next update.
- **Bug fixed:** lookups use `Object.create(null)`. Before, typing "constructor" could find a built-in JavaScript property.
- **Cache fix:** the files are loaded as `game.js?v=6` and so on. Raise the number after each update, otherwise browsers keep showing the old version.

## Upgrade ideas (sorted from easy to hard)
| # | Upgrade | Why | Difficulty |
|---|---|---|---|
| 1 | ~~**More questions**~~ ✅ done in v3 (25 prompts) | 11 prompts repeat fast | ⭐ |
| 2 | **"Too common" feedback**: show the % of the list that is rarer than your answer | Players learn *why* they scored low | ⭐ |
| 3 | ~~**Streaks**~~ ✅ done in v3 | Daily-game hook | ⭐⭐ |
| 4 | ~~**Learn mode**~~ ✅ done in v2 | Fits the goal of learning instead of doomscrolling | ⭐⭐ |
| 5 | **Themed packs / category picker** | Choose your own subject | ⭐⭐ |
| 6 | **Lifeline "Hint"**: show the first letter of a Gold/Diamond answer for half points | More strategy | ⭐⭐ |
| 7 | **Sound effects + animations** per tier | Feels more satisfying | ⭐⭐ |
| 8 | **Live rarity**: count what players actually answer and recompute tiers (needs a small server/database) | Fixes Krillion's "rarity isn't transparent" problem | ⭐⭐⭐ |
| 9 | **2-player local mode**: the same answer can't be used twice | Social, classroom-friendly | ⭐⭐⭐ |
| 10 | ~~**"Report a missing answer" button**~~ ✅ done in v4 (saved on this device; sending it to a server is the next step) | Fixes Krillion's biggest complaint | ⭐⭐⭐ |

## Test plan
| Test | Input | Expected |
|---|---|---|
| Exact answer | "France" (Europe) | Pebble, +10 |
| Rare answer | "Liechtenstein" | Diamond, +100 |
| Typo | "liechtenstien" | still Diamond |
| Alias | "The Netherlands", "Holland" | Netherlands |
| Accents | "Côte d'Ivoire" | Ivory Coast |
| Short answers exact | "C" vs "R" (programming) | two different answers |
| Similar names | "Niger" vs "Nigeria" | Niger (Gold) and Nigeria (Bronze) |
| Wrong answer | "banana" | Miss, 0 |
| Empty / time-out | wait 25 s | "Time's up", 0 |
| Double submit | press Enter twice fast | only 1 answer counted |
| Daily is the same | reload, start Daily | same 7 prompts |
| Score total | 7 answers | total = sum of tiers, max 700 |
| Stats saved | reload page | games played / best stay |
| Drill moves | Diamond answer | drill goes down 100 m, meter counts up, dirt flies |
| Miss | wrong answer | drill bounces ("clunk"), depth stays the same |
| New layer | pass 60 / 160 / 300 / 420 / 560 m | banner "Entering the ..." |
| Learn mode on | any answer | fact card + Next button, game waits |
| Learn mode off | any answer | goes to the next prompt by itself |
| Back to surface | results → back button | drill rises back to 0 m |
| Same word, different question | "Mercury" (planet) vs "mercury" (element) | each shows its own fact |
| Dutch spelling | "Fryslân", "moederbord" | Friesland, Motherboard |
| Streak continues | played the last 3 days, play today | "4-day streak!" |
| Streak broken | last played 4 days ago | streak = 0 |
| Daily replay | play the Daily twice | 2nd time: "doesn't count", score unchanged |
| Not played today | open the start screen | "Play today's dig to keep your streak!" |
| Retry after wrong | "banana" (Olympics), then "surfing" | 1st: bonk + chip + try again; 2nd: Silver, "after 1 try" |
| Hint | "korfball" (Olympics) | 💡 demonstration-sport hint, can try again |
| Same wrong answer twice | "banana", "Banana" | "You already tried…", no extra chip |
| Empty answer | press Enter with empty box | "Type an answer first!", nothing counted |
| Give up | wrong try, then Give up | "Skipped (1 wrong try)", 0 m |
| Time runs out | wrong text in the box | "Time's up! (2 wrong tries)" |
| Last-second answer | correct text in the box when time ends | still counts |
| Plurals | "sharks", "blueberries" | Shark, Blueberry |
| Hint beats typo-fix | "greenland" (Europe) | hint, not Greece |
| Suggest | click 👍 on a wrong try (twice) | saved once, start screen shows "1 suggested answer" |

Verified results of version 1: a full test round scored 360/700, which was correct (50+100+10+0+100+100+0). All matching tests in the table passed.
