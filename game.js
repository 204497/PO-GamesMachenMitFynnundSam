// ===================== SETTINGS =====================
const ROUND_SIZE = 7;          // prompts per game
const TIME_PER_PROMPT = 25;    // seconds per prompt
const DIG_TIME = 1400;         // ms the drill takes to move (matches the CSS transition)

const TIERS = {
  0: { name: "Miss",    points: 0,   icon: "❌" },
  1: { name: "Pebble",  points: 10,  icon: "🪨" },
  2: { name: "Bronze",  points: 25,  icon: "🟫" },
  3: { name: "Silver",  points: 50,  icon: "⬜" },
  4: { name: "Gold",    points: 75,  icon: "🟨" },
  5: { name: "Diamond", points: 100, icon: "💎" }
};

// ===================== THE UNDERGROUND WORLD =====================
// 1 point = 1 metre deeper. A perfect game (700 pts) reaches the magma.
const PX_PER_METRE = 6;        // how many pixels one metre is on screen
const SURFACE_Y = 520;         // pixels of sky above the ground
const WORLD_DEPTH = 780;       // metres of underground we draw
const DRILL_SCREEN_Y = 0.22;   // the camera keeps the drill at 22% from the top of the screen

const LAYERS = [
  { name: "Topsoil",       from: 0,   color: "#6b4a2b", decos: ["🪱", "🌱", "🐜", "🥔"], dirt: "#8a6239" },
  { name: "Clay",          from: 60,  color: "#9a5b3a", decos: ["🪨", "🐌", "🏺"],       dirt: "#c07a52" },
  { name: "Bedrock",       from: 160, color: "#57545c", decos: ["🪨", "⛓️", "🪙"],       dirt: "#8d8a92" },
  { name: "Fossil Beds",   from: 300, color: "#6e604c", decos: ["🦴", "🐚", "🦕", "🦖"], dirt: "#a89676" },
  { name: "Crystal Caves", from: 420, color: "#2b2140", decos: ["💎", "🔮", "✨"],        dirt: "#b48cff", glow: true },
  { name: "Magma Core",    from: 560, color: "#4d1409", decos: ["🔥", "🌋", "♨️"],       dirt: "#ff7a1a", flicker: true }
];

function layerAt(depth) {
  let current = { name: "Surface" };
  for (const layer of LAYERS) if (depth >= layer.from) current = layer;
  return depth === 0 ? { name: "Surface", dirt: "#6b4a2b" } : current;
}

const yForDepth = m => SURFACE_Y + m * PX_PER_METRE;

// Draws the whole world once: sky, layers, decorations, labels, depth ticks.
function buildWorld() {
  const inner = $("world-inner");
  const totalHeight = yForDepth(WORLD_DEPTH);
  inner.style.height = totalHeight + "px";

  // Background: sky, grass, then one colour band per layer (with a soft 30px blend)
  const stops = [`#7fc4e8 0px`, `#d7eef5 ${SURFACE_Y - 24}px`, `#4f9a3c ${SURFACE_Y - 24}px`, `#3f7d2f ${SURFACE_Y}px`];
  LAYERS.forEach((layer, i) => {
    const top = yForDepth(layer.from);
    const bottom = i + 1 < LAYERS.length ? yForDepth(LAYERS[i + 1].from) : totalHeight;
    stops.push(`${layer.color} ${top + (i === 0 ? 0 : 30)}px`, `${layer.color} ${bottom}px`);
  });
  inner.style.background = `linear-gradient(to bottom, ${stops.join(", ")})`;

  const add = (html) => inner.insertAdjacentHTML("beforeend", html);
  add(`<div class="speckles" style="top:${SURFACE_Y}px; height:${totalHeight - SURFACE_Y}px"></div>`);

  // Surface: sun, drifting clouds, trees, camp
  add(`<div class="deco" style="left:82%; top:${SURFACE_Y - 400}px; font-size:64px">☀️</div>`);
  [[60, 48], [160, 70], [260, 36]].forEach(([y, sec], i) =>
    add(`<div class="cloud" style="top:${SURFACE_Y - 480 + y}px; animation-duration:${sec}s; animation-delay:-${i * 13}s">☁️</div>`));
  ["🌲 8%", "🌳 18%", "🌲 27%", "🏕️ 38%", "🌳 70%", "🌲 80%", "🌲 91%"].forEach(t => {
    const [emoji, x] = t.split(" ");
    add(`<div class="deco" style="left:${x}; top:${SURFACE_Y - 46}px; font-size:52px">${emoji}</div>`);
  });

  // Underground decorations, placed with a fixed seed so the world looks the same every time
  const rand = seededRandom(42);
  LAYERS.forEach((layer, i) => {
    const top = yForDepth(layer.from);
    const bottom = i + 1 < LAYERS.length ? yForDepth(LAYERS[i + 1].from) : totalHeight;
    const count = Math.round((bottom - top) / 38);
    for (let n = 0; n < count; n++) {
      let x = 3 + rand() * 94;
      if (Math.abs(x - 50) < 7) x += x < 50 ? -8 : 8;          // keep the tunnel clear
      const y = top + 30 + rand() * (bottom - top - 40);
      const emoji = layer.decos[Math.floor(rand() * layer.decos.length)];
      const size = 16 + rand() * 22;
      const cls = layer.glow ? "glow" : layer.flicker ? "flicker" : "";
      add(`<div class="deco ${cls}" style="left:${x}%; top:${y}px; font-size:${size}px; opacity:${0.45 + rand() * 0.5};
            transform:translate(-50%,-50%) rotate(${Math.round(rand() * 60 - 30)}deg); animation-delay:-${(rand() * 3).toFixed(1)}s">${emoji}</div>`);
    }
    add(`<div class="layer-label" style="top:${top}px"><span>${layer.from} m · ${layer.name}</span></div>`);
  });

  for (let m = 50; m < WORLD_DEPTH; m += 50) {
    add(`<div class="tick" style="top:${yForDepth(m)}px">${m} m</div>`);
  }
}

// ===================== CAMERA =====================
const camera = { depth: 0 };

// Moves the drill (and the camera following it) to a depth in metres.
function setDepth(metres, duration = DIG_TIME) {
  const oldDepth = camera.depth;
  camera.depth = metres;

  for (const el of [$("world-inner"), $("drill"), $("tunnel")]) {
    el.style.transitionDuration = duration + "ms";
  }
  const drillY = yForDepth(metres);
  $("drill").style.top = (drillY - 62) + "px";
  $("tunnel").style.top = SURFACE_Y + "px";
  $("tunnel").style.height = (metres * PX_PER_METRE) + "px";
  const cameraY = drillY - window.innerHeight * DRILL_SCREEN_Y;
  $("world-inner").style.transform = `translateY(${-cameraY}px)`;

  // Darker the deeper you go (but never pitch black)
  $("darkness").style.transitionDuration = duration + "ms";
  $("darkness").style.opacity = Math.min(0.85, Math.max(0, (metres - 80) / 500));

  animateNumber(oldDepth, metres, duration);

  // New layer? Show a banner
  const oldLayer = layerAt(oldDepth).name, newLayer = layerAt(metres).name;
  $("layer-name").textContent = newLayer;
  if (metres > oldDepth && newLayer !== oldLayer) {
    setTimeout(() => {
      const toast = $("layer-toast");
      toast.textContent = `Entering the ${newLayer}`;
      toast.classList.remove("show");
      void toast.offsetWidth;            // restart the CSS animation
      toast.classList.add("show");
    }, duration * 0.6);
  }
}

// Counts the depth meter up/down smoothly
function animateNumber(from, to, duration) {
  const start = performance.now();
  function step(now) {
    const t = duration > 0 ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    $("depth").textContent = Math.round(from + (to - from) * eased) + " m";
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Bits of dirt flying out of the hole
function burst(color, amount) {
  const box = $("particles");
  const x = window.innerWidth / 2, y = window.innerHeight * DRILL_SCREEN_Y;
  for (let i = 0; i < amount; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = x + "px";
    p.style.top = y + "px";
    p.style.background = color;
    p.style.setProperty("--dx", (Math.random() * 220 - 110) + "px");
    p.style.setProperty("--dy", (Math.random() * -140 + 20) + "px");
    p.style.setProperty("--rot", (Math.random() * 360) + "deg");
    box.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

// Drill down by `metres`, or bonk on a rock if it's 0
function dig(metres) {
  const drill = $("drill");
  if (metres === 0) {
    drill.classList.remove("bonk");
    void drill.offsetWidth;
    drill.classList.add("bonk");
    burst("#9a9aa0", 8);
    return;
  }
  drill.classList.add("digging");
  const target = camera.depth + metres;
  setDepth(target);
  let bursts = 0;
  const timer = setInterval(() => {
    burst(layerAt(camera.depth).dirt || "#8a6239", 6);
    if (++bursts >= 5) clearInterval(timer);
  }, DIG_TIME / 5);
  setTimeout(() => drill.classList.remove("digging"), DIG_TIME);
}

// ===================== TEXT HELPERS =====================

// Makes answers comparable: "  The Hague! " -> "hague", "Côte d'Ivoire" -> "cotedivoire"
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "") // remove accents
    .replace(/&/g, "and")
    .trim()
    .replace(/^the\s+/, "")                         // ignore leading "the"
    .replace(/[^a-z0-9+#]/g, "");                   // keep letters, digits, + and # (for C++ / C#)
}

// Levenshtein distance: how many single-letter edits turn a into b. Used to forgive typos.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

// How many typos we allow, based on word length. Short words must be exact ("c" vs "r"!).
function allowedTypos(length) {
  if (length >= 9) return 2;
  if (length >= 5) return 1;
  return 0;
}

function capitalize(text) {
  return text.replace(/(^|[\s-])([a-z])/g, (m, sep, ch) => sep + ch.toUpperCase());
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ===================== QUESTION BANK + FACTS =====================

// Turns the compact text format from questions.js into objects we can search.
function buildBank(raw) {
  return raw.map(q => {
    // Facts are stored per question, so "Mercury" the planet and "mercury" the element get different facts
    // Object.create(null) = an object WITHOUT built-in keys, so typing "constructor" can't find anything weird
    const factLookup = Object.create(null);
    for (const [answer, fact] of Object.entries(q.facts || {})) factLookup[normalize(answer)] = fact;
    const hints = Object.create(null);
    for (const [wrong, hint] of Object.entries(q.hints || {})) hints[normalize(wrong)] = hint;

    const answers = [];
    for (const [tier, list] of Object.entries(q.answers)) {
      for (const entry of list.split("|")) {
        const spellings = entry.split("/").map(s => s.trim());
        const keys = spellings.map(normalize);
        answers.push({
          display: capitalize(spellings[0]),
          keys,
          tier: Number(tier),
          fact: factLookup[keys[0]] || null
        });
      }
    }
    return { prompt: q.prompt, answers, hints };
  });
}

// Simple plural/singular forgiveness: "sharks" -> "shark", "blueberries" -> "blueberry"
function spellingVariants(typed) {
  const variants = [typed];
  if (typed.endsWith("ies")) variants.push(typed.slice(0, -3) + "y");
  if (typed.endsWith("es")) variants.push(typed.slice(0, -2));
  if (typed.endsWith("s")) variants.push(typed.slice(0, -1));
  return variants;
}

const BANK = buildBank(QUESTION_BANK);

// Finds which answer (if any) the player meant. Exact match first, then typo-tolerant.
function checkAnswer(question, input) {
  const typed = normalize(input);
  if (typed === "") return null;

  for (const variant of spellingVariants(typed)) {
    for (const ans of question.answers) {
      if (ans.keys.includes(variant)) return ans;
    }
  }

  // A known wrong answer (it has a hint)? Then don't let typo-correction turn it into a right one.
  // Example: "greenland" would otherwise be "corrected" to "griekenland" (Greece).
  if (spellingVariants(typed).some(v => v in question.hints)) return null;

  let best = null, bestDist = Infinity;
  for (const ans of question.answers) {
    for (const key of ans.keys) {
      const dist = editDistance(typed, key);
      if (dist <= allowedTypos(key.length) && dist < bestDist) {
        best = ans;
        bestDist = dist;
      }
    }
  }
  return best;
}

// The fact to show: about your own answer if we have one, otherwise about a rare answer you missed.
function pickFact(question, answer) {
  if (answer && answer.fact) return { title: `💡 ${answer.display}`, text: answer.fact };
  const withFacts = question.answers.filter(a => a.fact);
  if (withFacts.length === 0) return null;
  const rarest = Math.max(...withFacts.map(a => a.tier));
  const options = withFacts.filter(a => a.tier === rarest);
  const pick = options[Math.floor(Math.random() * options.length)];
  return { title: `💡 You could have said: ${pick.display} (${TIERS[pick.tier].name})`, text: pick.fact };
}

// ===================== DAILY SEED =====================
// Everyone gets the same prompts on the same day: the date is turned into a number
// that seeds a random generator. Same seed -> same "random" order.

function dateKey(d) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function todayString() { return dateKey(new Date()); }
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);   // setDate handles month/year changes for us
  return dateKey(d);
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRandom(seed) {          // "mulberry32" generator
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickQuestions(random) {
  const pool = [...BANK];
  for (let i = pool.length - 1; i > 0; i--) {     // Fisher-Yates shuffle
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(ROUND_SIZE, pool.length));
}

// ===================== SAVED STATS (localStorage) =====================

function loadStats() {
  return JSON.parse(localStorage.getItem("rarefind-stats") || '{"best":0,"played":0,"daily":{}}');
}
function saveStats(stats) {
  localStorage.setItem("rarefind-stats", JSON.stringify(stats));
}

// ===================== STREAKS =====================
// Streak = how many days in a row you played the Daily dig.
// If you haven't played today yet, your streak from yesterday still counts (you have until midnight).
function currentStreak(stats) {
  let day = stats.daily[todayString()] !== undefined ? 0 : 1;
  let streak = 0;
  while (stats.daily[daysAgo(day)] !== undefined) {
    streak++;
    day++;
  }
  return streak;
}

// The last 7 days as little blocks: filled if you played the Daily that day
function weekHtml(stats) {
  const letters = ["S", "M", "T", "W", "T", "F", "S"];
  let html = "";
  for (let n = 6; n >= 0; n--) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    const played = stats.daily[dateKey(d)] !== undefined;
    html += `<div class="day ${played ? "played" : ""} ${n === 0 ? "today" : ""}">
      <span>${letters[d.getDay()]}</span>${played ? "🔥" : "·"}</div>`;
  }
  return html;
}

// ===================== GAME STATE =====================

const game = {
  mode: "practice",
  learn: true,
  questions: [],
  index: 0,
  score: 0,
  results: [],         // { question, input, answer, fact, tries }
  tries: [],           // wrong answers given for the current prompt
  timeLeft: 0,
  timerId: null,
  locked: false,       // true after answering, so you can't answer twice
  waitingNext: false   // true while the fact card is shown
};

function $(id) { return document.getElementById(id); }

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $("screen-" + name).classList.add("active");
  $("ui").scrollTop = 0;
}

function startGame(mode) {
  game.mode = mode;
  game.learn = $("learn-toggle").checked;
  const seed = mode === "daily" ? hashString(todayString()) : Date.now();
  game.questions = pickQuestions(seededRandom(seed));
  game.index = 0;
  game.score = 0;
  game.results = [];
  if (camera.depth !== 0) setDepth(0, 800);
  showScreen("game");
  showQuestion();
}

function showQuestion() {
  const q = game.questions[game.index];
  $("progress").textContent = `${game.index + 1} / ${game.questions.length}`;
  $("score").textContent = `${game.score} pts`;
  $("prompt").textContent = q.prompt;
  $("prompt").classList.remove("enter");
  void $("prompt").offsetWidth;
  $("prompt").classList.add("enter");
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("fact-card").classList.add("hidden");
  $("answer-input").value = "";
  $("answer-input").disabled = false;
  $("answer-input").focus();
  $("btn-skip").disabled = false;
  game.locked = false;
  game.waitingNext = false;
  game.tries = [];
  renderTries();

  game.timeLeft = TIME_PER_PROMPT;
  updateTimerBar();
  clearInterval(game.timerId);
  game.timerId = setInterval(() => {
    game.timeLeft -= 0.1;
    updateTimerBar();
    if (game.timeLeft <= 0) timeUp();
  }, 100);
}

function updateTimerBar() {
  const pct = Math.max(0, game.timeLeft / TIME_PER_PROMPT) * 100;
  $("timer-bar").style.width = pct + "%";
  $("timer-bar").classList.toggle("low", game.timeLeft < 6);
}

// Shows a short message under the input (used while you can still try again)
function showFeedback(html, extraClass = "") {
  const fb = $("feedback");
  fb.innerHTML = html;
  fb.className = "feedback " + extraClass;
  void fb.offsetWidth;          // restart the pop animation
  fb.classList.add("pop");
}

// Called when you press Dig (or Enter). A wrong answer is NOT the end: you can try again until time runs out.
function submitAnswer() {
  if (game.locked) return;
  const q = game.questions[game.index];
  const input = $("answer-input").value.trim();
  const typed = normalize(input);
  const answer = checkAnswer(q, input);

  if (answer) return finishQuestion(answer, input, "answered");

  const box = $("answer-input");
  box.value = "";
  box.focus();

  if (typed === "") {
    showFeedback("✏️ Type an answer first!", "try");
    return;
  }
  if (game.tries.some(t => normalize(t) === typed)) {
    showFeedback(`🔁 You already tried "${escapeHtml(input)}". Try something else!`, "try");
    return;
  }

  game.tries.push(input);
  renderTries();
  const hint = spellingVariants(typed).map(v => q.hints[v]).find(Boolean);
  showFeedback(hint
    ? `💡 ${escapeHtml(hint)}`
    : `❌ "${escapeHtml(input)}" isn't on the list. Try another answer!`, "try");
  dig(0);                       // the drill bonks on a rock
  box.classList.remove("shake");
  void box.offsetWidth;
  box.classList.add("shake");
}

function renderTries() {
  $("tries").innerHTML = game.tries.map(t => `<span class="chip">✗ ${escapeHtml(t)}</span>`).join("");
}

// Timer ran out: check what's still in the box one last time
function timeUp() {
  if (game.locked) return;
  const q = game.questions[game.index];
  const input = $("answer-input").value.trim();
  const answer = checkAnswer(q, input);
  if (!answer && input && !game.tries.some(t => normalize(t) === normalize(input))) game.tries.push(input);
  finishQuestion(answer, input, "timeout");
}

// End of one prompt: score it, drill, show the fact, go on.
function finishQuestion(answer, input, reason) {
  game.locked = true;
  clearInterval(game.timerId);
  const q = game.questions[game.index];
  const tier = TIERS[answer ? answer.tier : 0];
  const fact = pickFact(q, answer);

  game.score += tier.points;
  game.results.push({ question: q, input, answer, fact, tries: [...game.tries] });

  $("answer-input").disabled = true;
  $("btn-skip").disabled = true;
  $("score").textContent = `${game.score} pts`;
  const triedText = game.tries.length ? ` (${game.tries.length} wrong ${game.tries.length === 1 ? "try" : "tries"})` : "";
  showFeedback(answer
    ? `${tier.icon} <b>${answer.display}</b> — ${tier.name}! +${tier.points} m${game.tries.length ? ` <small>after ${game.tries.length} ${game.tries.length === 1 ? "try" : "tries"}</small>` : ""}`
    : reason === "skip" ? `⏭️ Skipped${triedText}` : `⏰ Time's up!${triedText}`);

  dig(tier.points);   // 1 point = 1 metre

  const isLast = game.index === game.questions.length - 1;
  if (game.learn && fact) {
    setTimeout(() => {
      $("fact-title").textContent = fact.title;
      $("fact-text").textContent = fact.text;
      $("btn-next").textContent = isLast ? "See results" : "Next ↓";
      $("fact-card").classList.remove("hidden");
      $("btn-next").focus({ preventScroll: true });
      game.waitingNext = true;
    }, tier.points ? DIG_TIME * 0.7 : 500);
  } else {
    setTimeout(nextQuestion, tier.points ? DIG_TIME + 300 : 1300);
  }
}

function nextQuestion() {
  game.waitingNext = false;
  game.index++;
  if (game.index < game.questions.length) showQuestion();
  else endGame();
}

function endGame() {
  const stats = loadStats();
  stats.played++;
  stats.best = Math.max(stats.best, game.score);
  let streakMessage = "";
  if (game.mode === "daily") {
    if (!(todayString() in stats.daily)) {
      stats.daily[todayString()] = game.score;    // only the first daily attempt counts
      const streak = currentStreak(stats);
      stats.bestStreak = Math.max(stats.bestStreak || 0, streak);
      streakMessage = streak === 1
        ? "🔥 Streak started! Come back tomorrow to keep it going."
        : `🔥 ${streak}-day streak!${streak === stats.bestStreak ? " That's your record!" : ""}`;
    } else {
      streakMessage = "You already played today's dig, so this replay doesn't count.";
    }
  }
  saveStats(stats);
  $("streak-message").textContent = streakMessage;

  const max = game.questions.length * TIERS[5].points;
  $("final-score").textContent = `${game.score} / ${max} pts`;
  $("final-depth").textContent = `You drilled ${game.score} m deep, into the ${layerAt(game.score).name}.`;
  $("share-line").textContent = shareIcons();

  $("results-list").innerHTML = game.results.map((r, i) => {
    const tier = TIERS[r.answer ? r.answer.tier : 0];
    const rareOnes = r.question.answers.filter(a => a.tier === 5).slice(0, 3).map(a => a.display);
    const yours = r.answer ? r.answer.display : "—";
    // Wrong tries get a button: "this should count!" -> saved as a suggestion
    const tries = r.tries.map((t, j) =>
      `<button class="suggest" data-row="${i}" data-try="${j}" title="Think this should count? Suggest it!">✗ ${escapeHtml(t)} <span>👍 should count</span></button>`
    ).join("");
    return `<div class="result-row">
      <div class="q">${r.question.prompt}</div>
      <div class="a">${tier.icon} ${yours} <small>(${tier.name}, +${tier.points})</small></div>
      ${tries ? `<div class="tried">Wrong tries: ${tries}</div>` : ""}
      <div class="rare">💎 Diamond answers: ${rareOnes.join(", ")}</div>
      ${r.fact ? `<div class="fact">${escapeHtml(r.fact.title)}: ${escapeHtml(r.fact.text)}</div>` : ""}
    </div>`;
  }).join("");

  showScreen("results");
  updateStartStats();
}

// ===================== SUGGESTED ANSWERS =====================
// Answers players think should count. Saved in localStorage so YOU (the maker) can add them to questions.js.

function loadSuggestions() {
  return JSON.parse(localStorage.getItem("rarefind-suggestions") || "[]");
}

function addSuggestion(prompt, answer) {
  const list = loadSuggestions();
  if (!list.some(s => s.prompt === prompt && normalize(s.answer) === normalize(answer))) {
    list.push({ prompt, answer, date: todayString() });
    localStorage.setItem("rarefind-suggestions", JSON.stringify(list));
  }
  updateSuggestBox();
}

function updateSuggestBox() {
  const list = loadSuggestions();
  $("suggest-box").classList.toggle("hidden", list.length === 0);
  $("suggest-count").textContent = `${list.length} suggested ${list.length === 1 ? "answer" : "answers"} waiting to be added`;
}

function suggestionsText() {
  return loadSuggestions().map(s => `${s.prompt}: ${s.answer}`).join("\n");
}

function shareIcons() {
  return game.results.map(r => TIERS[r.answer ? r.answer.tier : 0].icon).join("");
}

function updateStartStats() {
  const stats = loadStats();
  const todayScore = stats.daily[todayString()];
  const streak = currentStreak(stats);
  $("stats").textContent = `Games played: ${stats.played} · Deepest: ${stats.best} m`;
  $("streak-count").textContent = streak;
  $("streak-best").textContent = `Best streak: ${stats.bestStreak || 0}`;
  $("streak-hint").textContent = todayScore !== undefined
    ? `✅ Today's dig done: ${todayScore} m`
    : streak > 0 ? "⏳ Play today's dig to keep your streak!" : "Play the Daily dig every day to build a streak.";
  $("week").innerHTML = weekHtml(stats);
  $("btn-daily").textContent = todayScore !== undefined ? "Daily dig ✓ (replay, won't count)" : "Daily dig";
}

// ===================== BUTTONS =====================

$("answer-form").addEventListener("submit", e => { e.preventDefault(); submitAnswer(); });
$("btn-next").addEventListener("click", () => { if (game.waitingNext) nextQuestion(); });
$("btn-daily").addEventListener("click", () => startGame("daily"));
$("btn-practice").addEventListener("click", () => startGame("practice"));
$("btn-home").addEventListener("click", () => { setDepth(0, 2200); showScreen("start"); });
$("btn-share").addEventListener("click", () => {
  const text = `Rare Find ${todayString()}\n${shareIcons()}\n${game.score} m deep`;
  navigator.clipboard.writeText(text).then(() => { $("btn-share").textContent = "Copied!"; });
  setTimeout(() => { $("btn-share").textContent = "Copy result"; }, 1500);
});
$("btn-skip").addEventListener("click", () => {
  if (!game.locked) finishQuestion(null, "", "skip");
});
$("results-list").addEventListener("click", e => {
  const btn = e.target.closest(".suggest");
  if (!btn || btn.classList.contains("done")) return;
  const r = game.results[btn.dataset.row];
  addSuggestion(r.question.prompt, r.tries[btn.dataset.try]);
  btn.classList.add("done");
  btn.querySelector("span").textContent = "✓ suggested";
});
$("btn-copy-suggest").addEventListener("click", () => {
  navigator.clipboard.writeText(suggestionsText()).then(() => { $("btn-copy-suggest").textContent = "Copied!"; });
  setTimeout(() => { $("btn-copy-suggest").textContent = "Copy list"; }, 1500);
});
$("btn-clear-suggest").addEventListener("click", () => {
  localStorage.removeItem("rarefind-suggestions");
  updateSuggestBox();
});
$("learn-toggle").addEventListener("change", e => localStorage.setItem("rarefind-learn", e.target.checked));
window.addEventListener("resize", () => setDepth(camera.depth, 0));

// ===================== START =====================
$("learn-toggle").checked = localStorage.getItem("rarefind-learn") !== "false";
$("tier-legend").innerHTML = [1, 2, 3, 4, 5]
  .map(t => `<div class="tier-chip"><b>${TIERS[t].icon}</b>${TIERS[t].name}<br>${TIERS[t].points} m</div>`)
  .join("");
buildWorld();
setDepth(0, 0);
updateStartStats();
updateSuggestBox();
