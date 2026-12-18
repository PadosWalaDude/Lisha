const TOTAL_ARCHIVES = 15;
const PROGRESS_KEY = "lishaArchiveHighestUnlockedV3";
const MISSION_KEY = "lishaMissionAcceptedV3";
const FINAL_GATE_KEY = "lishaFinalGateReachedV3";
const REVEAL_KEY = "lishaFinalRevealUnlockedV3";

const levels = [
  {
    number: 1,
    type: "mission",
    password: "",
    title: "HELLO, LISHA_",
    label: "SYSTEM INITIALIZED",

    introduction: `
      <p class="intro-copy">Welcome</p>

      <p class="intro-copy">
        Fifteen archive records are awaiting recovery.
      </p>

      <p class="intro-copy">
        Each object contains a piece of the archive.
        Recover them in sequence.
      </p>

      <div class="rules">
        <p class="system-label">PROTOCOL RULES</p>
        <p>[01] Each physical object corresponds to a record.</p>
        <p>[02] Examine each object before requesting assistance.</p>
        <p>[03] Hints are available. Direct hints require another request.</p>
        <p>[04] Some details may only make sense in retrospect.</p>
        <p>[05] Proceed at your own pace.</p>
      </div>

      <p class="intro-copy mission-question">
        Kya aap tayyar ho? 🥶🥶
      </p>
    `,

    description: "AWAITING OPERATOR CONFIRMATION.",

    normalHint: "",
    explicitHint: ""
  },
  {
    number: 2, password: "ASTER", title: "RECORD 002", label: "OBJECT RECOVERY",
    description: "INITIALIZE RECOVERY SEQUENCE. ENTER THE KEY FOUND IN OBJECT 02.",
    introduction: "", normalHint: "It blooms. Think of whats on the front page and not whats in it",
    explicitHint: "You gotta name the flower, its a really hard one, rhymes with ester kinda 😭"
  },
  {
    number: 3, password: "COLOUR", title: "RECORD 003", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.",
    introduction: "", normalHint: "Shine some light 🤩🤩",
    explicitHint: "Uhh light ko saamne se daal and like cats ke peeche dekh"
  },
  {
    number: 4, password: "PURPLE", title: "RECORD 004", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "Think of what answer you js put in", explicitHint: "You see the necklaces dawg? yeah js mix red and blue you have your answer"
  },
  {
    number: 5, password: "pass5", title: "RECORD 005", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "REPLACE THIS WITH THE INDIRECT HINT.", explicitHint: "REPLACE THIS WITH THE DIRECT HINT."
  },
  {
    number: 6, password: "pass6", title: "RECORD 006", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "REPLACE THIS WITH THE INDIRECT HINT.", explicitHint: "REPLACE THIS WITH THE DIRECT HINT."
  },
  {
    number: 7, password: "pass7", title: "RECORD 007", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "REPLACE THIS WITH THE INDIRECT HINT.", explicitHint: "REPLACE THIS WITH THE DIRECT HINT."
  },
  {
    number: 8, password: "GENIUS", title: "RECORD 008", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "Spam call h, phone number isnt exactly a phone number", explicitHint: "Uhh the phone number is like seperated for a reason, its periodic table numbers"
  },
  {
    number: 9, password: "DIH", title: "RECORD 009", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "a very well known code. a minute detail too.", explicitHint: "the morse code in the butterfly's wings gng 😭" 
  },
  {
    number: 10, password: "LOVE ME NOT", title: "RECORD 010", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "Love me or Love me not? [for the puzzle gng no secret intention 😭🙏]",
    normalHint: "I wonder what youre supposed to do with a flower and a phrase", explicitHint: "You can kinda cheese it btw.. you dont have to pluck the petals"
  },
  {
    number: 11, password: "DISC", title: "RECORD 011", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "Theres prolly a lot going on in the gift.. look at what stands out. its in red btw", explicitHint: "Ever heard of the wingdings font?"
  },
  {
    number: 12, password: "SPEAR", title: "RECORD 012", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "Ig kaafi obv h what the answer cud be", explicitHint: "If you dont know what this means then lwk give up gng 😭😭 the recipe at the bottom gives a minecraft item..."
  },
  {
    number: 13, password: "CUDDLE", title: "RECORD 013", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "All gifts somewhere have a neon dash on it to make a word", explicitHint: "shudve used your brain when you saw all those same neon shit everywher :P isme mai kya help karu?"
  },
  {
    number: 14, password: "GOAT", title: "RECORD 014", label: "OBJECT RECOVERY",
    description: "A new object has been detected. Recover its hidden message to proceed.", introduction: "",
    normalHint: "Something from the beginning may become useful later.", explicitHint: "Push button wali billi yaad h? usko dekh achche se"
  },
  {
    number: 15, password: "WAFFLESS", title: "RECORD 015", label: "FINAL OBJECT RECOVERY",
    description: "ONE LAST OBJECT REMAINS. RECOVER ITS HIDDEN MESSAGE TO COMPLETE THE SEQUENCE.", introduction: "2:11, 4:3, 4:19, 5:19, 1:3, 9:3, 14:3, 16:6",
    normalHint: "Ou shi this one might kinda trouble you.. remember the butterfly i gave you back then in october lmao",
    explicitHint: "isnt it kinda obv gng 😭, the first number is the line number and the second is the letter in that line. make a word now. dont brute force it :P"
  }
];

let currentLevel = 0;
let highestUnlocked = Math.min(TOTAL_ARCHIVES, Math.max(1,
  Number.parseInt(localStorage.getItem(PROGRESS_KEY) || "1", 10) || 1));
let missionAccepted = localStorage.getItem(MISSION_KEY) === "true";
let finalGateReached = localStorage.getItem(FINAL_GATE_KEY) === "true";
let finalRevealUnlocked = localStorage.getItem(REVEAL_KEY) === "true";
let isBrowsingHistory = false;

const archiveList = document.getElementById("archive-list");
const archiveCount = document.getElementById("archive-count");
const archiveProgress = document.getElementById("archive-progress");
const returnLatestButton = document.getElementById("return-latest");
const matrixCanvas = document.getElementById("matrix-rain");
const elements = {
  title: document.getElementById("page-title"), label: document.getElementById("system-label"),
  introduction: document.getElementById("introduction"), recordStatus: document.getElementById("record-status"),
  recordNumber: document.getElementById("record-number"), recordState: document.getElementById("record-state"),
  description: document.getElementById("page-description"), footerRecord: document.getElementById("footer-record"),
  form: document.getElementById("access-form"), input: document.getElementById("access-key"), feedback: document.getElementById("feedback"),
  hintButton: document.getElementById("hint-button"), dialog: document.getElementById("hint-dialog"),
  hintIntroduction: document.getElementById("hint-introduction"), normalHint: document.getElementById("normal-hint"),
  normalHintText: document.getElementById("normal-hint-text"), explicitHint: document.getElementById("explicit-hint"),
  explicitHintText: document.getElementById("explicit-hint-text"), revealHint: document.getElementById("reveal-hint"),
  revealExplicit: document.getElementById("reveal-explicit"), closeHints: document.getElementById("close-hints")
};

// Audio is generated as small local WAV assets. Playback begins only after the first user interaction.
const AUDIO_SETTINGS_KEY = "lishaArchiveAudioSettingsV1";
const DEFAULT_AUDIO_SETTINGS = {
  master: true,
  ambience: true,
  effects: true,
  ambienceVolume: 22,
  effectsVolume: 45,
  animationSpeed: "normal"
};
let audioSettings = loadAudioSettings();
let audioStarted = false;
let finalGateVisible = false;
let clockTimer = null;
let heartbeatTimer = null;
const audioPaths = {
  ambience: "assets/audio/ambient-hum.wav",
  blip: "assets/audio/ui-blip.wav",
  granted: "assets/audio/access-granted.wav",
  denied: "assets/audio/access-denied.wav",
  unlock: "assets/audio/archive-unlock.wav",
  glitch: "assets/audio/system-glitch.wav",
  tick: "assets/audio/clock-tick.wav",
  heartbeat: "assets/audio/heartbeat.wav",
  final: "assets/audio/final-chime.wav"
};
const ambienceAudio = new Audio(audioPaths.ambience);
ambienceAudio.loop = true;
ambienceAudio.preload = "auto";
ambienceAudio.volume = 0.22;
const settingsElements = {
  dialog: document.getElementById("settings-dialog"),
  open: document.getElementById("settings-open"),
  close: document.getElementById("settings-close"),
  master: document.getElementById("setting-master"),
  ambience: document.getElementById("setting-ambience"),
  effects: document.getElementById("setting-effects"),
  ambienceVolume: document.getElementById("setting-ambience-volume"),
  effectsVolume: document.getElementById("setting-effects-volume"),
  ambienceValue: document.getElementById("ambience-volume-value"),
  effectsValue: document.getElementById("effects-volume-value"),
  animationSpeed: document.getElementById("setting-animation-speed"),
  status: document.getElementById("settings-status"),
  test: document.getElementById("settings-test-sound"),
  reset: document.getElementById("settings-reset")
};

function loadAudioSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(AUDIO_SETTINGS_KEY) || "{}");
    return { ...DEFAULT_AUDIO_SETTINGS, ...saved };
  } catch {
    return { ...DEFAULT_AUDIO_SETTINGS };
  }
}

function saveAudioSettings() {
  localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(audioSettings));
  settingsElements.status.textContent = "SETTINGS SAVED LOCALLY.";
}

function applyAudioSettingsToControls() {
  settingsElements.master.checked = audioSettings.master;
  settingsElements.ambience.checked = audioSettings.ambience;
  settingsElements.effects.checked = audioSettings.effects;
  settingsElements.ambienceVolume.value = audioSettings.ambienceVolume;
  settingsElements.effectsVolume.value = audioSettings.effectsVolume;
  settingsElements.ambienceValue.value = `${audioSettings.ambienceVolume}%`;
  settingsElements.effectsValue.value = `${audioSettings.effectsVolume}%`;
  settingsElements.animationSpeed.value = audioSettings.animationSpeed;
  document.body.dataset.animationSpeed = audioSettings.animationSpeed;
}

function applyAudioSettings() {
  ambienceAudio.volume = (audioSettings.ambienceVolume / 100) * 0.22;
  if (!audioSettings.master || !audioSettings.ambience || !audioStarted || finalGateVisible || finalRevealUnlocked) {
    ambienceAudio.pause();
  } else if (ambienceAudio.paused) {
    ambienceAudio.play().catch(() => {});
  }
  if (audioStarted) syncAudioForLevel(currentLevel + 1);
}

function startAudioExperience() {
  if (audioStarted) return;
  audioStarted = true;
  applyAudioSettings();
  syncAudioForLevel(currentLevel + 1);
}

function playEffect(name) {
  if (!audioStarted || !audioSettings.master || !audioSettings.effects) return;
  const source = audioPaths[name];
  if (!source) return;
  const sound = new Audio(source);
  sound.preload = "auto";
  sound.volume = (audioSettings.effectsVolume / 100) * (name === "final" ? 0.58 : 0.48);
  sound.play().catch(() => {});
}

function playAmbienceEffect(name, volumeScale = 0.45) {
  if (!audioStarted || !audioSettings.master || !audioSettings.ambience || finalGateVisible || finalRevealUnlocked) return;
  const sound = new Audio(audioPaths[name]);
  sound.volume = (audioSettings.ambienceVolume / 100) * volumeScale;
  sound.play().catch(() => {});
}

function stopAtmosphere() {
  if (clockTimer) window.clearInterval(clockTimer);
  if (heartbeatTimer) window.clearInterval(heartbeatTimer);
  clockTimer = null;
  heartbeatTimer = null;
  ambienceAudio.pause();
  ambienceAudio.currentTime = 0;
}

function syncAudioForLevel(levelNumber) {
  if (!audioStarted) return;
  if (!audioSettings.master || !audioSettings.ambience || finalGateVisible || finalRevealUnlocked) {
    stopAtmosphere();
    return;
  }
  if (ambienceAudio.paused) ambienceAudio.play().catch(() => {});
  if (clockTimer) window.clearInterval(clockTimer);
  if (heartbeatTimer) window.clearInterval(heartbeatTimer);
  clockTimer = null;
  heartbeatTimer = null;

  // The clock enters in the orange archives and gradually quickens toward the final lock.
  if (levelNumber >= 7 && levelNumber <= 15) {
    const tickInterval = Math.max(680, 1550 - (levelNumber - 7) * 125);
    clockTimer = window.setInterval(() => playAmbienceEffect("tick", 0.32), tickInterval);
  }
  // The heartbeat appears later, underneath the clock, and remains intentionally subtle.
  if (levelNumber >= 10 && levelNumber <= 15) {
    const beatInterval = Math.max(930, 1580 - (levelNumber - 10) * 145);
    heartbeatTimer = window.setInterval(() => playAmbienceEffect("heartbeat", 0.42), beatInterval);
  }
}

settingsElements.open.addEventListener("click", () => {
  startAudioExperience();
  settingsElements.dialog.showModal();
});
settingsElements.close.addEventListener("click", () => settingsElements.dialog.close());
settingsElements.dialog.addEventListener("click", event => {
  if (event.target === settingsElements.dialog) settingsElements.dialog.close();
});
settingsElements.master.addEventListener("change", () => { audioSettings.master = settingsElements.master.checked; saveAudioSettings(); applyAudioSettings(); });
settingsElements.ambience.addEventListener("change", () => { audioSettings.ambience = settingsElements.ambience.checked; saveAudioSettings(); applyAudioSettings(); });
settingsElements.effects.addEventListener("change", () => { audioSettings.effects = settingsElements.effects.checked; saveAudioSettings(); });
settingsElements.ambienceVolume.addEventListener("input", () => {
  audioSettings.ambienceVolume = Number(settingsElements.ambienceVolume.value);
  settingsElements.ambienceValue.value = `${audioSettings.ambienceVolume}%`;
  saveAudioSettings(); applyAudioSettings();
});
settingsElements.effectsVolume.addEventListener("input", () => {
  audioSettings.effectsVolume = Number(settingsElements.effectsVolume.value);
  settingsElements.effectsValue.value = `${audioSettings.effectsVolume}%`;
  saveAudioSettings();
});
settingsElements.animationSpeed.addEventListener("change", () => {
  audioSettings.animationSpeed = settingsElements.animationSpeed.value;
  document.body.dataset.animationSpeed = audioSettings.animationSpeed;
  saveAudioSettings();
});
settingsElements.test.addEventListener("click", () => {
  startAudioExperience();
  playEffect("unlock");
  settingsElements.status.textContent = "TEST SIGNAL TRANSMITTED.";
});
settingsElements.reset.addEventListener("click", () => {
  audioSettings = { ...DEFAULT_AUDIO_SETTINGS };
  applyAudioSettingsToControls();
  saveAudioSettings();
  applyAudioSettings();
  settingsElements.status.textContent = "DEFAULT SETTINGS RESTORED.";
});
applyAudioSettingsToControls();
document.addEventListener("pointerdown", startAudioExperience, { once: true });
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "mission-yes" || button.id === "mission-no" || button.id === "mission-back" || button.id === "settings-test-sound" || button.type === "submit" || button.classList.contains("final-yes")) return;
  playEffect("blip");
});

function applyTheme(levelNumber) {
  let theme = "green";
  if (levelNumber >= 4 && levelNumber <= 6) theme = "yellow";
  else if (levelNumber >= 7 && levelNumber <= 9) theme = "orange";
  else if (levelNumber >= 10 && levelNumber <= 13) theme = "red";
  else if (levelNumber >= 14) theme = "darkred";
  document.body.dataset.theme = theme;
  syncAudioForLevel(levelNumber);
}

function setMainControls({ form = false, hints = false, returnLatest = false } = {}) {
  elements.form.hidden = !form;
  elements.hintButton.hidden = !hints;
  returnLatestButton.hidden = !returnLatest;
}

function renderLevel(index) {
  stopRose();
  currentLevel = index;
  isBrowsingHistory = levels[index].number !== highestUnlocked;
  const level = levels[index];
  const record = String(level.number).padStart(3, "0");
  applyTheme(level.number);
  document.body.classList.remove("is-glitching");
  document.title = `Archive // ${record}`;
  elements.title.textContent = level.title;
  elements.label.textContent = level.label;
  elements.introduction.innerHTML = level.introduction || "";
  elements.recordStatus.textContent = `RECORD ${record}`;
  elements.recordNumber.textContent = `RECORD ${record}`;
  elements.recordState.textContent = level.number < highestUnlocked ? "RECOVERED // READ ONLY" : "AWAITING INPUT";
  elements.description.textContent = level.description;
  elements.footerRecord.textContent = `ARCHIVE ${String(level.number).padStart(2, "0")} / ${TOTAL_ARCHIVES}`;
  elements.input.value = "";
  elements.feedback.textContent = "";
  setMainControls({ form: level.number > 1, hints: level.number > 1 });
  resetHints();

  if (level.number === 1) renderMission();
  else if (level.number === 15 && finalGateReached && !finalRevealUnlocked) showCompletion();
  else renderArchiveList();
  window.scrollTo({ top: 0, behavior: "smooth" });
}


function renderMission() {
  applyTheme(1);

  const level = levels[0];

  elements.title.textContent = level.title;
  elements.label.textContent = level.label;
  elements.recordStatus.textContent = "MISSION // 001";
  elements.recordNumber.textContent = "RECORD 001";
  elements.recordState.textContent = "AWAITING DECISION";
  elements.description.textContent = level.description;
  elements.footerRecord.textContent = "ARCHIVE 01 / 15";

  elements.introduction.innerHTML = `
    ${level.introduction}

    <div class="mission-actions">
      <button type="button" id="mission-yes">YES</button>
      <button type="button" id="mission-no"
        class="secondary-button">NO</button>
    </div>
  `;

  setMainControls({});
  elements.feedback.textContent = "";

  document.getElementById("mission-yes")
    .addEventListener("click", acceptMission);

  document.getElementById("mission-no")
    .addEventListener("click", rejectMission);

  renderArchiveList();
}


function acceptMission() {
  playEffect("granted");
  missionAccepted = true;
  localStorage.setItem(MISSION_KEY, "true");
  highestUnlocked = Math.max(highestUnlocked, 2);
  localStorage.setItem(PROGRESS_KEY, String(highestUnlocked));
  isBrowsingHistory = false;
  renderLevel(1);
  renderArchiveList(2);
}

function rejectMission() {
  playEffect("denied");
  stopAtmosphere();
  document.body.dataset.theme = "blackout";
  elements.label.textContent = "FATAL DECISION ERROR";
  elements.title.textContent = "Youre supposed to click on yes btw";
  elements.recordState.textContent = "DECISION REJECTED";
  elements.description.textContent = "THAT WAS NOT THE CORRECT ANSWER >:( KYS 🖕🖕🖕🖕";
  elements.introduction.innerHTML = `<div class="mission-actions"><button type="button" id="mission-back">GO BACK TYSHI</button></div>`;
  document.title = "SYSTEM ERROR // 001";
  document.getElementById("mission-back").addEventListener("click", renderMission);
}

function renderArchiveList(newlyUnlocked = 0) {
  const visibleTotal = 16;
  const recoveredCount = finalRevealUnlocked ? 16 : highestUnlocked;
  archiveCount.textContent = `${String(recoveredCount).padStart(2, "0")} / ${visibleTotal}`;
  archiveProgress.style.width = `${(recoveredCount / visibleTotal) * 100}%`;
  archiveList.innerHTML = "";
  const activeArchiveNumber = currentLevel < levels.length ? levels[currentLevel].number : 16;
  levels.forEach(level => {
    const unlocked = level.number <= highestUnlocked;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `archive-entry ${unlocked ? "is-recovered" : "is-locked"}`;
    if (level.number === activeArchiveNumber) button.classList.add("is-current");
    if (level.number === newlyUnlocked) button.classList.add("is-new");
    button.disabled = !unlocked;
    button.setAttribute("aria-label", unlocked ? `Visit Archive ${String(level.number).padStart(3, "0")}` : `Archive ${String(level.number).padStart(3, "0")} locked`);
    const icon = document.createElement("span"); icon.className = "entry-icon";
    icon.textContent = unlocked ? (level.number === activeArchiveNumber ? "▸" : "◆") : "·";
    const name = document.createElement("span"); name.className = "entry-name";
    const resolvedName = `ARCHIVE ${String(level.number).padStart(3, "0")}`;
    name.textContent = unlocked && level.number !== newlyUnlocked ? resolvedName : makeBinaryLabel(level.number);
    button.append(icon, name);
    if (unlocked && level.number === newlyUnlocked) animateArchiveLabel(name, resolvedName);
    if (unlocked) button.addEventListener("click", () => {
      if (level.number === 15 && finalGateReached && !finalRevealUnlocked) { showCompletion(); return; }
      renderLevel(level.number - 1);
    });
    archiveList.appendChild(button);
  });

  if (finalRevealUnlocked) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `archive-entry is-recovered ${currentLevel === 15 ? "is-current" : ""} ${newlyUnlocked === 16 ? "is-new" : ""}`;
    button.setAttribute("aria-label", "Open Archive 016 final reveal");
    const icon = document.createElement("span"); icon.className = "entry-icon"; icon.textContent = currentLevel === 15 ? "▸" : "◆";
    const name = document.createElement("span"); name.className = "entry-name";
    name.textContent = newlyUnlocked === 16 ? makeBinaryLabel(16) : "ARCHIVE 016";
    button.append(icon, name);
    if (newlyUnlocked === 16) animateArchiveLabel(name, "ARCHIVE 016");
    button.addEventListener("click", showFinalReveal);
    archiveList.appendChild(button);
  }
}

function animateArchiveLabel(name, resolvedName) {
  let passes = 0;
  const scramble = window.setInterval(() => {
    passes += 1;
    if (passes >= 6) { window.clearInterval(scramble); name.textContent = resolvedName; return; }
    name.textContent = `${Math.random() > 0.5 ? "ARCH" : "0101"} ${Array.from({ length: 3 }, () => Math.random() > 0.5 ? "1" : "0").join("")}`;
  }, 95);
}

function makeBinaryLabel(number) {
  const first = number.toString(2).padStart(4, "0");
  const tail = (number * 37).toString(2).padStart(8, "0").slice(-8);
  return `${first} ${tail.slice(0, 4)}...`;
}

function resetHints() {
  elements.hintIntroduction.textContent = "Choose how much assistance you want.";
  elements.normalHint.hidden = true;
  elements.explicitHint.hidden = true;
  elements.revealHint.hidden = false;
  elements.revealExplicit.hidden = true;
}
function openHints() { resetHints(); elements.dialog.showModal(); }
function returnToLatest() {
  isBrowsingHistory = false;
  if (finalRevealUnlocked) showFinalReveal();
  else if (finalGateReached) showCompletion();
  else renderLevel(highestUnlocked - 1);
}
returnLatestButton.addEventListener("click", returnToLatest);

elements.form.addEventListener("submit", event => {
  event.preventDefault();
  const level = levels[currentLevel];
  if (!level || level.number === 1) return;
  const enteredPassword = elements.input.value.trim().toUpperCase();
  if (enteredPassword !== level.password.trim().toUpperCase()) {
    playEffect("denied");
    elements.feedback.textContent = "ACCESS DENIED. EXAMINE THE OBJECT AGAIN.";
    elements.input.select();
    return;
  }
  playEffect("unlock");
  if (level.number < TOTAL_ARCHIVES) {
    // Navigation follows the archive just solved, not the furthest archive ever unlocked.
    // This lets completed archives be replayed without teleporting to the end of the ARG.
    const nextLevelNumber = level.number + 1;
    const isNewUnlock = nextLevelNumber > highestUnlocked;
    highestUnlocked = Math.max(highestUnlocked, nextLevelNumber);
    localStorage.setItem(PROGRESS_KEY, String(highestUnlocked));
    isBrowsingHistory = false;
    renderLevel(nextLevelNumber - 1);
    renderArchiveList(isNewUnlock ? nextLevelNumber : 0);
    const newEntry = archiveList.querySelector(".is-new");
    if (isNewUnlock && newEntry) newEntry.scrollIntoView({ block: "nearest", behavior: "smooth" });
  } else {
    highestUnlocked = TOTAL_ARCHIVES;
    finalGateReached = true;
    localStorage.setItem(PROGRESS_KEY, String(highestUnlocked));
    localStorage.setItem(FINAL_GATE_KEY, "true");
    showCompletion();
  }
});

elements.hintButton.addEventListener("click", openHints);
elements.revealHint.addEventListener("click", () => {
  const level = levels[currentLevel];
  elements.normalHintText.textContent = level.normalHint || "No indirect hint has been added yet.";
  elements.normalHint.hidden = false;
  elements.hintIntroduction.textContent = "Indirect assistance retrieved.";
  elements.revealHint.hidden = true;
  elements.revealExplicit.hidden = false;
});
elements.revealExplicit.addEventListener("click", () => {
  const level = levels[currentLevel];
  elements.explicitHintText.textContent = level.explicitHint || "No direct hint has been added yet.";
  elements.explicitHint.hidden = false;
  elements.revealExplicit.hidden = true;
});
elements.closeHints.addEventListener("click", () => elements.dialog.close());

// ---------- Final reveal: live ASCII rose (rose.js) ----------
let roseController = null;
let roseObserver = null;
function stopRose() {
  if (roseObserver) { roseObserver.disconnect(); roseObserver = null; }
  if (roseController) { roseController.stop(); roseController = null; }
}
function startRose() {
  stopRose();
  const canvas = document.getElementById("rose-canvas");
  if (!canvas || !window.RoseBloom) return;
  const options = {
    transparent: true,
    crop: { x: 120, y: 420, w: 840, h: 1100 },   
    still: window.matchMedia("(prefers-reduced-motion: reduce)").matches   
  };
  roseObserver = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    roseObserver.disconnect(); roseObserver = null;
    roseController = window.RoseBloom.start(canvas, options);
  }, { threshold: 0.35 });
  roseObserver.observe(canvas);
}

function showCompletion() {
  stopRose();
  currentLevel = 14;
  finalGateVisible = true;
  stopAtmosphere();
  document.body.dataset.theme = "pink";
  document.body.classList.remove("is-glitching");
  document.title = "Archive // Final Gate";
  elements.title.textContent = "NO FURTHER ACCESS KEYS REQUIRED.";
  elements.label.textContent = "RECOVERY SEQUENCE COMPLETE";
  elements.recordStatus.textContent = "SYSTEM // COMPLETE";
  elements.recordNumber.textContent = "RECORD 015";
  elements.recordState.textContent = "AWAITING FINAL CONFIRMATION";
  elements.description.textContent = "OPEN FINAL REVEAL?";
  elements.footerRecord.textContent = "ARCHIVE 15 / 16";
  elements.introduction.innerHTML = `
    <p class="intro-copy">All required access keys have been accepted.</p>
    <div class="mission-actions final-actions">
      <button type="button" class="final-yes">YES</button>
      <button type="button" class="final-yes">YES</button>
    </div>`;
  setMainControls({ returnLatest: false });
  elements.introduction.querySelectorAll(".final-yes").forEach(button => button.addEventListener("click", unlockFinalReveal));
  renderArchiveList();
  window.setTimeout(() => playEffect("final"), 550);
}

function unlockFinalReveal() {
  playEffect("glitch");
  finalRevealUnlocked = true;
  localStorage.setItem(REVEAL_KEY, "true");
  document.body.classList.add("is-glitching");
  elements.title.classList.add("glitch-text");
  window.setTimeout(() => {
    elements.title.classList.remove("glitch-text");
    document.body.classList.remove("is-glitching");
    showFinalReveal(true);
  }, 1100);
}

function showFinalReveal(newlyUnlocked = false) {
  currentLevel = 15;
  finalGateVisible = true;
  stopAtmosphere();
  document.body.dataset.theme = "pink";
  document.body.classList.remove("is-glitching");
  document.title = "Archive // 016 // Final Reveal";
  elements.title.textContent = "ARCHIVE 016 // FINAL REVEAL";
  elements.label.textContent = "UNAUTHORIZED ARCHIVE DETECTED";
  elements.recordStatus.textContent = "RECORD 016";
  elements.recordNumber.textContent = "RECORD 016";
  elements.recordState.textContent = "FINAL FILE UNSEALED";
  elements.description.textContent = "YOU FOUND THE FILE THAT WAS NEVER THERE. [AURA TYSHI]";
  elements.footerRecord.textContent = "ARCHIVE 16 / 16";
  elements.introduction.innerHTML = `
    <p class="intro-copy">Yayy, well done dawg, lwk found ts 😱</p>
    <p class="intro-copy">This archive was hidden until the system believed the mission was complete.</p>
    <p class="intro-copy"><strong>Yo so im writing this like 1 day before your bday.. youre still supposed to reply whether we're going out at 2pm or not btw. its 2:15 alr. well whatever
    Umm First of all im really really sorry. i promised that this wud be your best bday ever. idek if it might be a good one bhai. everybody fucking refused to come
    Siri got sick apparently, dhruv ko kahi bahar jaana h, your siri is "not sure" and oshi isnt coming as well. I genuinely thought i was gonna do smth big for you. 
    well if youre this far then youve seen all the gifts already.. Hope you liked it teehee. Happy Birthday lisha, i cudnt buy lego roses or even real ones for that matter
    but i did make you these digital ones lmao. i genuinely love spending time with you bro. Pls stay happy tyshi and keep evb around you happy as well
    Theres prolly 4 ish gifts missing from the original 16 i was gonna make. kind of bcs EVERYBODY DECIDED TO FUCKING QUIT COMMING. but yeah wtv im really sorry again
    Youre the best girl ive met in my teens, im not even glazing

    lmao i js met you and came back this is so funny.. uh anyway i js wanna say ki youre genuinely one of the most innocent and most beautiful person from the soul up top
    Stay that way gng. Js get rid of the fear of a bad future and the memory of a bad past (stole ts from a peak reel)... theres sm happening in your life yet you stay strong...
    If you ever feel depressed, js know that depression cant hit a a moving target [absolute bars btw], Keep moving forward, dont sacrifice tmrw trying to fix yesterday
    what happened is gone, i understand that a past is what makes a person but reminiscing your past does more harm than good. youve made a very special place in my life and evb around you
    ill never ever forget you and you wud be lwk one of the few ill always remember. love you gng 🥰
  
    
    </strong></p>
    <div class="rose-stage"><canvas id="rose-canvas" role="img" aria-label="A rose growing and blooming"></canvas></div>`;
  setMainControls({ returnLatest: false });
  renderArchiveList(newlyUnlocked ? 16 : 0);
  startRose();
  if (newlyUnlocked) playEffect("final");
  if (newlyUnlocked) {
    const newEntry = archiveList.querySelector(".is-new");
    if (newEntry) newEntry.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

function startMatrixRain() {
  if (!matrixCanvas) return;
  const ctx = matrixCanvas.getContext("2d");
  if (!ctx) return;
  const chars = "01";
  const fontSize = 14;
  let columns = 0;
  let drops = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    matrixCanvas.width = Math.floor(window.innerWidth * dpr);
    matrixCanvas.height = Math.floor(window.innerHeight * dpr);
    matrixCanvas.style.width = `${window.innerWidth}px`;
    matrixCanvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    columns = Math.ceil(window.innerWidth / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * -80);
  }
  let frame = 0;
  function draw() {
    frame++;
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--background").trim() || "#050a07";
    ctx.globalAlpha = 0.12;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalAlpha = 1;
    ctx.font = `${fontSize}px monospace`;
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--green-dim").trim() || "#4c9d60";
    for (let i = 0; i < drops.length; i++) {
      if (frame % 2 === 0) {
        ctx.fillText(chars[Math.random() < 0.5 ? 0 : 1], i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.45 + Math.random() * 0.35;
      }
    }
    window.requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", resize);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    ctx.globalAlpha = 0.08; ctx.fillStyle = "#4c9d60"; ctx.font = `${fontSize}px monospace`;
    for (let i = 0; i < columns; i += 3) ctx.fillText("0101", i * fontSize, 60 + (i % 9) * 35);
    return;
  }
  draw();
}

function boot() {
  if (finalRevealUnlocked) { showFinalReveal(); return; }
  if (finalGateReached) { showCompletion(); return; }
  if (highestUnlocked === 1 && !missionAccepted) { renderLevel(0); return; }
  if (highestUnlocked === 1 && missionAccepted) { highestUnlocked = 2; localStorage.setItem(PROGRESS_KEY, "2"); }
  renderLevel(highestUnlocked - 1);
}
boot();
startMatrixRain();


//for restart paste the down below code in cosole
//localStorage.clear();
//location.reload();
