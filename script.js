const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzrSwkndbew3iDW6QZWKd53MSjIN1NybvM1veUd_0wQ-VzGNNMCjWgFQKFlgWwV6XhBrQ/exec";
const arousalTexts = [
  "1/5 • Half Asleep in Blanket 🛌",
  "2/5 • Yawning Already 🥱",
  "3/5 • Post-Biryani Glow 🍛",
  "4/5 • Chai-Fueled Buzz ☕",
  "5/5 • Peak NYE Mania 🔥"
];
const state = {
  sessionHash: Math.random().toString(36).substring(2, 10).toUpperCase(),
  isRepeat: localStorage.getItem("ksp_played") === "true",
  arousal: 3, selectedGoals: [], wagerPct: 75, bribeAccepted: false,
  clockStage: "idle", startTimePerf: 0, estimatedSec: 0,
  archetype: "", desc: "", rx: "", istTime: ""
};
let distractionTimer = null;

// Dynamic yellow fill on range sliders
function syncSliderFill(el) {
  if (!el) return;
  const min = parseFloat(el.min) || 0;
  const max = parseFloat(el.max) || 100;
  const pct = ((parseFloat(el.value) - min) / (max - min)) * 100;
  el.style.setProperty("--fill-pct", pct + "%");
}

(function initUI() {
  syncSliderFill(document.getElementById("arousal-slider"));
  syncSliderFill(document.getElementById("wager-slider"));

  const field = document.getElementById("ember-field");
  if (!field) return;
  for (let i = 0; i < 24; i++) {
    const sp = document.createElement("div");
    sp.className = "spark-ember";
    sp.style.left = (55 + Math.random() * 14) + "%";
    sp.style.top = (42 + Math.random() * 14) + "%";
    sp.style.setProperty("--sx", (Math.random() * 140 - 30) + "px");
    sp.style.setProperty("--sy", (Math.random() * -130 - 20) + "px");
    sp.style.animationDelay = (Math.random() * 1.6) + "s";
    field.appendChild(sp);
  }
})();

function updateCoins(newAmount) {
  document.getElementById("hud-coins").innerText = newAmount;
  const pill = document.getElementById("coin-pill");
  pill.classList.add("bump");
  setTimeout(function() { pill.classList.remove("bump"); }, 250);
}

function goStep(id, labelText, themeClass) {
  ["step-0", "step-1", "step-1b", "step-2", "step-3"].forEach(function(s) {
    document.getElementById(s).classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
  document.getElementById("step-indicator").innerText = labelText;
  if (themeClass) document.body.className = themeClass;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateArousal(val) {
  state.arousal = parseInt(val, 10);
  document.getElementById("arousal-label").innerText = arousalTexts[state.arousal - 1];
  syncSliderFill(document.getElementById("arousal-slider"));
}

function toggleGoal(el, goalText) {
  const idx = state.selectedGoals.indexOf(goalText);
  if (idx > -1) { state.selectedGoals.splice(idx, 1); el.classList.remove("selected"); }
  else if (state.selectedGoals.length < 2) { state.selectedGoals.push(goalText); el.classList.add("selected"); }
  document.getElementById("btn-to-bribe").disabled = state.selectedGoals.length !== 2;
}

function updateWager(val) {
  state.wagerPct = parseInt(val, 10);
  document.getElementById("wager-val").innerText = val;
  document.getElementById("coin-val").innerText = val * 10;
  syncSliderFill(document.getElementById("wager-slider"));
  document.getElementById("reality-hint").innerText = state.wagerPct >= 80
    ? "Peak 'Kal Se Pakka' optimism — real 6-week survival rate is ~19%!"
    : state.wagerPct >= 45
      ? "Empirical 6-week habit survival rate is ~19% — bold bet!"
      : "Brutally honest — you know your Future Self well.";
}

function showBribe() {
  document.getElementById("risk-coins").innerText = state.wagerPct * 10;
  updateCoins(1000 - state.wagerPct * 10);
  goStep("step-1b", "02B / 04", "theme-sunset");
}

function handleBribe(accepted) {
  state.bribeAccepted = accepted;
  updateCoins(accepted ? 1350 : (1000 - state.wagerPct * 10));
  goStep("step-2", "03 / 04", "theme-rainy");
}
function spawnTemptationFlyby() {
  const arena = document.getElementById("clock-arena");
  const treats = ["🛵 Zomato?", "☕ Chai?", "💻 Tomorrow?", "📱 Reels?"];
  const el = document.createElement("div");
  el.className = "temptation-flyby";
  el.innerText = treats[Math.floor(Math.random() * treats.length)];
  el.style.top = (20 + Math.random() * 55) + "%";
  arena.appendChild(el);
  setTimeout(function() { el.remove(); }, 2400);
}

function handleClockBtn() {
  const btn = document.getElementById("clock-btn");
  const beacon = document.getElementById("beacon-core");
  const ring = document.getElementById("orbit-ring");
  const status = document.getElementById("clock-status");
  if (state.clockStage === "idle") {
    state.clockStage = "running";
    btn.innerText = "STOP AT 10S";
    btn.classList.replace("btn-teal", "btn-coral");
    status.innerText = "Counting silently in your head...";
    beacon.classList.add("pulse");
    state.startTimePerf = performance.now();
    setTimeout(function() { beacon.classList.remove("pulse"); ring.classList.add("hidden-ring"); }, 700);
    distractionTimer = setInterval(spawnTemptationFlyby, 2600);
  } else if (state.clockStage === "running") {
    clearInterval(distractionTimer);
    state.estimatedSec = parseFloat(((performance.now() - state.startTimePerf) / 1000).toFixed(2));
    state.clockStage = "done";
    finishExperiment();
  }
}

function finishExperiment() {
  const now = new Date();
  state.istTime = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const istParts = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  let minsToMidnight = istParts.getHours() * 60 + istParts.getMinutes();
  if (minsToMidnight > 720) minsToMidnight -= 1440;

  if (state.bribeAccepted && Math.abs(state.estimatedSec - 10) <= 1.8) {
    state.archetype = "The Aloo-Posto Realist";
    state.desc = "Takes the instant bribe + accurate internal clock. Zero illusions; emotionally immune to fake New Year hype.";
    state.rx = "RX: Enjoy Sunday Aloo-Posto guilt-free—you already beat the hype.";
  } else if (state.estimatedSec > 11.2) {
    state.archetype = "The 12:05 AM Zombie";
    state.desc = "Post-midnight slow clock + dopamine crash. Dopamine depleted; go drink warm water and sleep.";
    state.rx = "RX: Drink 2 glasses of warm water and mute your 5:30 AM alarm.";
  } else if (state.wagerPct >= 65 && !state.bribeAccepted) {
    state.archetype = 'The "Kal Se Pakka" Maximalist';
    state.desc = "High wager + reckless optimism. 94% chance your 2027 planner becomes a chai coaster by Jan 18.";
    state.rx = "RX: Start with 10 mins of coding or 1L water tomorrow—not all at once.";
  } else {
    state.archetype = "The Midnight Fence-Sitter";
    state.desc = "Hedging bets between biryani and self-improvement. Will survive until Jan 9 before ordering midnight momos.";
    state.rx = "RX: Delete Zomato notifications after 11:30 PM for 7 days.";
  }

  const drift = (state.estimatedSec - 10.0).toFixed(2);
  document.getElementById("diag-archetype").innerText = state.archetype;
  document.getElementById("diag-desc").innerText = state.desc;
  document.getElementById("res-goals").innerHTML = "• " + state.selectedGoals.join("<br/>• ");
  document.getElementById("res-conf").innerText = state.wagerPct + "%";
  document.getElementById("res-bribe").innerText = state.bribeAccepted ? "YES (+350)" : "NO";
  document.getElementById("res-clock").innerText = state.estimatedSec + "s";
  document.getElementById("res-drift").innerText = (drift >= 0 ? "+" : "") + drift + "s";
  document.getElementById("res-rx").innerText = state.rx;
  document.getElementById("res-hash").innerText = state.sessionHash;
  document.getElementById("res-time").innerText = state.istTime + " IST";

  localStorage.setItem("ksp_played", "true");
  goStep("step-3", "04 / 04", "theme-receipt");
  sendDataToSheet(now.toISOString(), minsToMidnight);
}

function downloadReceiptImage() {
  const c = document.createElement("canvas"); c.width = 720; c.height = 960;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#3A5A40"; ctx.fillRect(0, 0, 720, 960);
  ctx.fillStyle = "#FFFDF9"; ctx.fillRect(60, 65, 600, 830);
  ctx.strokeStyle = "#181738"; ctx.lineWidth = 4; ctx.strokeRect(60, 65, 600, 830);
  ctx.fillStyle = "#181738"; ctx.textAlign = "center"; ctx.font = "bold 24px Courier New";
  ctx.fillText("KAL SE PAKKA • 2027 RECEIPT", 360, 130);
  ctx.font = "18px Courier New"; ctx.fillStyle = "#555";
  ctx.fillText("NYE BEHAVIORAL AUDIT • #" + state.sessionHash, 360, 165);
  ctx.fillStyle = "#F2545B"; ctx.font = "bold 32px Georgia";
  ctx.fillText(state.archetype, 360, 235);
  ctx.fillStyle = "#181738"; ctx.font = "bold 20px Courier New";
  ctx.fillText("----------------------------------------", 360, 290);
  ctx.textAlign = "left"; ctx.fillText("SWORN RESOLUTIONS:", 100, 340);
  ctx.font = "19px Courier New";
  state.selectedGoals.forEach(function(g, i) { ctx.fillText("• " + g, 100, 380 + i * 36); });
  ctx.fillText("----------------------------------------", 100, 475);
  const rows = [
    ["SURVIVAL CONFIDENCE:", state.wagerPct + "%"],
    ["INSTANT BRIBE TAKEN:", state.bribeAccepted ? "YES (+350)" : "NO"],
    ["10-SEC INTERNAL CLOCK:", state.estimatedSec + "s"],
    ["RECORDED AT (IST):", state.istTime]
  ];
  rows.forEach(function(r, i) {
    ctx.font = "20px Courier New"; ctx.fillText(r[0], 100, 530 + i * 50);
    ctx.font = "bold 22px Courier New"; ctx.fillText(r[1], 450, 530 + i * 50);
  });
  ctx.textAlign = "center"; ctx.font = "26px Courier New";
  ctx.fillText("|||| || ||| | |||| ||| || |||| | |||", 360, 795);
  ctx.font = "15px Courier New"; ctx.fillStyle = "#666";
  ctx.fillText("VALID UNTIL FIRST SNOOZED ALARM", 360, 840);
  const link = document.createElement("a");
  link.download = "KalSePakka_Receipt_" + state.sessionHash + ".png";
  link.href = c.toDataURL("image/png"); link.click();
}

function sendDataToSheet(isoTime, minsToMidnight) {
  const statusEl = document.getElementById("save-status");
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE")) {
    statusEl.innerText = "Demo mode (connect Google Sheet URL to log live data)."; return;
  }
  const payload = {
    session_hash: state.sessionHash, is_repeat: state.isRepeat,
    timestamp_iso: isoTime, mins_to_midnight: minsToMidnight,
    arousal_score: state.arousal, goals: state.selectedGoals.join(" | "),
    wager_pct: state.wagerPct, bribe_accepted: state.bribeAccepted ? 1 : 0,
    estimated_sec: state.estimatedSec,
    clock_error: parseFloat((state.estimatedSec - 10.0).toFixed(2)),
    archetype: state.archetype
  };
  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST", mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).then(function() { statusEl.innerText = "✓ Anonymous response recorded!"; })
    .catch(function() { statusEl.innerText = "Saved locally."; });
}

function copyShareText() {
  const text = 'I got "' + state.archetype + '" (my 10s internal clock ran at ' + state.estimatedSec + 's!) on the 90-sec NYE Experiment 🍛🔥 Dare you to test your "Kal Se Pakka" brain before & after midnight: ' + window.location.href;
  navigator.clipboard.writeText(text).then(function() { alert("Challenge copied! Paste it onto WhatsApp or Insta Story to dare your friends."); });
}
