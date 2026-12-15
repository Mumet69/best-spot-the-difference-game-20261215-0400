// main.js — game state and flow for The Cartographer's Twins.
// Six scenes of rising difficulty (5 to 12 differences), a countdown
// with a colour-shifting timer bar, combo scoring, a limited hint lens
// on cooldown, wrong-click time penalties, pause, a relaxed mode, and
// full keyboard play. Clicking either panel marks both twins.

import { SCENES } from "./scenes.js";
import {
  PANEL_W, PANEL_H, drawFoundRing, drawHintLens, drawWrongMark,
  makeSparkles, stepSparkles, drawKeyboardLens,
} from "./render.js";
import {
  playFoundChime, playWrongThud, playHintShimmer, playClockTick,
  playSceneFanfare, playTimeUp, playButtonClick, setSoundEnabled, soundEnabled,
} from "./audio.js";
import { attachPanelPointer, attachKeyboard, KeyboardLens } from "./input.js";

const els = {};
for (const id of [
  "scene-name", "remaining-count", "score", "combo", "clock", "hints-left",
  "timer-bar", "panel-left", "panel-right", "overlay", "overlay-title",
  "overlay-stars", "overlay-text", "overlay-button", "progress", "message",
  "hint-button", "pause-button", "restart-button", "mode-button", "sound-button",
]) {
  els[id] = document.getElementById(id);
}
const ctxLeft = els["panel-left"].getContext("2d");
const ctxRight = els["panel-right"].getContext("2d");
const lens = new KeyboardLens();

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  combo: 1,
  lastFindAt: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintCooldownUntil: 0,
  hintDiff: null,
  hintStartedAt: 0,
  timeLeft: SCENES[0].timeLimit,
  timeLimit: SCENES[0].timeLimit,
  playing: true,
  paused: false,
  relaxed: false,
  completed: new Set(),
  sparkles: { left: [], right: [] },
  wrongMarks: [],
  revealed: false,
  lastTickSecond: -1,
  demoFrozen: false,
};

function currentScene() {
  return SCENES[state.sceneIndex];
}

function remainingCount() {
  return currentScene().diffs.length - state.found.size;
}

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function setMessage(text) {
  els.message.textContent = text;
}

function refreshHud() {
  const scene = currentScene();
  els["scene-name"].textContent =
    `Scene ${state.sceneIndex + 1} of ${SCENES.length} · ${scene.name} — ${scene.subtitle}`;
  els["remaining-count"].textContent = String(remainingCount());
  els.score.textContent = String(state.score);
  els.combo.textContent = `×${state.combo}`;
  els.clock.textContent = state.relaxed ? "∞" : formatClock(state.timeLeft);
  els.clock.classList.toggle("danger", !state.relaxed && state.timeLeft <= 20);
  els["hints-left"].textContent = String(state.hintsLeft);
  const fraction = state.relaxed ? 1 : Math.max(0, state.timeLeft / state.timeLimit);
  els["timer-bar"].style.width = `${fraction * 100}%`;
  els["timer-bar"].className = fraction <= 0.16 ? "danger" : fraction <= 0.38 ? "warn" : "";
  els["hint-button"].disabled = state.hintsLeft <= 0 || !state.playing;
  els["mode-button"].textContent = state.relaxed ? "Mode: Relaxed" : "Mode: Timed";
  els["sound-button"].textContent = soundEnabled() ? "Sound: On" : "Sound: Off";
  els["pause-button"].innerHTML = state.paused ? "▶ Resume <kbd>P</kbd>" : "❚❚ Pause <kbd>P</kbd>";
  [...els.progress.children].forEach((dot, i) => {
    dot.className = "dot" +
      (i === state.sceneIndex ? " current" : "") +
      (state.completed.has(i) ? " done" : "");
    dot.textContent = state.completed.has(i) ? "✓" : String(i + 1);
  });
}

function buildProgressDots() {
  els.progress.innerHTML = "";
  SCENES.forEach((scene, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.title = `Scene ${i + 1}: ${scene.name} (${scene.diffs.length} differences)`;
    dot.addEventListener("click", () => {
      playButtonClick();
      startScene(i, true);
    });
    els.progress.appendChild(dot);
  });
}

function startScene(index, keepScore = false) {
  state.sceneIndex = index;
  state.found = new Set();
  state.combo = 1;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintDiff = null;
  state.hintCooldownUntil = 0;
  state.timeLimit = currentScene().timeLimit;
  state.timeLeft = state.timeLimit;
  state.playing = true;
  state.paused = false;
  state.revealed = false;
  state.sparkles = { left: [], right: [] };
  state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  els.overlay.hidden = true;
  setMessage(
    `Find ${currentScene().diffs.length} differences. Click either picture — ` +
    (state.relaxed ? "take all the time you need." : "wrong clicks cost 5 seconds."));
  refreshHud();
}

function starsForScene() {
  const timeBonus = state.relaxed ? 0.5 : state.timeLeft / state.timeLimit;
  if (state.mistakes === 0 && timeBonus > 0.35) return 3;
  if (state.mistakes <= 3 && timeBonus > 0.15) return 2;
  return 1;
}

function showOverlay(title, stars, text, buttonText, onButton) {
  els["overlay-title"].textContent = title;
  els["overlay-stars"].textContent = stars ? "★".repeat(stars) + "☆".repeat(3 - stars) : "";
  els["overlay-text"].textContent = text;
  els["overlay-button"].textContent = buttonText;
  els["overlay-button"].onclick = () => {
    playButtonClick();
    els.overlay.hidden = true;
    onButton();
  };
  els.overlay.hidden = false;
}

function completeScene() {
  state.playing = false;
  state.completed.add(state.sceneIndex);
  const timeBonus = state.relaxed ? 0 : Math.round(state.timeLeft) * 5;
  state.score += 500 + timeBonus;
  playSceneFanfare();
  const stars = starsForScene();
  const last = state.sceneIndex === SCENES.length - 1;
  refreshHud();
  if (last && state.completed.size === SCENES.length) {
    showOverlay("Atlas complete!", stars,
      `Every twin map reconciled. Final score ${state.score} — the Cartographer salutes you.`,
      "Play the atlas again ↺",
      () => { state.completed.clear(); startScene(0); });
  } else {
    showOverlay("Scene complete!", stars,
      `All ${currentScene().diffs.length} differences found` +
      (state.relaxed ? "." : ` with ${formatClock(state.timeLeft)} to spare (+${timeBonus} time bonus).`) +
      ` Score ${state.score}.`,
      last ? "Back to scene 1 ↺" : "Next scene →",
      () => startScene((state.sceneIndex + 1) % SCENES.length, true));
  }
}

function timeUp() {
  state.playing = false;
  state.revealed = true;
  playTimeUp();
  setMessage("Time up — the red rings show what the twins were hiding.");
  refreshHud();
  showOverlay("The ink dried…", 0,
    `${remainingCount()} difference${remainingCount() === 1 ? "" : "s"} still hidden. ` +
    "Study the red rings, then try the scene again.",
    "Try again ↺",
    () => startScene(state.sceneIndex, true));
}

function markDifference(side, x, y) {
  if (!state.playing || state.paused) return;
  const scene = currentScene();
  const hit = scene.diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
  const now = performance.now();
  if (hit) {
    state.found.add(hit.id);
    state.combo = now - state.lastFindAt < 8000 ? Math.min(state.combo + 1, 8) : 1;
    state.lastFindAt = now;
    const gained = 100 * state.combo;
    state.score += gained;
    if (state.hintDiff && state.hintDiff.id === hit.id) state.hintDiff = null;
    state.sparkles.left.push(...makeSparkles(hit.x, hit.y));
    state.sparkles.right.push(...makeSparkles(hit.x, hit.y));
    playFoundChime(state.combo);
    setMessage(`Found: ${hit.label}. +${gained} points` +
      (remainingCount() ? ` — ${remainingCount()} to go.` : "."));
    refreshHud();
    if (remainingCount() === 0) setTimeout(completeScene, 650);
  } else {
    const already = scene.diffs.some((d) =>
      state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (already) {
      setMessage("That one is already ringed — the twins agree there now.");
      return;
    }
    state.mistakes += 1;
    state.combo = 1;
    state.wrongMarks.push({ side, x, y, at: now });
    playWrongThud();
    if (!state.relaxed) {
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      setMessage("No difference there — 5 seconds of ink lost.");
      if (state.timeLeft <= 0) { refreshHud(); timeUp(); return; }
    } else {
      setMessage("No difference there. Look again, slowly.");
    }
    refreshHud();
  }
}

function useHint() {
  if (!state.playing || state.paused) return;
  const now = performance.now();
  if (state.hintsLeft <= 0) {
    setMessage("No hints left in this scene — trust your eyes.");
    return;
  }
  if (now < state.hintCooldownUntil) {
    setMessage(`The brass lens is cooling down (${Math.ceil((state.hintCooldownUntil - now) / 1000)}s).`);
    return;
  }
  const unfound = currentScene().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  state.hintDiff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintStartedAt = now;
  state.hintCooldownUntil = now + 12000;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 150);
  playHintShimmer();
  setMessage("The brass lens circles one hidden difference… (−150 points)");
  refreshHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  if (state.paused) {
    showOverlay("Paused", 0, "The twins wait, patiently.", "Resume ▶", () => {
      state.paused = false;
      refreshHud();
    });
  } else {
    els.overlay.hidden = true;
  }
  refreshHud();
}

function toggleMode() {
  state.relaxed = !state.relaxed;
  playButtonClick();
  setMessage(state.relaxed
    ? "Relaxed mode: no clock, no penalties."
    : "Timed mode: the ink is drying again.");
  refreshHud();
}

// --- rendering ---------------------------------------------------------------

function drawPanel(ctx, side, now, dt) {
  const scene = currentScene();
  const changed = side === "right" ? new Set(scene.diffs.map((d) => d.id)) : new Set();
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  scene.paint(ctx, changed);
  for (const d of scene.diffs) {
    if (state.found.has(d.id)) drawFoundRing(ctx, d, now);
    else if (state.revealed) {
      ctx.save();
      ctx.strokeStyle = "#ff4d3d";
      ctx.lineWidth = 4;
      ctx.setLineDash([9, 7]);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
  if (state.hintDiff && !state.found.has(state.hintDiff.id)) {
    const progress = Math.min(1, (now - state.hintStartedAt) / 1600);
    drawHintLens(ctx, state.hintDiff, progress);
    if (now - state.hintStartedAt > 4200) state.hintDiff = null;
  }
  for (const mark of state.wrongMarks) {
    if (mark.side === side) drawWrongMark(ctx, mark.x, mark.y, now - mark.at);
  }
  state.sparkles[side] = stepSparkles(ctx, state.sparkles[side], dt);
  if (lens.visible && lens.side === side) drawKeyboardLens(ctx, lens.x, lens.y);
  if (state.paused) {
    ctx.fillStyle = "rgba(10,14,34,0.45)";
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused && !state.relaxed && !state.demoFrozen) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playClockTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshHud();
      timeUp();
    } else if (Math.floor(now / 200) !== Math.floor((now - dt * 1000) / 200)) {
      refreshHud();
    }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 700);
  drawPanel(ctxLeft, "left", now, dt);
  drawPanel(ctxRight, "right", now, dt);
  requestAnimationFrame(frame);
}

// --- wiring ------------------------------------------------------------------

attachPanelPointer(els["panel-left"], "left", markDifference);
attachPanelPointer(els["panel-right"], "right", markDifference);
attachKeyboard({
  moveLens: (dx, dy) => lens.move(dx, dy),
  switchLensSide: () => lens.switchSide(),
  markWithLens: () => {
    if (lens.visible) markDifference(lens.side, lens.x, lens.y);
  },
  useHint,
  togglePause,
  restartScene: () => startScene(state.sceneIndex, true),
  toggleMode,
});
els["hint-button"].addEventListener("click", useHint);
els["pause-button"].addEventListener("click", togglePause);
els["restart-button"].addEventListener("click", () => {
  playButtonClick();
  startScene(state.sceneIndex, true);
});
els["mode-button"].addEventListener("click", toggleMode);
els["sound-button"].addEventListener("click", () => {
  setSoundEnabled(!soundEnabled());
  playButtonClick();
  refreshHud();
});

// Screenshot / demo state: ?scene=2&found=4&hint=1&time=83&score=2400
// loads a deterministic mid-game moment with the clock frozen.
function applyDemoParams() {
  const params = new URLSearchParams(location.search);
  if (!params.has("scene") && !params.has("found")) return;
  state.demoFrozen = true;
  const sceneIndex = Math.min(SCENES.length - 1, Math.max(0, Number(params.get("scene") || 0)));
  startScene(sceneIndex, true);
  const foundCount = Math.min(currentScene().diffs.length,
    Math.max(0, Number(params.get("found") || 0)));
  currentScene().diffs.slice(0, foundCount).forEach((d) => state.found.add(d.id));
  state.score = Number(params.get("score") || foundCount * 200);
  state.combo = Number(params.get("combo") || 3);
  state.hintsLeft = Number(params.get("hints") || 2);
  if (params.has("time")) state.timeLeft = Number(params.get("time"));
  if (params.get("hint") === "1") {
    const next = currentScene().diffs[foundCount];
    if (next) {
      state.hintDiff = next;
      state.hintStartedAt = performance.now() - 1250;
    }
  }
  if (params.get("lens") === "1") {
    lens.visible = true;
    lens.side = "right";
    lens.x = 300;
    lens.y = 210;
  }
  for (let i = 0; i < sceneIndex; i++) state.completed.add(i);
  setMessage(params.get("message") ||
    `Found ${foundCount} of ${currentScene().diffs.length} — ${remainingCount()} differences remaining.`);
  refreshHud();
  if (params.get("win") === "1") {
    currentScene().diffs.forEach((d) => state.found.add(d.id));
    refreshHud();
    completeScene();
  }
}

buildProgressDots();
startScene(0);
applyDemoParams();
requestAnimationFrame(frame);
