"use strict";

/* ---------- Data store (browser localStorage) ---------- */
const KEY = "civil-simplicity-v1";
const emptyStore = () => ({ users: [], currentId: null, custom: [] });

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.users) ? { ...emptyStore(), ...saved } : emptyStore();
  } catch {
    return emptyStore();
  }
}
let db = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* storage blocked: keep going in memory */ }
}

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const app = $("#app");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const me = () => db.users.find((u) => u.id === db.currentId);
const percent = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const allQuestions = () => [...QUESTIONS, ...db.custom];

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function rankFor(xp) {
  const i = RANKS.findLastIndex((r) => xp >= r.xp);
  return { ...RANKS[i], next: RANKS[i + 1] };
}

/* ---------- Scoring, badges and reports ---------- */
function recordAttempt(attempt) {
  const user = me();
  user.attempts.push({ ...attempt, date: new Date().toISOString() });
  user.xp += attempt.xp;

  const quizzes = user.attempts.filter((a) => a.type === "quiz");
  const earned = {
    first: true,
    perfect: quizzes.some((a) => a.correct === a.total),
    quick: user.attempts.some((a) => a.type === "game" && a.correct >= 12),
    scholar: Object.keys(TOPICS).every((t) => quizzes.some((a) => a.topic === t))
  };
  const fresh = Object.keys(BADGES).filter((b) => earned[b] && !user.badges.includes(b));
  user.badges.push(...fresh);
  save();
  return fresh;
}
function topicStats(user) {
  return Object.keys(TOPICS).map((id) => {
    const tries = user.attempts.filter((a) => a.type === "quiz" && a.topic === id);
    const correct = tries.reduce((n, a) => n + a.correct, 0);
    const total = tries.reduce((n, a) => n + a.total, 0);
    return { id, name: TOPICS[id].name, correct, total, pct: percent(correct, total) };
  });
}
const badgeNews = (fresh) =>
  fresh.length ? `<p class="good-text">New badge: ${fresh.map((b) => BADGES[b].name).join(", ")}</p>` : "";

/* ---------- Pages ---------- */
const PAGES = { home: "Home", quiz: "Quiz", game: "Game", leaderboard: "Leaderboard", report: "My report", admin: "Admin" };
let quiz = null;
let game = null;

function route() {
  if (game) clearInterval(game.timer);
  quiz = game = null;
  const wanted = location.hash.slice(1);
  const page = Object.hasOwn(PAGES, wanted) ? wanted : "home";
  const user = me();

  $("#who").textContent = user ? `${user.name}, ${user.xp} XP` : "";
  $("#nav").innerHTML = user
    ? Object.entries(PAGES).map(([id, name]) => `<a href="#${id}"${id === page ? ' aria-current="page"' : ""}>${name}</a>`).join("")
    : "";
  (user ? VIEWS[page] : loginView)();
  window.scrollTo(0, 0);
}

function loginView() {
  const players = db.users.map((u) => `<button data-act="login" data-id="${u.id}">${esc(u.name)}</button>`).join("");
  app.innerHTML = `
    <h1>Know your rights. Play to learn them.</h1>
    <p>Short quizzes and a quick card game about India's Constitution and the laws you meet every day.</p>
    <form class="panel" data-form="register">
      <label>Your name
        <input name="name" maxlength="24" required autocomplete="nickname">
      </label>
      <button class="main">Start playing</button>
    </form>
    ${players ? `<h2>Continue as</h2><div class="row">${players}</div>` : ""}`;
}

const VIEWS = {
  home() {
    const user = me();
    const rank = rankFor(user.xp);
    const progress = rank.next ? percent(user.xp - rank.xp, rank.next.xp - rank.xp) : 100;
    app.innerHTML = `
      <h1>${rank.name}</h1>
      <div class="bar"><i style="width:${progress}%"></i></div>
      <div class="meta"><span>${user.xp} XP</span><span>${rank.next ? `${rank.next.xp - user.xp} XP to ${rank.next.name}` : "Top rank reached"}</span></div>
      <div class="row">
        <button class="main" data-go="quiz">Take a quiz</button>
        <button data-go="game">Play Right or Duty?</button>
      </div>
      <h2>Badges</h2>
      <ul class="badges">${Object.entries(BADGES).map(([id, b]) => {
        const has = user.badges.includes(id);
        return `<li class="${has ? "" : "off"}"><div><strong>${b.name}</strong><small>${b.how}</small></div><span>${has ? "Earned" : "Locked"}</span></li>`;
      }).join("")}</ul>
      <h2>Not ${esc(user.name)}?</h2>
      <button data-act="logout">Switch player</button>`;
  },

  quiz() {
    const stats = topicStats(me());
    app.innerHTML = `
      <h1>Pick a topic</h1>
      <p>Five questions each. Every correct answer earns 10 XP.</p>
      <div class="topics">${stats.map((s) => `
        <button data-act="start-quiz" data-id="${s.id}">
          <strong>${s.name}</strong>
          <span>${TOPICS[s.id].blurb}${s.total ? `. ${s.pct}% correct so far` : ""}</span>
        </button>`).join("")}
      </div>`;
  },

  game() {
    app.innerHTML = `
      <h1>Right or Duty?</h1>
      <p>Sort as many cards as you can in 45 seconds. A right is something you are guaranteed. A duty is something asked of you.</p>
      <p>Each correct card earns 5 XP. From the third in a row, it earns 8.</p>
      <button class="main" data-act="start-game">Start the clock</button>`;
  },

  leaderboard() {
    const rows = [
      ...db.users.map((u) => ({ name: u.name, xp: u.xp, mine: u.id === db.currentId })),
      ...SAMPLE_PLAYERS.map((p) => ({ name: `${p.name} (sample)`, xp: p.xp }))
    ].sort((a, b) => b.xp - a.xp);
    app.innerHTML = `
      <h1>Leaderboard</h1>
      <p>Players on this device, plus three sample players.</p>
      <table><thead><tr><th>#</th><th>Player</th><th>Rank</th><th class="n">XP</th></tr></thead><tbody>
      ${rows.map((r, i) => `<tr class="${r.mine ? "me" : ""}"><td>${i + 1}</td><td>${esc(r.name)}</td><td>${rankFor(r.xp).name}</td><td class="n">${r.xp}</td></tr>`).join("")}
      </tbody></table>`;
  },

  report() {
    const user = me();
    const stats = topicStats(user);
    const played = stats.filter((s) => s.total);
    const weakest = [...played].sort((a, b) => a.pct - b.pct)[0];
    const untried = stats.find((s) => !s.total);
    let advice = "Finish a quiz to get your first feedback.";
    if (weakest && weakest.pct < 70) advice = `Revise ${weakest.name} next. You have ${weakest.pct}% there.`;
    else if (played.length && untried) advice = `Good going. Try ${untried.name} next.`;
    else if (played.length) advice = "You are at 70% or above in every topic.";

    app.innerHTML = `
      <h1>My report</h1>
      <p>${advice}</p>
      <h2>Accuracy by topic</h2>
      ${stats.map((s) => `<div class="meta" style="margin:.4rem 0"><span>${s.name}</span><span>${s.total ? `${s.correct} of ${s.total}` : "Not tried"}</span></div><div class="bar"><i style="width:${s.pct}%"></i></div>`).join("")}
      <h2>Recent activity</h2>
      ${user.attempts.length ? `<table><thead><tr><th>Activity</th><th class="n">Correct</th><th class="n">XP</th></tr></thead><tbody>
        ${user.attempts.slice(-8).reverse().map((a) => `<tr><td>${a.type === "quiz" ? TOPICS[a.topic].name : "Right or Duty?"}</td><td class="n">${a.correct} of ${a.total}</td><td class="n">${a.xp}</td></tr>`).join("")}
      </tbody></table>` : "<p>Nothing played yet.</p>"}`;
  },

  admin() {
    const attempts = db.users.flatMap((u) => u.attempts);
    app.innerHTML = `
      <h1>Admin</h1>
      <p>Open to everyone in this demo. A live version would need a server and an admin login.</p>
      <table><tbody>
        <tr><td>Players</td><td class="n">${db.users.length}</td></tr>
        <tr><td>Rounds played</td><td class="n">${attempts.length}</td></tr>
        <tr><td>Average accuracy</td><td class="n">${percent(attempts.reduce((n, a) => n + a.correct, 0), attempts.reduce((n, a) => n + a.total, 0))}%</td></tr>
        <tr><td>Questions</td><td class="n">${allQuestions().length}</td></tr>
      </tbody></table>
      <h2>Add a question</h2>
      <form class="panel" data-form="question">
        <label>Topic<select name="topic">${Object.entries(TOPICS).map(([id, t]) => `<option value="${id}">${t.name}</option>`).join("")}</select></label>
        <label>Question<textarea name="q" rows="2" required maxlength="200"></textarea></label>
        <label>Correct answer<input name="a" required maxlength="100"></label>
        <label>Wrong answer 1<input name="b" required maxlength="100"></label>
        <label>Wrong answer 2<input name="c" required maxlength="100"></label>
        <label>Wrong answer 3<input name="d" required maxlength="100"></label>
        <label>Explanation<textarea name="why" rows="2" required maxlength="300"></textarea></label>
        <button class="main">Add question</button>
      </form>
      <h2>Your added questions</h2>
      ${db.custom.length ? `<table><tbody>${db.custom.map((c) => `<tr><td>${esc(c.q)}</td><td class="n"><button class="danger" data-act="remove-question" data-id="${c.id}">Remove</button></td></tr>`).join("")}</tbody></table>` : "<p>None yet.</p>"}
      <h2>Data</h2>
      <div class="row">
        <button data-act="export">Download data</button>
        <button class="danger" data-act="reset">Erase all data</button>
      </div>`;
  }
};

/* ---------- Quiz ---------- */
function startQuiz(topic) {
  const picked = shuffle(allQuestions().filter((q) => q.topic === topic)).slice(0, 5);
  quiz = { topic, index: 0, correct: 0, items: picked.map((q) => ({ ...q, shown: shuffle(q.options) })) };
  showQuestion();
}
function showQuestion() {
  const { items, index, topic } = quiz;
  const item = items[index];
  app.innerHTML = `
    <div class="bar"><i style="width:${percent(index, items.length)}%"></i></div>
    <div class="meta"><span>${TOPICS[topic].name}</span><span>Question ${index + 1} of ${items.length}</span></div>
    <p class="question">${esc(item.q)}</p>
    <div class="options">${item.shown.map((o, i) => `<button data-act="answer" data-id="${i}">${esc(o)}</button>`).join("")}</div>
    <div id="feedback" aria-live="polite"></div>`;
  app.focus();
}
function answerQuestion(choice) {
  const item = quiz.items[quiz.index];
  const isRight = item.shown[choice] === item.options[0];
  if (isRight) quiz.correct++;
  document.querySelectorAll(".options button").forEach((b, i) => {
    b.disabled = true;
    if (item.shown[i] === item.options[0]) b.classList.add("good");
    else if (i === choice) b.classList.add("bad");
  });
  const last = quiz.index === quiz.items.length - 1;
  $("#feedback").innerHTML = `
    <p><span class="${isRight ? "good-text" : "bad-text"}">${isRight ? "Correct." : "Not quite."}</span> ${esc(item.why)}</p>
    <button class="main" data-act="next">${last ? "See result" : "Next question"}</button>`;
  $("#feedback button").focus();
}
function nextQuestion() {
  quiz.index++;
  if (quiz.index < quiz.items.length) return showQuestion();
  const { topic, correct, items } = quiz;
  finish({ type: "quiz", topic, correct, total: items.length, xp: correct * 10 },
    `<button class="main" data-act="start-quiz" data-id="${topic}">Try again</button><button data-go="quiz">Other topics</button>`);
}
function finish(attempt, buttons) {
  const fresh = recordAttempt(attempt);
  $("#who").textContent = `${me().name}, ${me().xp} XP`;
  app.innerHTML = `
    <p class="big">${attempt.correct} of ${attempt.total}</p>
    <p>You earned ${attempt.xp} XP. Your rank is ${rankFor(me().xp).name}.</p>
    ${badgeNews(fresh)}
    <div class="row">${buttons}<button data-go="report">My report</button></div>`;
  app.focus();
}

/* ---------- Game: Right or Duty? ---------- */
function startGame() {
  game = { deck: shuffle(STATEMENTS), index: 0, correct: 0, streak: 0, xp: 0, ends: Date.now() + 45000 };
  app.innerHTML = `
    <div class="meta"><span id="time">45 seconds</span><span id="score">0 XP</span></div>
    <div class="card-face" id="face" aria-live="polite"></div>
    <div class="sort"><button data-act="sort" data-id="right">Right</button><button data-act="sort" data-id="duty">Duty</button></div>
    <p class="note" id="note"></p>`;
  $("#face").textContent = game.deck[0].text;
  game.timer = setInterval(() => {
    const left = Math.max(0, Math.ceil((game.ends - Date.now()) / 1000));
    $("#time").textContent = `${left} seconds`;
    if (!left) endGame();
  }, 200);
}
function sortCard(choice) {
  const card = game.deck[game.index];
  const isRight = card.type === choice;
  game.streak = isRight ? game.streak + 1 : 0;
  if (isRight) {
    game.correct++;
    game.xp += game.streak >= 3 ? 8 : 5;
  }
  $("#note").innerHTML = `<span class="${isRight ? "good-text" : "bad-text"}">${isRight ? "Correct" : `No, that was a ${card.type}`}</span> (${card.ref})`;
  $("#score").textContent = `${game.xp} XP`;
  game.index++;
  if (game.index === game.deck.length) return endGame();
  $("#face").textContent = game.deck[game.index].text;
}
function endGame() {
  clearInterval(game.timer);
  const { correct, index, xp } = game;
  game = null;
  if (!index) return VIEWS.game();
  finish({ type: "game", topic: null, correct, total: index, xp }, `<button class="main" data-act="start-game">Play again</button>`);
}

/* ---------- Events ---------- */
const ACTIONS = {
  login(id) { db.currentId = id; save(); route(); },
  logout() { db.currentId = null; save(); route(); },
  "start-quiz": startQuiz,
  answer: (id) => answerQuestion(Number(id)),
  next: nextQuestion,
  "start-game": startGame,
  sort: sortCard,
  "remove-question"(id) { db.custom = db.custom.filter((q) => q.id !== id); save(); route(); },
  export() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: "application/json" }));
    link.download = "civil-simplicity-data.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  },
  reset() {
    if (!confirm("Erase every player, score and added question on this device?")) return;
    db = emptyStore();
    save();
    route();
  }
};

document.addEventListener("click", (e) => {
  // Tapping the current page's menu link starts that page afresh.
  if (e.target.closest("nav a[aria-current]")) return route();
  const button = e.target.closest("button");
  if (!button) return;
  if (button.dataset.go) {
    if (location.hash === `#${button.dataset.go}`) route();
    else location.hash = button.dataset.go;
  } else if (button.dataset.act) {
    ACTIONS[button.dataset.act](button.dataset.id);
  }
});

document.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, v.trim()]));
  if (Object.values(data).some((v) => !v)) return alert("Please fill in every field.");

  if (e.target.dataset.form === "register") {
    const known = db.users.find((u) => u.name.toLowerCase() === data.name.toLowerCase());
    const user = known || { id: newId(), name: data.name, xp: 0, attempts: [], badges: [] };
    if (!known) db.users.push(user);
    db.currentId = user.id;
  } else {
    const options = [data.a, data.b, data.c, data.d];
    if (new Set(options).size < 4) return alert("The four answers must all be different.");
    db.custom.push({ id: newId(), topic: data.topic, q: data.q, options, why: data.why });
  }
  save();
  route();
});

window.addEventListener("hashchange", route);
route();
