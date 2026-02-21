const TOTAL_HOURS = 2000;
const CLIENT_STATE_KEY = "farah-hour-tracker-client-v1";

const boxGrid = document.getElementById("boxGrid");
const completedCountEl = document.getElementById("completedCount");
const remainingCountEl = document.getElementById("remainingCount");
const progressPctEl = document.getElementById("progressPct");
const dateModal = document.getElementById("dateModal");
const dateForm = document.getElementById("dateForm");
const hourDateInput = document.getElementById("hourDate");
const cancelBtn = document.getElementById("cancelBtn");
const celebrationLayer = document.getElementById("celebrationLayer");
const motivationBanner = document.getElementById("motivationBanner");
const milestoneBanner = document.getElementById("milestoneBanner");
const celebrationPhotoWrap = document.getElementById("celebrationPhotoWrap");
const celebrationPhoto = document.getElementById("celebrationPhoto");
const fxCanvas = document.getElementById("fxCanvas");

let selectedHour = null;
let state = { done: {}, nextSeq: 1, milestoneNotified: {} };
let lastEffect = null;
let isSubmitting = false;

const motivationalMessages = [
  "You got this!",
  "Way to go!",
  "Another step closer!",
  "Farah, you're crushing it!",
  "Momentum is building!",
  "Proud of your progress!",
  "Big therapist energy!",
  "Keep stacking those wins!",
  "You are showing up for your future self!",
  "One session at a time, one dream at a time.",
  "You just made serious progress.",
  "Every checkmark is a power move.",
  "Discipline looks good on you.",
  "You are doing the work that matters.",
  "Today counted, and so do you.",
  "Session complete. Confidence upgraded.",
  "You are becoming who you said you'd be.",
  "This is what consistency looks like.",
  "Future clients will thank you for this.",
  "Your commitment is inspiring.",
  "You are building real momentum.",
  "Big goals, steady steps, strong results.",
  "That session was a win.",
  "You are in your growth era.",
  "Progress is your superpower.",
  "Keep going. You are on fire.",
  "You turned effort into progress.",
  "This is how legends are built.",
  "Your future practice is getting closer.",
  "You made today count.",
  "Another session in the books!",
  "Proof that you can do hard things.",
  "Keep leaning into your purpose.",
  "Your grit is paying off.",
  "You are not behind. You are building.",
  "The finish line just got closer.",
  "Session logged. Goal unlocked.",
  "You are doing amazing, keep moving.",
  "Trust your process. It is working.",
  "This progress is real and earned.",
  "You are creating your own success story.",
  "Tiny steps. Huge outcomes.",
  "You keep showing up. That is everything.",
  "The future therapist in you is thriving.",
  "You are stronger than your excuses.",
  "Work done. Pride earned.",
  "You are stacking proof of your dedication.",
  "This is your momentum moment.",
  "Let's go! Another one complete.",
  "Every session sharpens your craft.",
  "Your consistency is elite.",
  "This is the glow-up phase.",
  "You are closer than you think.",
  "Progress unlocked, again.",
  "Your hard work is compounding.",
  "Keep the streak alive!",
  "You are making excellence a habit.",
  "Strong effort, strong future.",
  "You are crushing your milestones.",
  "Focused. Consistent. Unstoppable.",
  "That is how champions train.",
  "You are writing your success one session at a time."
];

const emojiThemeBursts = [
  { emojis: ["🐱", "😺", "😻", "🐾", "🌈"], count: 26 },
  { emojis: ["🎂", "🧁", "🍰", "🍓", "🎉"], count: 24 },
  { emojis: ["🍦", "🍨", "🍧", "✨", "🍒"], count: 25 },
  { emojis: ["🐶", "🦴", "🐾", "💛", "🎾"], count: 26 },
  { emojis: ["💖", "👗", "👠", "🩷", "✨"], count: 28 },
  { emojis: ["🦋", "🌸", "🌺", "💫", "✨"], count: 25 },
  { emojis: ["🌞", "🌻", "🌼", "🌈", "☀️"], count: 24 },
  { emojis: ["🌙", "⭐", "💫", "✨", "🌌"], count: 24 },
  { emojis: ["🎈", "🎉", "🎊", "🥳", "✨"], count: 26 },
  { emojis: ["🍕", "🍟", "🍔", "🥤", "😋"], count: 24 },
  { emojis: ["🍩", "🍪", "🍫", "🍬", "🍭"], count: 25 },
  { emojis: ["🍓", "🍒", "🍇", "🍉", "🍍"], count: 24 },
  { emojis: ["🧠", "📚", "📝", "✅", "💡"], count: 23 },
  { emojis: ["🫶", "💞", "💓", "💘", "💕"], count: 26 },
  { emojis: ["🌊", "🐚", "🐬", "🪸", "✨"], count: 24 },
  { emojis: ["🗽", "🚕", "🍎", "🧢", "✨"], count: 23 },
  { emojis: ["🎨", "🖌️", "🧵", "🪄", "✨"], count: 24 },
  { emojis: ["🎶", "🎵", "🎤", "🪩", "✨"], count: 25 },
  { emojis: ["🎬", "🍿", "🎥", "⭐", "✨"], count: 24 },
  { emojis: ["⚡", "🔥", "💥", "🚀", "✨"], count: 25 },
  { emojis: ["🧘", "🌿", "🍃", "🕊️", "✨"], count: 23 },
  { emojis: ["🛼", "🎀", "💅", "🩷", "✨"], count: 25 },
  { emojis: ["🦄", "🌈", "💖", "✨", "🍭"], count: 27 },
  { emojis: ["🎁", "🎀", "🎉", "💝", "✨"], count: 24 },
  { emojis: ["🌮", "🌯", "🥑", "🌶️", "😋"], count: 24 },
  { emojis: ["☕", "🍵", "📖", "🧸", "✨"], count: 23 },
  { emojis: ["🏆", "🥇", "👏", "🎉", "🔥"], count: 24 },
  { emojis: ["👑", "💎", "✨", "🌟", "💖"], count: 24 },
  { emojis: ["🚴", "🏃", "💪", "🥤", "🔥"], count: 23 },
  { emojis: ["🌱", "🌷", "🪴", "🌻", "✨"], count: 24 },
  { emojis: ["🧸", "🪁", "🎠", "🎡", "✨"], count: 25 },
  { emojis: ["🧋", "🍜", "🍙", "🥢", "😋"], count: 24 },
  { emojis: ["🪩", "💃", "🕺", "🎉", "✨"], count: 26 },
  { emojis: ["🛍️", "👛", "🕶️", "💖", "✨"], count: 24 },
  { emojis: ["🧩", "🎲", "🎮", "🕹️", "✨"], count: 24 },
  { emojis: ["✈️", "🧳", "📸", "🌍", "✨"], count: 24 },
  { emojis: ["🏖️", "🌴", "🍹", "🌞", "✨"], count: 25 },
  { emojis: ["❄️", "☃️", "🧣", "💙", "✨"], count: 23 },
  { emojis: ["🐼", "🦥", "🦊", "🐨", "💚"], count: 24 },
  { emojis: ["🐠", "🐳", "🪼", "🐙", "💧"], count: 24 },
  { emojis: ["🐝", "🌼", "🍯", "🌸", "✨"], count: 23 },
  { emojis: ["🦚", "🪶", "🎨", "🌈", "✨"], count: 24 },
  { emojis: ["🍀", "🌟", "🎉", "💚", "✨"], count: 24 },
  { emojis: ["🎓", "📘", "📝", "✅", "🎉"], count: 23 },
  { emojis: ["🩺", "🧠", "🤝", "💜", "✨"], count: 23 },
  { emojis: ["🤍", "🫶", "💫", "🌟", "✨"], count: 24 },
  { emojis: ["🧠", "💡", "📈", "🚀", "🔥"], count: 24 },
  { emojis: ["🫧", "🌸", "🩷", "✨", "💖"], count: 25 },
  { emojis: ["🎯", "📌", "✅", "🏁", "🎉"], count: 23 },
  { emojis: ["🌟", "💥", "🎉", "🙌", "🥳"], count: 25 }
];

const celebrationEffects = [
  fireworksEffect,
  droneShowEffect,
  ...emojiThemeBursts.map((theme) => () => spawnEmojiBurst(theme.emojis, theme.count))
];

function loadClientState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CLIENT_STATE_KEY) || "{}");
    const milestoneNotified =
      parsed && typeof parsed === "object" && parsed.milestoneNotified && typeof parsed.milestoneNotified === "object"
        ? parsed.milestoneNotified
        : {};
    return { milestoneNotified };
  } catch {
    return { milestoneNotified: {} };
  }
}

function saveClientState() {
  const payload = { milestoneNotified: state.milestoneNotified || {} };
  localStorage.setItem(CLIENT_STATE_KEY, JSON.stringify(payload));
}

async function hydrateSessionsFromApi() {
  const response = await fetch("/api/sessions", { cache: "no-store" });
  if (!response.ok) {
    const payload = await readErrorPayload(response);
    throw new Error(`Failed to load sessions: ${response.status}${payload}`);
  }
  const payload = await response.json();
  const sessions = Array.isArray(payload?.sessions) ? payload.sessions : [];
  const done = {};
  let maxSeq = 0;
  sessions.forEach((session) => {
    const hour = Number(session.hourNumber);
    const date = session.completedDate;
    const addedSeq = Number(session.addedSeq);
    if (!Number.isFinite(hour) || !date || !Number.isFinite(addedSeq)) return;
    done[hour] = { date, addedSeq };
    if (addedSeq > maxSeq) maxSeq = addedSeq;
  });
  state.done = done;
  state.nextSeq = maxSeq + 1;
}

async function saveSessionToApi(hourNumber, completedDate) {
  const response = await fetch("/api/sessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ hourNumber, completedDate })
  });
  if (!response.ok) {
    const payload = await readErrorPayload(response);
    throw new Error(`Failed to save session: ${response.status}${payload}`);
  }
  const payload = await response.json();
  return payload?.session || null;
}

async function deleteSessionFromApi(hourNumber) {
  const response = await fetch(`/api/sessions?hourNumber=${encodeURIComponent(hourNumber)}`, {
    method: "DELETE"
  });
  if (!response.ok) {
    const payload = await readErrorPayload(response);
    throw new Error(`Failed to delete session: ${response.status}${payload}`);
  }
}

async function readErrorPayload(response) {
  try {
    const body = await response.json();
    const parts = [body?.error, body?.detail].filter(Boolean);
    return parts.length ? ` - ${parts.join(" | ")}` : "";
  } catch {
    return "";
  }
}

function buildGrid() {
  const frag = document.createDocumentFragment();
  for (let i = 1; i <= TOTAL_HOURS; i += 1) {
    const box = document.createElement("button");
    box.type = "button";
    box.className = "hour-box";
    box.dataset.hour = String(i);
    setBoxMeta(box, i, state.done[i]?.date, getCompletionOrder(i));
    if (state.done[i]) {
      box.classList.add("done");
    }
    box.addEventListener("click", () => onBoxClick(i));
    frag.appendChild(box);
  }
  boxGrid.appendChild(frag);
}

async function onBoxClick(hour) {
  if (state.done[hour]) {
    try {
      await deleteSessionFromApi(hour);
    } catch (error) {
      console.error(error);
      window.alert("Could not uncheck this session. Please try again.");
      return;
    }
    delete state.done[hour];
    markBoxUndone(hour);
    refreshDoneTooltips();
    updateStats();
    return;
  }
  selectedHour = hour;
  const today = new Date().toISOString().split("T")[0];
  hourDateInput.value = today;
  dateModal.classList.remove("hidden");
  hourDateInput.focus();
}

function closeModal() {
  selectedHour = null;
  dateModal.classList.add("hidden");
}

dateForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;
  if (!selectedHour) return;
  const date = hourDateInput.value;
  if (!date) return;

  isSubmitting = true;
  try {
    const session = await saveSessionToApi(selectedHour, date);
    const addedSeq = Number(session?.addedSeq);
    state.done[selectedHour] = {
      date: session?.completedDate || date,
      addedSeq: Number.isFinite(addedSeq) ? addedSeq : state.nextSeq
    };
    state.nextSeq = Math.max(state.nextSeq + 1, state.done[selectedHour].addedSeq + 1);
    markBoxDone(selectedHour);
    refreshDoneTooltips();
    const completedCount = updateStats();

    const effect = pickEffect();
    const effectDuration = effect() || 0;
    const quoteDuration = showMotivationAfter(effectDuration);
    const photoDuration = showCelebrationPhotoAfter(effectDuration + quoteDuration + 20);
    maybeHandleMilestone(completedCount, effectDuration + quoteDuration + photoDuration + 40);

    closeModal();
  } catch (error) {
    console.error(error);
    window.alert("Could not save this session. Please try again.");
  } finally {
    isSubmitting = false;
  }
});

cancelBtn.addEventListener("click", closeModal);

dateModal.addEventListener("click", (event) => {
  if (event.target === dateModal) {
    closeModal();
  }
});

function markBoxDone(hour) {
  const el = boxGrid.querySelector(`[data-hour=\"${hour}\"]`);
  if (el) {
    el.classList.add("done");
    setBoxMeta(el, hour, state.done[hour]?.date, getCompletionOrder(hour));
  }
}

function markBoxUndone(hour) {
  const el = boxGrid.querySelector(`[data-hour=\"${hour}\"]`);
  if (el) {
    el.classList.remove("done");
    setBoxMeta(el, hour, null, null);
  }
}

function setBoxMeta(el, hour, date, order) {
  if (date && Number.isFinite(order)) {
    const text = `Count ${order} - ${date}`;
    el.dataset.tooltip = text;
    el.setAttribute("aria-label", text);
    return;
  }
  delete el.dataset.tooltip;
  el.removeAttribute("title");
  el.setAttribute("aria-label", `Box ${hour}`);
}

function getCompletionOrder(hour) {
  if (!state.done[hour]) return null;
  const orderedHours = Object.entries(state.done)
    .filter(([, entry]) => entry && Number.isFinite(entry.addedSeq))
    .sort((a, b) => a[1].addedSeq - b[1].addedSeq)
    .map(([h]) => Number(h));
  const idx = orderedHours.indexOf(Number(hour));
  return idx >= 0 ? idx + 1 : null;
}

function refreshDoneTooltips() {
  Object.keys(state.done).forEach((hourKey) => {
    const hour = Number(hourKey);
    const el = boxGrid.querySelector(`[data-hour=\"${hour}\"]`);
    if (!el) return;
    const entry = state.done[hour];
    setBoxMeta(el, hour, entry?.date, getCompletionOrder(hour));
  });
}

function updateStats() {
  const completed = Object.keys(state.done).length;
  const remaining = TOTAL_HOURS - completed;
  const pct = Math.round((completed / TOTAL_HOURS) * 100);
  completedCountEl.textContent = String(completed);
  remainingCountEl.textContent = String(remaining);
  progressPctEl.textContent = `${pct}%`;
  return completed;
}

function pickEffect() {
  let choices = celebrationEffects;
  if (lastEffect) {
    choices = celebrationEffects.filter((fn) => fn !== lastEffect);
  }
  const selected = choices[Math.floor(Math.random() * choices.length)];
  lastEffect = selected;
  return selected;
}

function showMotivationAfter(delay = 0) {
  const quoteVisibleMs = 700;
  clearTimeout(showMotivationAfter.showTimer);
  showMotivationAfter.showTimer = setTimeout(() => {
    const message = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    motivationBanner.textContent = message;
    motivationBanner.classList.remove("hidden");
    clearTimeout(showMotivationAfter.hideTimer);
    showMotivationAfter.hideTimer = setTimeout(() => {
      motivationBanner.classList.add("hidden");
    }, quoteVisibleMs);
  }, Math.max(0, delay));
  return quoteVisibleMs;
}

function showCelebrationPhotoAfter(delay = 0) {
  const photoVisibleMs = 1400;
  if (!celebrationPhotoWrap || !celebrationPhoto) return photoVisibleMs;
  clearTimeout(showCelebrationPhotoAfter.showTimer);
  clearTimeout(showCelebrationPhotoAfter.hideTimer);
  celebrationPhotoWrap.classList.add("hidden");
  celebrationPhotoWrap.classList.remove("show");

  showCelebrationPhotoAfter.showTimer = setTimeout(() => {
    celebrationPhotoWrap.classList.remove("hidden");
    celebrationPhotoWrap.classList.add("show");
    showCelebrationPhotoAfter.hideTimer = setTimeout(() => {
      celebrationPhotoWrap.classList.add("hidden");
      celebrationPhotoWrap.classList.remove("show");
    }, photoVisibleMs);
  }, Math.max(0, delay));
  return photoVisibleMs;
}

function maybeHandleMilestone(completedCount, delayAfterSequence = 0) {
  if (!Number.isFinite(completedCount) || completedCount < 100 || completedCount % 100 !== 0) return;
  const key = String(completedCount);
  if (state.milestoneNotified[key]) return;
  state.milestoneNotified[key] = true;
  saveClientState();
  showMilestoneMessageAfter(delayAfterSequence, completedCount);
}

function showMilestoneMessageAfter(delay = 0, count = 0) {
  if (!milestoneBanner) return;
  clearTimeout(showMilestoneMessageAfter.showTimer);
  clearTimeout(showMilestoneMessageAfter.hideTimer);
  showMilestoneMessageAfter.showTimer = setTimeout(() => {
    milestoneBanner.textContent = `Congratulations on completing ${count} session!`;
    milestoneBanner.classList.remove("hidden");
    showMilestoneMessageAfter.hideTimer = setTimeout(() => {
      milestoneBanner.classList.add("hidden");
    }, 1400);
  }, Math.max(0, delay));
}

function spawnEmojiBurst(emojis, count = 22) {
  clearLayerSoon(1200);
  for (let i = 0; i < count; i += 1) {
    const e = document.createElement("span");
    e.className = "emoji-float";
    e.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    e.style.left = `${40 + Math.random() * 20}%`;
    e.style.top = `${40 + Math.random() * 20}%`;
    e.style.setProperty("--tx", `${(Math.random() - 0.5) * 130}vw`);
    e.style.setProperty("--ty", `${(Math.random() - 0.5) * 130}vh`);
    e.style.setProperty("--rot", `${Math.floor(Math.random() * 360)}deg`);
    celebrationLayer.appendChild(e);
  }
  return 1000;
}

function clearLayerSoon(delay = 1700) {
  clearTimeout(clearLayerSoon.timer);
  clearLayerSoon.timer = setTimeout(() => {
    celebrationLayer.replaceChildren();
  }, delay);
}

function resizeCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);

function fireworksEffect() {
  resizeCanvas();
  const ctx = fxCanvas.getContext("2d");
  const particles = [];
  const colors = ["#ff5f8a", "#ffd166", "#06d6a0", "#118ab2", "#ef476f"];

  for (let b = 0; b < 6; b += 1) {
    const cx = Math.random() * fxCanvas.width;
    const cy = Math.random() * fxCanvas.height * 0.6;
    for (let i = 0; i < 95; i += 1) {
      const angle = (Math.PI * 2 * i) / 95 + Math.random() * 0.2;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 30 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.life -= 1;
      if (p.life <= 0) return;
      ctx.globalAlpha = Math.max(0, p.life / 42);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
      ctx.fill();
    });
    if (frame < 55) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    }
  }
  requestAnimationFrame(tick);
  return 800;
}

function droneShowEffect() {
  clearLayerSoon(1200);
  const drones = ["🛸", "✨", "💡", "⭐"];
  const phrase = "GREAT JOB";

  const cols = phrase.length;
  const baseX = window.innerWidth * 0.12;
  const baseY = window.innerHeight * 0.35;
  const cellW = (window.innerWidth * 0.75) / cols;

  for (let i = 0; i < phrase.length; i += 1) {
    const ch = phrase[i];
    const s = document.createElement("span");
    s.className = "drone";
    s.textContent = ch === " " ? drones[Math.floor(Math.random() * drones.length)] : ch;
    s.style.left = "50%";
    s.style.top = "50%";
    s.style.setProperty("--dx", `${baseX + i * cellW - window.innerWidth / 2}px`);
    s.style.setProperty("--dy", `${baseY - window.innerHeight / 2 + (Math.random() * 20 - 10)}px`);
    celebrationLayer.appendChild(s);
  }
  return 1000;
}

async function initTracker() {
  const client = loadClientState();
  state.milestoneNotified = client.milestoneNotified || {};

  try {
    await hydrateSessionsFromApi();
  } catch (error) {
    console.error(error);
    window.alert("Storage is not connected yet. Configure Vercel Postgres, then refresh.");
  }

  buildGrid();
  resizeCanvas();
  updateStats();
}

initTracker();
