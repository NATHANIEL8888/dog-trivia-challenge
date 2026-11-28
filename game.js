"use strict";

const LETTERS = ["A", "B", "C", "D"];
const BADGE = ["#ffb703", "#8ecae6", "#b8e986", "#f6a6e0"];
const GOOD = ["Woof-tastic!", "Pawsome!", "You're a top dog!", "Fetch-ing job!", "Tail-wagging right!", "Bark-ing brilliant!", "Paw-fect!"];
const BAD = ["Ruh-roh! Not quite.", "Nice try, pup!", "Good sniff, wrong trail!", "Oops! Almost.", "So close, buddy!", "That one got away!"];

const MODE_META = {
  easy: { name: "Easy", emoji: "🐶", tag: "Puppy Level" },
  medium: { name: "Medium", emoji: "🐕", tag: "Good Dog Level" },
  hard: { name: "Hard", emoji: "🏆", tag: "Top Dog Level" },
};

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

function pickOne(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function deal(mode) {
  const bank = QUESTIONS[mode];
  const order = shuffle(bank.map((_, i) => i)).slice(0, 15);
  return order.map((i) => {
    const r = bank[i];
    const num = String(i + 1).padStart(2, "0");
    return {
      q: r.q,
      answer: r.a,
      opts: shuffle([r.a, r.w1, r.w2, r.w3]),
      fact: r.fact,
      img: "images/" + mode + "-" + num + ".jpg",
    };
  });
}

const startScreen = document.getElementById("start-screen");
const playScreen = document.getElementById("play-screen");
const endScreen = document.getElementById("end-screen");
const playMeta = document.getElementById("play-meta");
const playBar = document.getElementById("play-bar");
const playPic = document.getElementById("play-pic");
const playQ = document.getElementById("play-q");
const playChoices = document.getElementById("play-choices");
const playFeedback = document.getElementById("play-feedback");
const endCard = document.getElementById("end-card");
const btnAgain = document.getElementById("btn-again");
const btnHome = document.getElementById("btn-home");

let mode = null;
let items = [];
let index = 0;
let picked = null;
let score = 0;
let streak = 0;
let best = 0;

function show(el) {
  startScreen.classList.add("hidden");
  playScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  el.classList.remove("hidden");
}

function start(nextMode) {
  mode = nextMode;
  items = deal(mode);
  index = 0;
  picked = null;
  score = 0;
  streak = 0;
  best = 0;
  show(playScreen);
  renderQuestion();
}

function renderQuestion() {
  const it = items[index];
  const meta = MODE_META[mode];
  const streakPill = streak >= 2
    ? '<span class="pill" style="background:#ff9f80">🔥 ' + streak + " in a row!</span>"
    : "";
  playMeta.innerHTML =
    '<span class="pill" style="background:var(--' + mode + ')">' + meta.emoji + " " + meta.name + "</span>" +
    '<span class="pill">Question ' + (index + 1) + " of " + items.length + "</span>" +
    '<span class="pill">⭐ Score: ' + score + "</span>" +
    streakPill;
  playBar.style.width = ((index + (picked !== null ? 1 : 0)) / items.length) * 100 + "%";
  playPic.src = it.img;
  playPic.alt = "A dog picture clue for this question";
  playQ.textContent = it.q;
  playFeedback.innerHTML = "";
  playChoices.innerHTML = "";
  it.opts.forEach((opt, k) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.innerHTML =
      '<span class="letter" style="background:' + BADGE[k] + '">' + LETTERS[k] + "</span>" +
      escapeHtml(opt);
    btn.addEventListener("click", function () { choose(opt); });
    playChoices.appendChild(btn);
  });
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function choose(opt) {
  if (picked !== null) return;
  const it = items[index];
  picked = opt;
  const right = opt === it.answer;
  const cheer = pickOne(right ? GOOD : BAD);
  if (right) {
    score += 1;
    streak += 1;
    if (streak > best) best = streak;
  } else {
    streak = 0;
  }
  const meta = MODE_META[mode];
  const streakPill = streak >= 2
    ? '<span class="pill" style="background:#ff9f80">🔥 ' + streak + " in a row!</span>"
    : "";
  playMeta.innerHTML =
    '<span class="pill" style="background:var(--' + mode + ')">' + meta.emoji + " " + meta.name + "</span>" +
    '<span class="pill">Question ' + (index + 1) + " of " + items.length + "</span>" +
    '<span class="pill">⭐ Score: ' + score + "</span>" +
    streakPill;
  playBar.style.width = ((index + 1) / items.length) * 100 + "%";
  Array.prototype.forEach.call(playChoices.querySelectorAll(".choice"), function (btn, k) {
    const text = it.opts[k];
    const isRight = text === it.answer;
    const isPicked = text === picked;
    btn.disabled = true;
    if (isRight) {
      btn.classList.add("right");
      btn.innerHTML += "  ✅";
    } else if (isPicked) {
      btn.classList.add("wrong");
      btn.innerHTML += "  ❌";
    } else {
      btn.classList.add("dim");
    }
  });
  const last = index === items.length - 1;
  const box = document.createElement("div");
  box.className = "feedback " + (right ? "good" : "bad");
  box.innerHTML =
    '<div class="cheer">' + (right ? "🎉 " : "🐾 ") + escapeHtml(cheer) + "</div>" +
    (right ? "" : '<div class="answer">The right answer is: ' + escapeHtml(it.answer) + "</div>") +
    '<div class="fact">🦴 Fun fact: ' + escapeHtml(it.fact) + "</div>";
  const next = document.createElement("button");
  next.type = "button";
  next.className = "action";
  next.textContent = last ? "See my score! 🏁" : "Next question ➜";
  next.addEventListener("click", function () {
    if (last) {
      renderEnd();
    } else {
      picked = null;
      index += 1;
      renderQuestion();
    }
  });
  playFeedback.appendChild(box);
  playFeedback.appendChild(next);
}

function renderEnd() {
  const meta = MODE_META[mode];
  const total = items.length;
  const pct = score / total;
  const stars = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
  let msg;
  if (score === 15) msg = "PERFECT! You are a Dog Trivia Champion! 🏆";
  else if (score >= 12) msg = "Amazing! You are a real Top Dog! 🌟";
  else if (score >= 8) msg = "Great job! You're a Good Dog! 🦴";
  else if (score >= 4) msg = "Nice work! You're a puppy in training. Keep learning! 🐶";
  else msg = "Every great dog starts as a puppy. Try again, you've got this! 🐾";
  endCard.className = "end-card " + mode;
  endCard.innerHTML =
    '<div class="kicker">' + meta.emoji + " " + meta.name + " mode finished!</div>" +
    '<div class="score">' + score + " / " + total + "</div>" +
    '<div class="stars">' + "⭐".repeat(stars) + "</div>" +
    '<div class="msg">' + escapeHtml(msg) + "</div>" +
    '<div class="streak">Longest streak: ' + best + " in a row</div>";
  btnAgain.textContent = "🔁 Play again (" + meta.name + ")";
  show(endScreen);
}

document.querySelectorAll(".mode-btn").forEach(function (btn) {
  btn.addEventListener("click", function () { start(btn.getAttribute("data-mode")); });
});
btnAgain.addEventListener("click", function () { start(mode); });
btnHome.addEventListener("click", function () { show(startScreen); });
