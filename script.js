const CONFIG = {
  audioSrc: "./assets/reflections.mp3",
  audioVolume: 0.8,
  audioLoop: true,
  audioOffsetMs: 0,
  dropOffsetMs: 0,
  lyricOffsetMs: 0,
  premountLeadMs: 250,
  redDominance: 0.74,
  circusIntensity: 1.0,
  followCamStrength: 1.0,
  maxRomanticProps: 24,
  entrySubtitle: "Uma carta em vermelho, luz e som",
  entryTitle: "Reflections",
  entryHint: "Toque em qualquer lugar para começar",
  replayLabel: "Assistir Novamente",
  idleHideDelayMs: 2600,
  sceneExitDelayMs: 260,
  minBeatDurationMs: 5200
};

const WORD_PALETTES = {
  crimson: { color: "#ff2a55", glow: "rgba(255, 30, 77, 0.92)" },
  ruby: { color: "#ff4d6d", glow: "rgba(225, 16, 64, 0.92)" },
  rose: { color: "#ff8fab", glow: "rgba(255, 120, 165, 0.88)" },
  gold: { color: "#ffd166", glow: "rgba(255, 200, 82, 0.88)" },
  cyan: { color: "#4cc9f0", glow: "rgba(76, 201, 240, 0.88)" },
  violet: { color: "#e07be0", glow: "rgba(210, 95, 225, 0.86)" },
  emerald: { color: "#06d6a0", glow: "rgba(6, 214, 160, 0.85)" }
};

const CIRCUS_PALETTE = [
  "255, 24, 72",
  "225, 8, 52",
  "255, 92, 138",
  "255, 209, 102",
  "76, 201, 240",
  "247, 37, 133",
  "6, 214, 160"
];

const ROMANTIC_PROP_CATALOG = [
  { kind: "rose", weight: 0.3, minSize: 12, maxSize: 22, blurChance: 0.28 },
  { kind: "petal", weight: 0.28, minSize: 7, maxSize: 14, blurChance: 0.35 },
  { kind: "heart", weight: 0.18, minSize: 8, maxSize: 16, blurChance: 0.2 },
  { kind: "ribbon", weight: 0.12, minSize: 14, maxSize: 24, blurChance: 0.15 },
  { kind: "envelope", weight: 0.06, minSize: 11, maxSize: 17, blurChance: 0.1 },
  { kind: "sparkle", weight: 0.06, minSize: 5, maxSize: 10, blurChance: 0.0 }
];

const LYRIC_PROP_TRIGGERS = {
  sad: { type: "broken-heart", glow: "rgba(255, 28, 76, 0.9)" },
  cry: { type: "broken-heart", glow: "rgba(255, 28, 76, 0.9)" },
  broken: { type: "broken-heart", glow: "rgba(255, 28, 76, 0.9)" },
  hurt: { type: "broken-heart", glow: "rgba(255, 28, 76, 0.9)" },
  pain: { type: "broken-heart", glow: "rgba(255, 28, 76, 0.9)" },
  alone: { type: "broken-heart", glow: "rgba(255, 42, 85, 0.88)" },
  miss: { type: "broken-heart", glow: "rgba(255, 42, 85, 0.88)" },
  chore: { type: "broken-heart", glow: "rgba(255, 42, 85, 0.85)" },
  sick: { type: "broken-heart", glow: "rgba(255, 42, 85, 0.88)" },
  poison: { type: "broken-heart", glow: "rgba(255, 24, 72, 0.9)" },
  lose: { type: "broken-heart", glow: "rgba(255, 28, 76, 0.9)" },
  tired: { type: "broken-heart", glow: "rgba(255, 42, 85, 0.85)" },
  love: { type: "red-rose", glow: "rgba(255, 36, 86, 0.9)" },
  heart: { type: "glow-heart", glow: "rgba(255, 30, 77, 0.92)" },
  baby: { type: "red-rose", glow: "rgba(255, 64, 112, 0.88)" },
  babe: { type: "red-rose", glow: "rgba(255, 64, 112, 0.88)" },
  you: { type: "glow-heart", glow: "rgba(255, 48, 96, 0.86)" },
  forever: { type: "silk-ribbon", glow: "rgba(255, 118, 152, 0.88)" },
  beautiful: { type: "red-rose", glow: "rgba(255, 48, 96, 0.9)" },
  save: { type: "silk-ribbon", glow: "rgba(255, 209, 102, 0.88)" },
  blessing: { type: "silk-ribbon", glow: "rgba(255, 209, 102, 0.9)" },
  reflection: { type: "crystal-mirror", glow: "rgba(255, 130, 175, 0.92)" },
  reflections: { type: "crystal-mirror", glow: "rgba(255, 130, 175, 0.92)" },
  mirror: { type: "crystal-mirror", glow: "rgba(135, 225, 255, 0.9)" },
  mind: { type: "crystal-mirror", glow: "rgba(210, 140, 255, 0.88)" },
  eyes: { type: "crystal-mirror", glow: "rgba(255, 209, 102, 0.9)" },
  time: { type: "hourglass-light", glow: "rgba(255, 209, 102, 0.88)" },
  disguise: { type: "crystal-mirror", glow: "rgba(255, 92, 138, 0.88)" },
  stars: { type: "shooting-comet", glow: "rgba(255, 224, 130, 0.94)" },
  sky: { type: "crescent-moon", glow: "rgba(130, 225, 255, 0.9)" },
  night: { type: "crescent-moon", glow: "rgba(255, 130, 175, 0.88)" },
  fly: { type: "shooting-comet", glow: "rgba(255, 209, 102, 0.9)" },
  moon: { type: "crescent-moon", glow: "rgba(255, 232, 165, 0.92)" },
  high: { type: "shooting-comet", glow: "rgba(76, 201, 240, 0.9)" },
  shooting: { type: "shooting-comet", glow: "rgba(255, 209, 102, 0.95)" },
  fire: { type: "golden-sparks", glow: "rgba(255, 150, 60, 0.92)" },
  burn: { type: "golden-sparks", glow: "rgba(255, 70, 85, 0.92)" },
  light: { type: "golden-sparks", glow: "rgba(255, 220, 120, 0.94)" },
  lighting: { type: "golden-sparks", glow: "rgba(255, 220, 120, 0.94)" },
  bright: { type: "golden-sparks", glow: "rgba(255, 230, 140, 0.94)" },
  shine: { type: "neon-butterfly", glow: "rgba(255, 118, 165, 0.9)" },
  dance: { type: "neon-butterfly", glow: "rgba(255, 92, 138, 0.92)" },
  crazy: { type: "neon-butterfly", glow: "rgba(255, 42, 95, 0.92)" }
};

const REFLECTIONS_SCENES = [
  { id: "midnight-mirror-ocean", startSec: 0, transition: "wipe-iris", rockets: false },
  { id: "velvet-twilight-lanterns", startSec: 25, transition: "wipe-diagonal", rockets: false },
  { id: "supernova-prism", startSec: 42, transition: "wipe-prism", rockets: true },
  { id: "aurora-glasshouse", startSec: 77, transition: "wipe-iris", rockets: false },
  { id: "rocket-launch-constellation", startSec: 109, transition: "wipe-diagonal", rockets: true },
  { id: "prism-rain-reflections", startSec: 145, transition: "wipe-prism", rockets: false },
  { id: "celestial-fireworks-finale", startSec: 175, transition: "wipe-iris", rockets: true }
];

const MUSIC_DROPS = [
  { time: 42.2, launchLeadSec: 1.45, intensity: 1.2, rockets: 4, bursts: 3, rings: 5, shake: true },
  { time: 50.2, launchLeadSec: 1.35, intensity: 1.15, rockets: 3, bursts: 2, rings: 4, shake: true },
  { time: 67.1, launchLeadSec: 1.55, intensity: 1.35, rockets: 5, bursts: 4, rings: 6, shake: true },
  { time: 108.7, launchLeadSec: 1.45, intensity: 1.25, rockets: 4, bursts: 3, rings: 5, shake: true },
  { time: 117.5, launchLeadSec: 1.35, intensity: 1.2, rockets: 3, bursts: 3, rings: 4, shake: true },
  { time: 134.5, launchLeadSec: 1.55, intensity: 1.4, rockets: 5, bursts: 4, rings: 6, shake: true },
  { time: 142.7, launchLeadSec: 1.3, intensity: 1.1, rockets: 3, bursts: 2, rings: 4, shake: false },
  { time: 172.1, launchLeadSec: 1.5, intensity: 1.35, rockets: 5, bursts: 4, rings: 6, shake: true },
  { time: 181.8, launchLeadSec: 1.4, intensity: 1.3, rockets: 4, bursts: 3, rings: 5, shake: true },
  { time: 299.4, launchLeadSec: 1.65, intensity: 1.5, rockets: 6, bursts: 5, rings: 7, shake: true },
  { time: 231.3, launchLeadSec: 1.5, intensity: 1.35, rockets: 5, bursts: 4, rings: 6, shake: true }
];

const REFLECTIONS_LYRICS = [
  { time: 10.2, text: "Where have you been?", style: "elastic-rise", highlights: { been: "crimson" }, intensity: 0.94 },
  { time: 12.2, text: "Do you know when you're coming back?", style: "liquid-unblur", highlights: { coming: "rose", back: "gold" }, intensity: 0.92 },
  { time: 18.4, text: "'Cause since you've been gone", style: "arc-orbit", highlights: { gone: "ruby" }, intensity: 0.94 },
  { time: 20.7, text: "I've got along but I've been sad", style: "split-mirror", highlights: { sad: "crimson" }, intensity: 0.96 },
  { time: 25.7, text: "I tried to put it out for you to get", style: "drift-echo", highlights: { you: "gold" }, intensity: 0.92 },
  { time: 28.0, text: "Could've, should've but you never did", style: "elastic-rise", highlights: { never: "ruby" }, intensity: 0.94 },
  { time: 30.2, text: "Wish you wanted it a little bit", style: "liquid-unblur", highlights: { wanted: "rose" }, intensity: 0.95 },
  { time: 32.3, text: "More but it's a chore for you to give", style: "split-mirror", highlights: { give: "crimson" }, intensity: 0.96 },
  { time: 35.4, text: "Where have you been?", style: "edit-punch", highlights: { where: "crimson", been: "gold" }, intensity: 1.08 },
  { time: 37.6, text: "Do you know if you're coming back?", style: "arc-orbit", highlights: { back: "rose" }, intensity: 0.98 },
  { time: 42.2, text: "We were too close to the stars", style: "edit-punch", highlights: { close: "crimson", stars: "gold" }, intensity: 1.24 },
  { time: 46.0, text: "I never knew somebody like you, somebody", style: "split-mirror", highlights: { somebody: "rose", you: "crimson" }, intensity: 1.14 },
  { time: 51.2, text: "Falling just as hard", style: "elastic-rise", highlights: { falling: "ruby", hard: "gold" }, intensity: 1.2 },
  { time: 54.3, text: "I'd rather lose somebody than use somebody", style: "liquid-unblur", highlights: { lose: "crimson", somebody: "rose" }, intensity: 1.14 },
  { time: 59.7, text: "Maybe it's a blessing in disguise (I see myself in you)", style: "drift-echo", highlights: { blessing: "gold", you: "crimson" }, intensity: 1.1 },
  { time: 68.1, text: "I see my reflection in your eyes", style: "split-mirror", highlights: { reflection: "crimson", eyes: "gold" }, intensity: 1.3 },
  { time: 77.6, text: "I know you're sick", style: "arc-orbit", highlights: { sick: "ruby" }, intensity: 0.94 },
  { time: 79.6, text: "Hoping you fix whatever's broken", style: "liquid-unblur", highlights: { fix: "rose", broken: "crimson" }, intensity: 0.96 },
  { time: 85.9, text: "Ignorant bliss", style: "edit-punch", highlights: { bliss: "crimson" }, intensity: 1.0 },
  { time: 88.0, text: "And a few sips might be the potion", style: "drift-echo", highlights: { potion: "rose" }, intensity: 0.98 },
  { time: 93.0, text: "I tried to put it out for you to get", style: "elastic-rise", highlights: { you: "crimson" }, intensity: 0.92 },
  { time: 95.4, text: "Could've, should've but you never did", style: "liquid-unblur", highlights: { never: "ruby" }, intensity: 0.94 },
  { time: 97.5, text: "Wish you wanted in a little bit", style: "arc-orbit", highlights: { wanted: "rose" }, intensity: 0.95 },
  { time: 99.6, text: "More but it's a chore for you to give", style: "split-mirror", highlights: { give: "gold" }, intensity: 0.96 },
  { time: 102.7, text: "Where have you been?", style: "edit-punch", highlights: { been: "crimson" }, intensity: 1.06 },
  { time: 105.0, text: "Do you know if you're coming back?", style: "drift-echo", highlights: { back: "rose" }, intensity: 0.98 },
  { time: 109.7, text: "We were too close to the stars", style: "edit-punch", highlights: { close: "crimson", stars: "gold" }, intensity: 1.24 },
  { time: 113.3, text: "I never knew somebody like you, somebody", style: "split-mirror", highlights: { you: "crimson", somebody: "rose" }, intensity: 1.14 },
  { time: 118.5, text: "Falling just as hard", style: "elastic-rise", highlights: { falling: "ruby", hard: "gold" }, intensity: 1.2 },
  { time: 121.7, text: "I'd rather lose somebody than use somebody", style: "liquid-unblur", highlights: { lose: "crimson", somebody: "gold" }, intensity: 1.16 },
  { time: 127.0, text: "Maybe it's a blessing in disguise (I see myself in you)", style: "arc-orbit", highlights: { blessing: "gold", myself: "rose" }, intensity: 1.12 },
  { time: 135.5, text: "I see my reflection in your eyes (tell me you see it too)", style: "split-mirror", highlights: { reflection: "crimson", eyes: "gold" }, intensity: 1.32 },
  { time: 145.7, text: "So close, so close", style: "drift-echo", highlights: { close: "crimson" }, intensity: 1.14 },
  { time: 149.9, text: "Yet so far away (so far)", style: "arc-orbit", highlights: { far: "rose" }, intensity: 1.1 },
  { time: 154.0, text: "I don't know (I don't)", style: "liquid-unblur", highlights: { know: "ruby" }, intensity: 1.04 },
  { time: 155.6, text: "How to be **** (no)", style: "elastic-rise", highlights: { how: "rose" }, intensity: 1.04 },
  { time: 158.1, text: "So don't go, oh, no, just stay", style: "edit-punch", highlights: { stay: "gold", go: "crimson" }, intensity: 1.2 },
  { time: 162.8, text: "You and I were bright, shooting through the sky daily (yeah)", style: "arc-orbit", highlights: { bright: "gold", sky: "rose" }, intensity: 1.14 },
  { time: 166.9, text: "Lighting up the night, wasn't always right, baby (mhm)", style: "liquid-unblur", highlights: { lighting: "gold", night: "crimson" }, intensity: 1.12 },
  { time: 171.1, text: "Yeah, every time that we realised it's crazy", style: "drift-echo", highlights: { crazy: "crimson" }, intensity: 1.1 },
  { time: 175.1, text: "And you save me", style: "edit-punch", highlights: { save: "gold", me: "crimson" }, intensity: 1.28 },
  { time: 177.0, text: "We were too close to the stars", style: "elastic-rise", highlights: { close: "crimson", stars: "gold" }, intensity: 1.26 },
  { time: 180.7, text: "I never knew somebody like you, somebody", style: "split-mirror", highlights: { you: "crimson", somebody: "rose" }, intensity: 1.16 },
  { time: 185.8, text: "Falling just as hard", style: "edit-punch", highlights: { falling: "ruby", hard: "gold" }, intensity: 1.24 },
  { time: 189.0, text: "I'd rather lose somebody than use somebody", style: "liquid-unblur", highlights: { lose: "crimson", use: "rose" }, intensity: 1.18 },
  { time: 194.3, text: "Maybe it's a blessing in disguise (I see myself in you)", style: "arc-orbit", highlights: { blessing: "gold", you: "crimson" }, intensity: 1.16 },
  { time: 202.4, text: "I see my reflection in your eyes (I sold my soul for you, I know you see it too)", style: "split-mirror", highlights: { reflection: "crimson", soul: "gold", eyes: "rose" }, intensity: 1.38 },
  { time: 214.3, text: "Yeah, I bought the same ones too", style: "drift-echo", highlights: { same: "rose" }, intensity: 1.0 },
  { time: 216.4, text: "I know you're tired, I know you tried", style: "liquid-unblur", highlights: { tried: "gold" }, intensity: 1.0 },
  { time: 218.4, text: "Just say your point of view", style: "elastic-rise", highlights: { view: "crimson" }, intensity: 1.0 },
  { time: 220.6, text: "Yeah, sick of all the poison in me", style: "arc-orbit", highlights: { poison: "ruby" }, intensity: 1.04 },
  { time: 226.1, text: "What did I do wrong for me, babe?", style: "liquid-unblur", highlights: { babe: "crimson" }, intensity: 1.06 },
  { time: 230.2, text: "Uh, I see myself in you, I see myself in you, baby", style: "split-mirror", highlights: { myself: "gold", you: "crimson" }, intensity: 1.2 },
  { time: 234.3, text: "I see myself in you, alright", style: "edit-punch", highlights: { you: "crimson", alright: "gold" }, intensity: 1.28 }
];

const LOVE_STORY_BEATS = [
  {
    type: "words",
    content: ["Silêncio.", "Luz.", "Reflexo.", "Você."],
    duration: 16000,
    animation: "blur-bloom",
    accentWord: "Você.",
    mood: "calm"
  },
{
    type: "phrase",
    content: "Eu fico pensando no que a gente viveu e bate uma saudade, um aperto no peito em saber que talvez nunca aconteça novamente, porque você foi e é a pessoa mais especial da minha vida e eu sou muito grato por isso, de verdade.",
    duration: 24000,
    animation: "stagger-letters",
    accentWord: "especial",
    mood: "calm"
  },
  {
    type: "statement",
    content: "Eu te amo muito minha princesa, cada momento, cada risada, cada gracinha, cada aperto ou mordida que eu sinto falta e vou sentir eternamente se não voltarmos.",
    duration: 26000,
    animation: "typewriter-glow",
    accentWord: "princesa,",
    mood: "warm"
  },
  {
    type: "quote",
    content: "Olhando tudo que aconteceu, da pra ver que algumas coisas não precisavam ter sido assim, eu vacilei, nos vacilamos e isso pesou demais entre a gente.",
    duration: 30000,
    animation: "mirror-reveal",
    accentWord: "assim,",
    mood: "warm"
  },
  {
    type: "split",
    content: [
      "Eu não tô querendo fingir que nada aconteceu nem esquecer que eu vacilei.",
      "Mas eu sei o quanto a gente se dava certo e o quanto eu quero fazer melhor."
    ],
    duration: 32000,
    animation: "kinetic-split",
    accentWord: "direito",
    mood: "intense"
  },
  {
    type: "phrase",
    content: "Não é só saudade ou medo de ficar sozinho, é saber que do seu jeito você virou minha casa e que ninguém nunca vai ter o mesmo lugar que você tem aqui.",
    duration: 34000,
    animation: "mask-rise",
    accentWord: "casa",
    mood: "intense"
  },
  {
    type: "words",
    content: ["Ainda.", "Tem.", "Nós."],
    duration: 24000,
    animation: "parallax-zoom",
    accentWord: "Nós.",
    mood: "climax"
  },
  {
    type: "final",
    content: {
      title: "Vou te viver pra sempre, prometo.",
      subtitle: "Aqui eu iria pedir mais uma chance, porém mudei de ideia por que já sei sua resposta, você não acredita que somos capazes de dar certo e tudo bem, saiba que eu te amo e que eu sempre vou amar, minha pequena."
    },
    duration: 24000,
    animation: "ripple-fade",
    accentWord: "chance?",
    mood: "climax"
  }
];

(() => {
  const body = document.body;
  const app = document.getElementById("app");
  const cameraRig = document.getElementById("camera-rig");
  const sceneryCanvas = document.getElementById("scenery-canvas");
  const sceneryCtx = sceneryCanvas.getContext("2d", { alpha: true });
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d", { alpha: true });
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 768;

  const entryGate = document.getElementById("entry-gate");
  const entrySubtitle = document.getElementById("entry-subtitle");
  const entryTitle = document.getElementById("entry-title");
  const entryHint = document.getElementById("entry-hint");

  const editWipe = document.getElementById("edit-wipe");
  const dropFlash = document.getElementById("drop-flash");
  const transitionRipple = document.getElementById("transition-ripple");
  const transitionFlash = document.getElementById("transition-flash");

  const lyricsStage = document.getElementById("lyrics-stage");
  const lyricPropsLayer = document.getElementById("lyric-props-layer");
  const sceneContainer = document.getElementById("scene-container");
  const sceneSegmentsEl = document.getElementById("scene-segments");
  const sceneTimerFill = document.getElementById("scene-timer-fill");

  const btnPrev = document.getElementById("btn-prev");
  const btnPlayPause = document.getElementById("btn-play-pause");
  const btnNext = document.getElementById("btn-next");
  const btnMute = document.getElementById("btn-mute");
  const btnSpeed = document.getElementById("btn-speed");
  const speedLabel = document.getElementById("speed-label");
  const btnAuto = document.getElementById("btn-auto");
  const autoLabel = document.getElementById("auto-label");
  const btnSyncToggle = document.getElementById("btn-sync-toggle");
  const syncPanel = document.getElementById("sync-panel");
  const btnSyncMinus = document.getElementById("btn-sync-minus");
  const btnSyncPlus = document.getElementById("btn-sync-plus");
  const syncOffsetValue = document.getElementById("sync-offset-value");
  const counterCurrent = document.getElementById("counter-current");
  const counterTotal = document.getElementById("counter-total");
  const toastEl = document.getElementById("toast-feedback");

  const queryOffset = Number(new URLSearchParams(window.location.search).get("offset"));
  const hasQueryOffset = Number.isFinite(queryOffset) && window.location.search.includes("offset=");
  const queryDropOffset = Number(new URLSearchParams(window.location.search).get("dropOffset"));
  const hasQueryDropOffset = Number.isFinite(queryDropOffset) && window.location.search.includes("dropOffset=");
  const queryLyricOffset = Number(new URLSearchParams(window.location.search).get("lyricOffset"));
  const hasQueryLyricOffset = Number.isFinite(queryLyricOffset) && window.location.search.includes("lyricOffset=");

  const state = {
    started: false,
    paused: false,
    muted: false,
    autoAdvance: true,
    speedMultiplier: 1,
    currentBeatIndex: 0,
    beatElapsedMs: 0,
    isTransitioning: false,
    wordCycleTimer: null,
    toastTimer: null,
    idleTimer: null,
    dropTimer: null,
    activeLyricIndex: -1,
    premountedIndex: -1,
    premountedEl: null,
    preSalvoDropIndex: -1,
    implodedDropIndex: -1,
    launchedDropIndex: -1,
    detonatedDropIndex: -1,
    currentScenario: REFLECTIONS_SCENES[0].id,
    dropOffsetMs: hasQueryDropOffset ? queryDropOffset : (hasQueryOffset ? queryOffset : CONFIG.dropOffsetMs),
    lyricOffsetMs: hasQueryLyricOffset ? queryLyricOffset : (hasQueryOffset ? queryOffset : CONFIG.lyricOffsetMs),
    beatDurationScale: 1,
    clockActive: false,
    clockTimeMs: 0,
    lastFrameTime: performance.now(),
    hitStopMs: 0,
    audioFailed: false,
    mood: "calm"
  };

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1800);
  }

  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function computeBaseBeatDuration(beat) {
    if (typeof beat.duration === "number" && beat.duration > 0) {
      return beat.duration;
    }
    const text = Array.isArray(beat.content)
      ? beat.content.join(" ")
      : typeof beat.content === "object"
        ? `${beat.content.title} ${beat.content.subtitle}`
        : String(beat.content);
    return Math.max(CONFIG.minBeatDurationMs, 6400 + text.length * 70);
  }

  function computeBeatDuration(beat) {
    const base = computeBaseBeatDuration(beat);
    const scale = Number.isFinite(state.beatDurationScale) && state.beatDurationScale > 0 ? state.beatDurationScale : 1;
    return Math.max(CONFIG.minBeatDurationMs, Math.round(base * scale));
  }

  function recalibrateStoryDuration(audioDurationSec) {
    if (!Number.isFinite(audioDurationSec) || audioDurationSec <= 15) {
      state.beatDurationScale = 1;
      return;
    }
    let totalNonFinalMs = 0;
    for (let i = 0; i < LOVE_STORY_BEATS.length; i++) {
      if (LOVE_STORY_BEATS[i].type !== "final") {
        totalNonFinalMs += computeBaseBeatDuration(LOVE_STORY_BEATS[i]);
      }
    }
    if (totalNonFinalMs <= 0) {
      state.beatDurationScale = 1;
      return;
    }
    const targetNonFinalMs = Math.max(45000, audioDurationSec * 1000 - 16000);
    state.beatDurationScale = Math.max(0.75, Math.min(2.4, targetNonFinalMs / totalNonFinalMs));
  }

  const AudioSyncEngine = (() => {
    let audioEl = null;
    let audioCtx = null;

    function init() {
      audioEl = new Audio();
      audioEl.preload = "auto";
      audioEl.loop = CONFIG.audioLoop;
      audioEl.volume = CONFIG.audioVolume;
      audioEl.src = CONFIG.audioSrc;

      audioEl.addEventListener("loadedmetadata", () => {
        recalibrateStoryDuration(audioEl.duration);
      });

      audioEl.addEventListener("durationchange", () => {
        recalibrateStoryDuration(audioEl.duration);
      });

      audioEl.addEventListener("error", () => {
        state.audioFailed = true;
      });
    }

    function unlockAndPlay() {
      if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
      }

      if (audioEl && !state.audioFailed) {
        const playPromise = audioEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              state.clockActive = false;
              recalibrateStoryDuration(audioEl.duration);
            })
            .catch(() => {
              state.audioFailed = true;
              state.clockActive = true;
            });
        }
      } else {
        state.clockActive = true;
      }
    }

    function getRawTimeMs() {
      if (audioEl && !state.audioFailed && !audioEl.paused && Number.isFinite(audioEl.currentTime)) {
        return Math.max(0, audioEl.currentTime * 1000);
      }
      return Math.max(0, state.clockTimeMs);
    }

    function getLyricTimeSec() {
      const offset = Number.isFinite(state.lyricOffsetMs) ? state.lyricOffsetMs : 0;
      return Math.max(0, (getRawTimeMs() - offset) / 1000);
    }

    function setPaused(paused) {
      if (!audioEl || state.audioFailed) return;
      if (paused) {
        audioEl.pause();
      } else {
        audioEl.play().catch(() => {});
      }
    }

    function setMuted(muted) {
      if (audioEl) {
        audioEl.muted = muted;
      }
    }

    function reset() {
      state.clockTimeMs = 0;
      if (audioEl && !state.audioFailed) {
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
      }
    }

    function tickClock(dtMs) {
      const safeDt = Number.isFinite(dtMs) ? Math.max(0, dtMs) : 0;
      if (state.clockActive || state.audioFailed || !audioEl || audioEl.paused) {
        state.clockTimeMs += safeDt * state.speedMultiplier;
      }
    }

    return {
      init,
      unlockAndPlay,
      getRawTimeMs,
      getLyricTimeSec,
      setPaused,
      setMuted,
      reset,
      tickClock
    };
  })();

  const CameraFollowRig = (() => {
    const cam = {
      x: 0,
      y: 0,
      scale: 1,
      rot: 0,
      targetX: 0,
      targetY: 0,
      targetScale: 1,
      targetRot: 0,
      recoilScale: 0,
      shakeAmp: 0,
      shakeDirX: 0,
      shakeDirY: 0,
      driftPhase: 0,
      tracking: false
    };

    function trackTarget(targetX, targetY, vx, vy, progress) {
      const w = Math.max(1, window.innerWidth || 1);
      const h = Math.max(1, window.innerHeight || 1);
      const strength = Number.isFinite(CONFIG.followCamStrength) ? CONFIG.followCamStrength : 1;
      const safeX = Number.isFinite(targetX) ? targetX : w * 0.5;
      const safeY = Number.isFinite(targetY) ? targetY : h * 0.5;
      const safeVx = Number.isFinite(vx) ? vx : 0;
      const safeVy = Number.isFinite(vy) ? vy : 0;
      const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
      const leadX = safeX + safeVx * 18;
      const leadY = safeY + safeVy * 18;

      const maxPanX = w * 0.14 * strength;
      const maxPanY = h * 0.14 * strength;
      const offsetX = Math.max(-maxPanX, Math.min(maxPanX, (w * 0.5 - leadX) * 0.48 * strength));
      const offsetY = Math.max(-maxPanY, Math.min(maxPanY, (h * 0.5 - leadY) * 0.48 * strength));

      cam.targetX = offsetX;
      cam.targetY = offsetY;
      cam.targetScale = 1 + Math.min(0.16, safeProgress * 0.16 * strength);
      cam.targetRot = Math.max(-2.5, Math.min(2.5, safeVx * 0.42));
      if (!cam.tracking) {
        cam.tracking = true;
        body.classList.add("is-tracking");
      }
    }

    function beginImplosion(targetX, targetY) {
      const w = Math.max(1, window.innerWidth || 1);
      const h = Math.max(1, window.innerHeight || 1);
      const strength = Number.isFinite(CONFIG.followCamStrength) ? CONFIG.followCamStrength : 1;
      cam.targetX = Math.max(-w * 0.1, Math.min(w * 0.1, (w * 0.5 - targetX) * 0.35 * strength));
      cam.targetY = Math.max(-h * 0.1, Math.min(h * 0.1, (h * 0.5 - targetY) * 0.35 * strength));
      cam.targetScale = 1.11;
    }

    function detonateImpact(dirX, dirY, intensity) {
      cam.tracking = false;
      body.classList.remove("is-tracking");
      cam.targetX = 0;
      cam.targetY = 0;
      cam.targetScale = 1;
      cam.targetRot = 0;
      const safeIntensity = Number.isFinite(intensity) ? intensity : 1;
      cam.shakeAmp = Math.min(18, 11 * safeIntensity);
      cam.shakeDirX = Number.isFinite(dirX) ? dirX : 1;
      cam.shakeDirY = Number.isFinite(dirY) ? dirY : -1;
      cam.recoilScale = 0.12;
      if (window.gsap) {
        window.gsap.killTweensOf(cam, "recoilScale");
        window.gsap.to(cam, { recoilScale: 0, duration: 0.65, ease: "expo.out" });
      }
      body.classList.add("is-chromatic-drop");
      setTimeout(() => {
        body.classList.remove("is-chromatic-drop");
      }, 420);
      state.hitStopMs = 38;
    }

    function release() {
      cam.tracking = false;
      body.classList.remove("is-tracking");
      cam.targetX = 0;
      cam.targetY = 0;
      cam.targetScale = 1;
      cam.targetRot = 0;
      cam.recoilScale = 0;
    }

    function update(dtMs) {
      const safeDt = Number.isFinite(dtMs) ? Math.max(0, dtMs) : 16.67;
      cam.driftPhase += safeDt * 0.0014;
      const strength = Number.isFinite(CONFIG.followCamStrength) ? CONFIG.followCamStrength : 1;
      const driftX = state.started ? (Math.sin(cam.driftPhase * 0.85) * 7 + Math.cos(cam.driftPhase * 1.45) * 3.5) * strength : 0;
      const driftY = state.started ? (Math.cos(cam.driftPhase * 0.72) * 5 + Math.sin(cam.driftPhase * 1.25) * 2.5) * strength : 0;
      const driftRot = state.started ? Math.sin(cam.driftPhase * 0.55) * 0.55 * strength : 0;
      const dollyScale = !cam.tracking && (state.mood === "intense" || state.mood === "climax") ? 1.035 : 1;

      const lerp = cam.tracking ? 0.13 : 0.085;
      cam.x += (cam.targetX - cam.x) * lerp;
      cam.y += (cam.targetY - cam.y) * lerp;
      cam.scale += ((cam.tracking ? cam.targetScale : dollyScale) - cam.scale) * lerp;
      cam.rot += (cam.targetRot - cam.rot) * lerp;
      if (!window.gsap && cam.recoilScale > 0.001) {
        cam.recoilScale *= Math.pow(0.84, safeDt / 16.67);
      }

      let sx = 0;
      let sy = 0;
      if (cam.shakeAmp > 0.15) {
        const wave = Math.sin(performance.now() * 0.085);
        sx = wave * cam.shakeAmp * cam.shakeDirX;
        sy = Math.cos(performance.now() * 0.095) * cam.shakeAmp * cam.shakeDirY;
        cam.shakeAmp *= Math.pow(0.86, safeDt / 16.67);
      } else {
        cam.shakeAmp = 0;
      }

      const outX = Number.isFinite(cam.x + sx + driftX) ? cam.x + sx + driftX : 0;
      const outY = Number.isFinite(cam.y + sy + driftY) ? cam.y + sy + driftY : 0;
      const outScale = Number.isFinite(cam.scale + cam.recoilScale) ? cam.scale + cam.recoilScale : 1;
      const outRot = Number.isFinite(cam.rot + driftRot) ? cam.rot + driftRot : 0;

      if (cameraRig) {
        cameraRig.style.transform = `translate3d(${outX.toFixed(2)}px, ${outY.toFixed(2)}px, 0) scale(${outScale.toFixed(4)}) rotate(${outRot.toFixed(3)}deg)`;
      }
    }

    return {
      trackTarget,
      beginImplosion,
      detonateImpact,
      release,
      update
    };
  })();

  const RomanticPropsEngine = (() => {
    const props = [];
    let spawnAcc = 0;

    function pickCatalogItem() {
      const r = Math.random();
      let acc = 0;
      for (let i = 0; i < ROMANTIC_PROP_CATALOG.length; i++) {
        acc += ROMANTIC_PROP_CATALOG[i].weight;
        if (r <= acc) return ROMANTIC_PROP_CATALOG[i];
      }
      return ROMANTIC_PROP_CATALOG[0];
    }

    function createProp(w, h, fromBottom) {
      const spec = pickCatalogItem();
      const size = spec.minSize + Math.random() * (spec.maxSize - spec.minSize);
      const isBokeh = Math.random() < spec.blurChance;
      const startFromSide = Math.random() < 0.25;
      let x = Math.random() * w;
      let y = fromBottom ? h + size * 2 : Math.random() * h;
      let vx = (Math.random() - 0.5) * 0.85;
      let vy = -(0.45 + Math.random() * 0.95);

      if (startFromSide) {
        const left = Math.random() < 0.5;
        x = left ? -size * 2 : w + size * 2;
        y = h * (0.2 + Math.random() * 0.7);
        vx = left ? 0.65 + Math.random() * 0.7 : -(0.65 + Math.random() * 0.7);
        vy = -0.35 - Math.random() * 0.45;
      }

      const redShades = ["255, 24, 72", "225, 12, 54", "255, 64, 108", "255, 122, 152"];
      return {
        kind: spec.kind,
        x,
        y,
        vx,
        vy,
        size,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.032 + (Math.random() < 0.5 ? 0.012 : -0.012),
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 0.02 + Math.random() * 0.022,
        swayAmp: 0.45 + Math.random() * 0.9,
        pulsePhase: Math.random() * Math.PI * 2,
        alpha: isBokeh ? 0.34 + Math.random() * 0.22 : 0.62 + Math.random() * 0.32,
        bokeh: isBokeh,
        color: redShades[Math.floor(Math.random() * redShades.length)]
      };
    }

    function init(w, h) {
      props.length = 0;
      const cap = isMobile ? Math.min(12, CONFIG.maxRomanticProps) : CONFIG.maxRomanticProps;
      const initialCount = Math.min(cap, isMobile ? 10 : 18);
      for (let i = 0; i < initialCount; i++) {
        props.push(createProp(w, h, false));
      }
    }

    function impulseAll(cx, cy, strength) {
      for (let i = 0; i < props.length; i++) {
        const p = props[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.max(40, Math.hypot(dx, dy));
        const force = (strength || 4.5) * (180 / dist);
        p.vx += (dx / dist) * Math.min(5.5, force);
        p.vy += (dy / dist) * Math.min(5.5, force) - 0.8;
        p.rotSpeed *= 1.35;
      }
    }

    function drawRose(ctx, p, scale) {
      const r = p.size * scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      ctx.beginPath();
      ctx.moveTo(0, r * 0.5);
      ctx.quadraticCurveTo(r * 0.25, r * 1.1, 0, r * 1.45);
      ctx.strokeStyle = `rgba(40, 155, 95, ${p.alpha * 0.78})`;
      ctx.lineWidth = Math.max(1.2, r * 0.14);
      ctx.stroke();

      for (let layer = 0; layer < 5; layer++) {
        const ang = (layer * Math.PI * 2) / 5;
        const px = Math.cos(ang) * r * 0.32;
        const py = Math.sin(ang) * r * 0.32;
        ctx.beginPath();
        ctx.ellipse(px, py, r * 0.52, r * 0.38, ang + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha * 0.82})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 110, 145, ${p.alpha})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(-r * 0.08, -r * 0.08, r * 0.14, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 220, 230, ${p.alpha * 0.65})`;
      ctx.fill();
      ctx.restore();
    }

    function drawPetal(ctx, p, scale) {
      const r = p.size * scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r * 0.9, -r * 0.5, r * 0.8, r * 0.7, 0, r);
      ctx.bezierCurveTo(-r * 0.8, r * 0.7, -r * 0.9, -r * 0.5, 0, -r);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
      ctx.restore();
    }

    function drawHeart(ctx, p, scale) {
      const r = p.size * scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * 0.4);
      ctx.beginPath();
      ctx.moveTo(0, r * 0.35);
      ctx.bezierCurveTo(r * 0.05, -r * 0.2, -r * 0.95, -r * 0.25, -r * 0.95, r * 0.32);
      ctx.bezierCurveTo(-r * 0.95, r * 0.78, -r * 0.2, r * 1.05, 0, r * 1.28);
      ctx.bezierCurveTo(r * 0.2, r * 1.05, r * 0.95, r * 0.78, r * 0.95, r * 0.32);
      ctx.bezierCurveTo(r * 0.95, -r * 0.25, -r * 0.05, -r * 0.2, 0, r * 0.35);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha * 0.72})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 200, 215, ${p.alpha * 0.55})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    function drawRibbon(ctx, p, scale) {
      const r = p.size * scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.bezierCurveTo(-r * 0.4, -r * 0.7, r * 0.4, r * 0.7, r, 0);
      ctx.strokeStyle = `rgba(${p.color}, ${p.alpha * 0.78})`;
      ctx.lineWidth = Math.max(1.8, r * 0.16);
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();
    }

    function drawEnvelope(ctx, p, scale) {
      const w = p.size * 1.45 * scale;
      const h = p.size * 0.95 * scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * 0.35);
      ctx.fillStyle = `rgba(255, 240, 244, ${p.alpha * 0.26})`;
      ctx.strokeStyle = `rgba(255, 165, 188, ${p.alpha * 0.78})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.rect(-w * 0.5, -h * 0.5, w, h);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, -h * 0.5);
      ctx.lineTo(0, h * 0.08);
      ctx.lineTo(w * 0.5, -h * 0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, h * 0.08, Math.max(2, p.size * 0.16), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 28, 76, ${p.alpha})`;
      ctx.fill();
      ctx.restore();
    }

    function drawSparkle(ctx, p, scale) {
      const r = p.size * scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.5);
      ctx.lineTo(r * 0.35, -r * 0.35);
      ctx.lineTo(r * 1.5, 0);
      ctx.lineTo(r * 0.35, r * 0.35);
      ctx.lineTo(0, r * 1.5);
      ctx.lineTo(-r * 0.35, r * 0.35);
      ctx.lineTo(-r * 1.5, 0);
      ctx.lineTo(-r * 0.35, -r * 0.35);
      ctx.closePath();
      ctx.fillStyle = `rgba(255, 230, 185, ${p.alpha})`;
      ctx.fill();
      ctx.restore();
    }

    function updateAndRender(ctx, w, h, dtMs) {
      const maxProps = isMobile ? Math.min(12, CONFIG.maxRomanticProps) : CONFIG.maxRomanticProps;
      spawnAcc += dtMs;
      if (spawnAcc > (isMobile ? 650 : 420) && props.length < maxProps) {
        spawnAcc = 0;
        props.push(createProp(w, h, true));
      }

      const step = dtMs / 16.67;
      for (let i = props.length - 1; i >= 0; i--) {
        const p = props[i];
        p.swayPhase += p.swayFreq * step;
        p.pulsePhase += 0.04 * step;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * step;
        p.y += p.vy * step;
        p.vx *= 0.992;
        p.vy = Math.min(-0.35, p.vy * 0.994 - 0.004);
        p.rot += p.rotSpeed * step;

        if (p.y < -p.size * 3 || p.x < -p.size * 4 || p.x > w + p.size * 4) {
          props[i] = createProp(w, h, true);
          continue;
        }

        const scale = 0.9 + 0.14 * Math.sin(p.pulsePhase);

        if (p.kind === "rose") drawRose(ctx, p, scale);
        else if (p.kind === "petal") drawPetal(ctx, p, scale);
        else if (p.kind === "heart") drawHeart(ctx, p, scale);
        else if (p.kind === "ribbon") drawRibbon(ctx, p, scale);
        else if (p.kind === "envelope") drawEnvelope(ctx, p, scale);
        else drawSparkle(ctx, p, scale);
      }
    }

    return {
      init,
      impulseAll,
      updateAndRender
    };
  })();

  const LyricTriggerPropsEngine = (() => {
    const activeProps = [];
    const MAX_ACTIVE_PROPS = isMobile ? 6 : 12;

    function buildSVG(type) {
      if (type === "broken-heart") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <g class="broken-half-left">
            <path d="M32 54 C14 41 6 30 6 19 C6 11 12 6 19 6 C24 6 28 9 31 14 L27 25 L34 34 L29 44 Z" fill="#ff1e4d" fill-opacity="0.72" stroke="#ff9ebb" stroke-width="1.6"/>
          </g>
          <g class="broken-half-right">
            <path d="M32 54 L30 44 L36 34 L29 25 L33 14 C36 9 40 6 45 6 C52 6 58 11 58 19 C58 30 50 41 32 54 Z" fill="#d90429" fill-opacity="0.78" stroke="#ffc2d4" stroke-width="1.6"/>
          </g>
          <circle cx="30" cy="56" r="2.2" fill="#ff5c8a"/>
          <circle cx="36" cy="52" r="1.6" fill="#ffd166"/>
        </svg>`;
      }
      if (type === "red-rose") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M32 34 C34 44 31 52 32 60" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M32 46 C24 44 20 39 22 36 C26 37 30 41 32 46 Z" fill="#15803d"/>
          <circle cx="32" cy="24" r="14" fill="#9e0b2e" fill-opacity="0.88"/>
          <path d="M20 24 C20 15 28 11 35 13 C42 15 44 24 39 30 C34 36 23 33 20 24 Z" fill="#ff1e4d"/>
          <path d="M26 22 C26 17 31 15 35 17 C39 19 39 25 34 27 C30 29 26 26 26 22 Z" fill="#ff5c8a"/>
          <circle cx="32" cy="22" r="3.5" fill="#ffd6e0" fill-opacity="0.85"/>
        </svg>`;
      }
      if (type === "crystal-mirror") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <polygon points="32,4 52,22 44,58 20,58 12,22" fill="url(#mirrorGrad)" fill-opacity="0.5" stroke="#ff9ebb" stroke-width="1.6"/>
          <line x1="20" y1="18" x2="40" y2="48" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.4"/>
          <line x1="28" y1="12" x2="44" y2="36" stroke="#4cc9f0" stroke-opacity="0.65" stroke-width="1.2"/>
          <defs><linearGradient id="mirrorGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff4d79"/><stop offset="50%" stop-color="#ffd166"/><stop offset="100%" stop-color="#4cc9f0"/></linearGradient></defs>
        </svg>`;
      }
      if (type === "crescent-moon") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M40 10 C25 12 16 25 18 39 C20 51 31 58 44 56 C33 53 27 43 29 31 C31 20 35 14 40 10 Z" fill="#ffd97d" fill-opacity="0.88" stroke="#fff3c4" stroke-width="1.4"/>
          <circle cx="46" cy="22" r="2.2" fill="#ff5c8a"/>
        </svg>`;
      }
      if (type === "shooting-comet") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M8 52 L44 20" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.7"/>
          <path d="M48 8 L51 16 L59 19 L51 22 L48 30 L45 22 L37 19 L45 16 Z" fill="#ffffff" stroke="#ff4d79" stroke-width="1.2"/>
        </svg>`;
      }
      if (type === "hourglass-light") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M18 10 H46 L34 31 L46 54 H18 L30 31 Z" fill="#ff2a55" fill-opacity="0.28" stroke="#ffd166" stroke-width="1.8"/>
          <circle cx="32" cy="32" r="2.4" fill="#ffffff"/>
        </svg>`;
      }
      if (type === "silk-ribbon") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M8 38 C18 14 30 52 42 22 C48 10 54 18 58 28" stroke="#ff4d79" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M10 44 C20 22 32 56 44 28" stroke="#ffd166" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.8"/>
        </svg>`;
      }
      if (type === "neon-butterfly") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M32 32 C18 12 6 20 12 34 C16 42 26 40 32 32 Z" fill="#ff2a55" fill-opacity="0.76" stroke="#ff9ebb" stroke-width="1.4"/>
          <path d="M32 32 C46 12 58 20 52 34 C48 42 38 40 32 32 Z" fill="#ff4d79" fill-opacity="0.76" stroke="#ffd166" stroke-width="1.4"/>
          <path d="M32 32 C22 38 18 50 26 52 C30 53 32 44 32 32 Z" fill="#d90429" fill-opacity="0.7"/>
          <path d="M32 32 C42 38 46 50 38 52 C34 53 32 44 32 32 Z" fill="#d90429" fill-opacity="0.7"/>
        </svg>`;
      }
      if (type === "golden-sparks") {
        return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
          <path d="M32 6 L36 26 L56 32 L36 38 L32 58 L28 38 L8 32 L28 26 Z" fill="#ffd166" fill-opacity="0.9" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="16" cy="16" r="2.4" fill="#ff4d79"/>
          <circle cx="48" cy="48" r="2.4" fill="#ff4d79"/>
        </svg>`;
      }
      return `<svg class="lyric-prop-svg" viewBox="0 0 64 64" fill="none">
        <path d="M32 54 C14 41 6 30 6 19 C6 11 12 6 19 6 C25 6 30 10 32 16 C34 10 39 6 45 6 C52 6 58 11 58 19 C58 30 50 41 32 54 Z" fill="#ff1e4d" fill-opacity="0.78" stroke="#ffb3c6" stroke-width="1.6"/>
      </svg>`;
    }

    function spawn(type, glow) {
      if (!lyricPropsLayer) return;
      while (activeProps.length >= MAX_ACTIVE_PROPS) {
        const oldest = activeProps.shift();
        if (oldest && oldest.el && oldest.el.parentNode) {
          oldest.el.parentNode.removeChild(oldest.el);
        }
      }

      const w = Math.max(320, window.innerWidth || 320);
      const h = Math.max(320, window.innerHeight || 320);
      const size = 44 + Math.random() * 28;
      const fromLeft = Math.random() < 0.5;
      const x = fromLeft ? w * (0.06 + Math.random() * 0.28) : w * (0.66 + Math.random() * 0.28);
      const y = h * (0.62 + Math.random() * 0.28);

      const el = document.createElement("div");
      el.className = `lyric-prop-item${type === "broken-heart" ? " is-broken-heart" : ""}`;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.setProperty("--prop-glow", glow || "rgba(255, 30, 77, 0.85)");
      el.innerHTML = buildSVG(type);
      lyricPropsLayer.appendChild(el);

      const item = {
        el,
        x,
        y,
        vx: (fromLeft ? 1 : -1) * (0.35 + Math.random() * 0.65),
        vy: -(0.75 + Math.random() * 0.85),
        rot: (Math.random() - 0.5) * 24,
        rotSpeed: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.4,
        life: 0,
        maxLifeMs: 4200 + Math.random() * 1600
      };

      if (window.gsap) {
        window.gsap.to(item, { scale: 1.05, duration: 0.7, ease: "elastic.out(1, 0.6)" });
      } else {
        item.scale = 1;
      }

      activeProps.push(item);
    }

    function triggerFromText(text) {
      if (!text) return;
      const words = text.toLowerCase().replace(/[^a-z\s']/g, "").split(/\s+/);
      let spawned = 0;
      for (let i = 0; i < words.length; i++) {
        const spec = LYRIC_PROP_TRIGGERS[words[i]];
        if (spec) {
          spawn(spec.type, spec.glow);
          spawned++;
          if (spawned >= 2) break;
        }
      }
    }

    function impulseAll(cx, cy, strength) {
      const safeStr = Number.isFinite(strength) ? strength : 4;
      for (let i = 0; i < activeProps.length; i++) {
        const p = activeProps[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.max(40, Math.hypot(dx, dy));
        p.vx += (dx / dist) * Math.min(6, (safeStr * 180) / dist);
        p.vy += (dy / dist) * Math.min(6, (safeStr * 180) / dist) - 0.7;
        p.rotSpeed *= 1.3;
      }
    }

    function update(dtMs) {
      const safeDt = Number.isFinite(dtMs) ? Math.max(0, dtMs) : 16.67;
      const step = safeDt / 16.67;
      for (let i = activeProps.length - 1; i >= 0; i--) {
        const p = activeProps[i];
        p.life += safeDt;
        p.swayPhase += 0.04 * step;
        p.x += (p.vx + Math.sin(p.swayPhase) * 0.9) * step;
        p.y += p.vy * step;
        p.vx *= 0.992;
        p.rot += p.rotSpeed * step;

        const progress = p.life / p.maxLifeMs;
        let opacity = 1;
        if (progress < 0.14) opacity = progress / 0.14;
        else if (progress > 0.72) opacity = Math.max(0, (1 - progress) / 0.28);

        if (progress >= 1 || p.y < -120) {
          if (p.el && p.el.parentNode) p.el.parentNode.removeChild(p.el);
          activeProps.splice(i, 1);
          continue;
        }

        const pulse = p.scale * (0.94 + 0.08 * Math.sin(p.swayPhase * 1.6));
        p.el.style.opacity = opacity.toFixed(3);
        p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.rot.toFixed(2)}deg) scale(${pulse.toFixed(3)})`;
      }
    }

    function reset() {
      activeProps.forEach((p) => {
        if (p.el && p.el.parentNode) p.el.parentNode.removeChild(p.el);
      });
      activeProps.length = 0;
    }

    return { triggerFromText, impulseAll, update, reset };
  })();

  const ParticleAndRocketEngine = (() => {
    const gfx = {
      width: 0,
      height: 0,
      dpr: 1,
      particles: [],
      lanterns: [],
      rainStreaks: [],
      waves: [],
      rings3D: [],
      trail: [],
      sparks: [],
      rockets: [],
      heroRocket: null,
      boost: 0,
      rocketSpawnTimer: 0,
      phase: 0
    };

    const SCENARIO_COLORS = {
      "midnight-mirror-ocean": ["255, 28, 76", "220, 18, 68", "255, 118, 152"],
      "velvet-twilight-lanterns": ["255, 32, 82", "255, 168, 76", "255, 214, 112"],
      "aurora-glasshouse": ["255, 30, 86", "6, 214, 160", "76, 201, 240"],
      "rocket-launch-constellation": ["255, 24, 72", "247, 37, 133", "255, 209, 102"],
      "supernova-prism": ["255, 16, 68", "255, 190, 11", "76, 201, 240"],
      "prism-rain-reflections": ["230, 34, 83", "181, 23, 158", "255, 133, 161"],
      "celestial-fireworks-finale": ["255, 26, 79", "255, 209, 102", "6, 214, 160"]
    };

    function getPalette() {
      return SCENARIO_COLORS[state.currentScenario] || SCENARIO_COLORS["midnight-mirror-ocean"];
    }

    function pickFestiveColor() {
      if (Math.random() < CONFIG.redDominance) {
        return CIRCUS_PALETTE[Math.floor(Math.random() * 3)];
      }
      return CIRCUS_PALETTE[Math.floor(Math.random() * CIRCUS_PALETTE.length)];
    }

    function createParticle() {
      const depth = 0.25 + Math.random() * 0.95;
      return {
        x: Math.random() * (gfx.width || window.innerWidth),
        y: Math.random() * (gfx.height || window.innerHeight),
        vx: (Math.random() - 0.5) * 0.3 * depth,
        vy: (-0.1 - Math.random() * 0.24) * depth,
        size: (0.7 + Math.random() * 2.2) * depth,
        alpha: 0.24 + Math.random() * 0.58,
        twinkleSpeed: 0.014 + Math.random() * 0.024,
        twinklePhase: Math.random() * Math.PI * 2,
        colorIdx: Math.floor(Math.random() * 3)
      };
    }

    function initAmbientElements() {
      gfx.lanterns = [];
      for (let i = 0; i < 16; i++) {
        gfx.lanterns.push({
          x: Math.random() * gfx.width,
          y: gfx.height * (0.25 + Math.random() * 0.7),
          vy: -0.26 - Math.random() * 0.38,
          sway: Math.random() * Math.PI * 2,
          size: 8 + Math.random() * 14,
          alpha: 0.24 + Math.random() * 0.34
        });
      }

      gfx.rainStreaks = [];
      for (let i = 0; i < 28; i++) {
        gfx.rainStreaks.push({
          x: Math.random() * gfx.width,
          y: Math.random() * gfx.height,
          len: 60 + Math.random() * 140,
          speed: 1.5 + Math.random() * 2.4,
          alpha: 0.08 + Math.random() * 0.16,
          colorIdx: Math.floor(Math.random() * 3)
        });
      }
    }

    function resize() {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (gfx.width > 0 && nextW === gfx.width && Math.abs(nextH - gfx.height) < 90) {
        return;
      }
      gfx.dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      gfx.width = nextW;
      gfx.height = nextH;

      [sceneryCanvas, fxCanvas].forEach((c) => {
        c.width = Math.floor(gfx.width * gfx.dpr);
        c.height = Math.floor(gfx.height * gfx.dpr);
      });

      sceneryCtx.setTransform(gfx.dpr, 0, 0, gfx.dpr, 0, 0);
      fxCtx.setTransform(gfx.dpr, 0, 0, gfx.dpr, 0, 0);

      const maxParticles = isMobile ? 45 : 85;
      const minParticles = isMobile ? 28 : 48;
      const targetCount = Math.min(maxParticles, Math.max(minParticles, Math.floor((gfx.width * gfx.height) / (isMobile ? 18000 : 14500))));
      if (gfx.particles.length === 0) {
        for (let i = 0; i < targetCount; i++) {
          gfx.particles.push(createParticle());
        }
      } else if (gfx.particles.length < targetCount) {
        while (gfx.particles.length < targetCount) {
          gfx.particles.push(createParticle());
        }
      } else if (gfx.particles.length > targetCount) {
        gfx.particles.length = targetCount;
      }

      initAmbientElements();
      RomanticPropsEngine.init(gfx.width, gfx.height);
    }

    function spawnLightWave(x, y, maxRadius, strength) {
      gfx.waves.push({
        x,
        y,
        radius: 8,
        maxRadius: maxRadius || Math.max(gfx.width, gfx.height) * 0.8,
        alpha: strength || 0.48,
        speed: 7.4,
        color: pickFestiveColor()
      });
    }

    function spawnPerspectiveRing(x, y, delayMs, index) {
      const spawn = () => {
        gfx.rings3D.push({
          x,
          y,
          radius: 12,
          maxRadius: Math.max(gfx.width, gfx.height) * (0.36 + index * 0.08),
          speed: 8.5 + index * 1.1,
          tilt: 0.34 + (index % 3) * 0.16,
          rot: (index * 0.55) + (Math.random() - 0.5) * 0.4,
          rotSpeed: (index % 2 === 0 ? 1 : -1) * 0.026,
          alpha: 0.9,
          lineWidth: 3.4 - Math.min(1.6, index * 0.25),
          color: CIRCUS_PALETTE[index % CIRCUS_PALETTE.length]
        });
      };

      if (delayMs > 0) setTimeout(spawn, delayMs);
      else spawn();
    }

    function spawnTrailParticle(x, y) {
      if (gfx.trail.length > 44) return;
      gfx.trail.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.55,
        vy: -0.25 - Math.random() * 0.45,
        size: 1.3 + Math.random() * 2.1,
        alpha: 0.72,
        life: 1,
        color: pickFestiveColor()
      });
    }

    function spawnStarExplosion(x, y, count, isDrop) {
      const maxSparks = isMobile ? 160 : 320;
      const requested = isMobile ? Math.round((count || 48) * 0.6) : (count || 56);
      const available = Math.max(0, maxSparks - gfx.sparks.length);
      const total = Math.min(requested, available);
      const pointChoices = [4, 6, 8, 5, 0];
      for (let i = 0; i < total; i++) {
        const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.42;
        const speed = (isDrop ? 3.2 : 1.8) + Math.random() * (isDrop ? 12.2 : 5.6);
        const points = pointChoices[Math.floor(Math.random() * pointChoices.length)];
        gfx.sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (isDrop ? 1.2 : 0.4),
          gravity: isDrop ? 0.085 + Math.random() * 0.065 : 0.04,
          drag: isDrop ? 0.972 : 0.96,
          size: points > 0 ? 3.2 + Math.random() * 4.2 : 1.4 + Math.random() * 2.4,
          life: 1,
          decay: isDrop ? 0.0075 + Math.random() * 0.01 : 0.012 + Math.random() * 0.014,
          color: isDrop && Math.random() < CONFIG.redDominance ? CIRCUS_PALETTE[i % 3] : (isDrop ? CIRCUS_PALETTE[i % CIRCUS_PALETTE.length] : pickFestiveColor()),
          points,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.14,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.16 + Math.random() * 0.18
        });
      }
    }

    function spawnFallingStars(cx, cy, count) {
      const maxSparks = isMobile ? 160 : 320;
      const requested = isMobile ? Math.round((count || 24) * 0.55) : (count || 28);
      const available = Math.max(0, maxSparks - gfx.sparks.length);
      const total = Math.min(requested, available);
      for (let i = 0; i < total; i++) {
        const spreadX = (Math.random() - 0.5) * (gfx.width * 0.42);
        const spreadY = (Math.random() - 0.5) * 80;
        const sx = cx + spreadX;
        const sy = cy + spreadY;
        const points = Math.random() < 0.5 ? 6 : 4;
        gfx.sparks.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: (Math.random() - 0.5) * 2.6,
          vy: 0.6 + Math.random() * 2.2,
          gravity: 0.07 + Math.random() * 0.06,
          drag: 0.985,
          size: 3.4 + Math.random() * 3.8,
          life: 1,
          decay: 0.0055 + Math.random() * 0.006,
          color: pickFestiveColor(),
          points,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.09,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.22 + Math.random() * 0.2
        });
      }
    }

    function spawnRocket(startX, targetY, angleBias) {
      const w = Math.max(1, gfx.width || window.innerWidth || 1);
      const h = Math.max(1, gfx.height || window.innerHeight || 1);
      const x = typeof startX === "number" ? startX : w * (0.12 + Math.random() * 0.76);
      const sideBias = typeof angleBias === "number" ? angleBias : (x < w * 0.5 ? 1 : -1) * (0.8 + Math.random() * 1.8);
      gfx.rockets.push({
        x,
        y: h + 18,
        vx: sideBias,
        vy: -(7.8 + Math.random() * 4.2),
        curve: (Math.random() - 0.5) * 0.1,
        targetY: targetY || h * (0.14 + Math.random() * 0.34),
        color: pickFestiveColor(),
        trail: [],
        smoke: []
      });
    }

    function spawnSecondarySalvo(count) {
      const w = Math.max(1, gfx.width || window.innerWidth || 1);
      const h = Math.max(1, gfx.height || window.innerHeight || 1);
      const total = Math.max(1, count || 3);
      for (let i = 0; i < total; i++) {
        const x = w * (0.12 + (0.76 / Math.max(1, total - 1)) * i);
        const angleBias = (x < w * 0.5 ? 1 : -1) * (1.2 + Math.random() * 2.2);
        const ty = h * (0.14 + Math.random() * 0.28);
        spawnRocket(x, ty, angleBias);
      }
    }

    function launchHeroRocket(flightDurationMs, targetDropMs) {
      const w = Math.max(1, gfx.width || window.innerWidth || 1);
      const h = Math.max(1, gfx.height || window.innerHeight || 1);
      const startX = w * (0.2 + Math.random() * 0.6);
      const targetX = w * (0.34 + Math.random() * 0.32);
      const targetY = h * (0.24 + Math.random() * 0.18);
      const safeFlightMs = Math.max(500, Number.isFinite(flightDurationMs) ? flightDurationMs : 1400);
      const safeTargetMs = Number.isFinite(targetDropMs) ? targetDropMs : safeFlightMs;
      gfx.heroRocket = {
        startX,
        startY: h + 24,
        ctrlX: (startX + targetX) * 0.5 + (startX < w * 0.5 ? 120 : -120),
        ctrlY: h * 0.62,
        targetX,
        targetY,
        x: startX,
        y: h + 24,
        vx: 0,
        vy: -5,
        flightDurationMs: safeFlightMs,
        targetDropMs: safeTargetMs,
        trail: []
      };
    }

    function beginImplosion(cx, cy) {
      const w = Math.max(1, gfx.width || window.innerWidth || 1);
      const h = Math.max(1, gfx.height || window.innerHeight || 1);
      const tx = Number.isFinite(cx) ? cx : w * 0.5;
      const ty = Number.isFinite(cy) ? cy : h * 0.35;
      CameraFollowRig.beginImplosion(tx, ty);
      for (let i = 0; i < gfx.particles.length; i++) {
        const p = gfx.particles[i];
        const dx = tx - p.x;
        const dy = ty - p.y;
        const dist = Math.max(30, Math.hypot(dx, dy));
        if (dist < 260) {
          p.vx += (dx / dist) * 1.8;
          p.vy += (dy / dist) * 1.8;
        }
      }
      spawnLightWave(tx, ty, 120, 0.45);
    }

    function detonateDrop(dropConfig) {
      const w = Math.max(1, gfx.width || window.innerWidth || 1);
      const h = Math.max(1, gfx.height || window.innerHeight || 1);
      const cx = gfx.heroRocket ? gfx.heroRocket.targetX : w * 0.5;
      const cy = gfx.heroRocket ? gfx.heroRocket.targetY : h * 0.34;
      const dirX = cx < w * 0.5 ? -1 : 1;
      const dirY = cy < h * 0.5 ? -1 : 1;

      gfx.heroRocket = null;
      const safeIntensity = Number.isFinite(dropConfig.intensity) ? dropConfig.intensity : 1;
      gfx.boost = 8.4 * safeIntensity * CONFIG.circusIntensity;

      CameraFollowRig.detonateImpact(dirX, dirY, safeIntensity);
      RomanticPropsEngine.impulseAll(cx, cy, 6.2 * safeIntensity);
      LyricTriggerPropsEngine.impulseAll(cx, cy, 6.2 * safeIntensity);

      spawnStarExplosion(cx, cy, 96, true);
      spawnFallingStars(cx, cy, 36);
      spawnLightWave(cx, cy, Math.max(w, h) * 0.98, 0.72);

      const ringCount = Math.round((dropConfig.rings || 5) * CONFIG.circusIntensity);
      for (let r = 0; r < ringCount; r++) {
        spawnPerspectiveRing(cx, cy, r * 65, r);
      }

      const chainDelays = [180, 380, 620];
      for (let b = 0; b < chainDelays.length; b++) {
        setTimeout(() => {
          const bx = w * (0.16 + Math.random() * 0.68);
          const by = h * (0.16 + Math.random() * 0.44);
          spawnStarExplosion(bx, by, 58, true);
          spawnFallingStars(bx, by, 20);
          spawnPerspectiveRing(bx, by, 0, b + 1);
          spawnLightWave(bx, by, w * 0.48, 0.36);
        }, chainDelays[b]);
      }

      const rocketCount = dropConfig.rockets || 4;
      spawnSecondarySalvo(Math.ceil(rocketCount * 0.6));
      setTimeout(() => {
        spawnSecondarySalvo(Math.ceil(rocketCount * 0.7));
      }, 380);
      setTimeout(() => {
        spawnSecondarySalvo(Math.max(2, Math.floor(rocketCount * 0.5)));
      }, 620);

      body.classList.add("is-drop");
      dropFlash.classList.remove("is-active");
      void dropFlash.offsetWidth;
      dropFlash.classList.add("is-active");

      clearTimeout(state.dropTimer);
      state.dropTimer = setTimeout(() => {
        body.classList.remove("is-drop");
      }, 1600);
    }

    function drawStarShape(ctx, x, y, r, points, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      const step = Math.PI / points;
      for (let i = 0; i < points * 2; i++) {
        const rad = i % 2 === 0 ? r * 1.95 : r * 0.44;
        const px = Math.cos(i * step) * rad;
        const py = Math.sin(i * step) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.restore();
    }

    function renderScenery(dtMs) {
      const w = gfx.width;
      const h = gfx.height;
      gfx.phase += dtMs * 0.001;
      sceneryCtx.clearRect(0, 0, w, h);

      const palette = getPalette();
      const scenario = state.currentScenario;

      if (scenario === "midnight-mirror-ocean") {
        const horizon = h * 0.72;
        const waterGrad = sceneryCtx.createLinearGradient(0, horizon, 0, h);
        waterGrad.addColorStop(0, `rgba(${palette[0]}, 0.18)`);
        waterGrad.addColorStop(1, "rgba(8, 2, 6, 0.76)");
        sceneryCtx.fillStyle = waterGrad;
        sceneryCtx.fillRect(0, horizon, w, h - horizon);

        sceneryCtx.beginPath();
        sceneryCtx.moveTo(0, horizon);
        sceneryCtx.lineTo(w, horizon);
        sceneryCtx.strokeStyle = `rgba(${palette[2]}, 0.3)`;
        sceneryCtx.lineWidth = 1.2;
        sceneryCtx.stroke();

        for (let i = 0; i < 18; i++) {
          const rx = ((i * 137) % w) + Math.sin(gfx.phase + i) * 16;
          const ry = horizon + 12 + ((i * 43) % (h - horizon - 20));
          const rw = 26 + (i % 5) * 18;
          sceneryCtx.fillStyle = `rgba(${palette[i % 3]}, ${0.1 + 0.07 * Math.sin(gfx.phase * 2 + i)})`;
          sceneryCtx.fillRect(rx - rw * 0.5, ry, rw, 1.5);
        }
      } else if (scenario === "velvet-twilight-lanterns") {
        for (let i = 0; i < gfx.lanterns.length; i++) {
          const l = gfx.lanterns[i];
          l.y += l.vy;
          l.sway += 0.018;
          const lx = l.x + Math.sin(l.sway) * 20;
          if (l.y < -40) {
            l.y = h + 30;
            l.x = Math.random() * w;
          }
          const grad = sceneryCtx.createRadialGradient(lx, l.y, 1, lx, l.y, l.size * 2.2);
          grad.addColorStop(0, `rgba(255, 224, 150, ${l.alpha})`);
          grad.addColorStop(0.5, `rgba(255, 42, 85, ${l.alpha * 0.55})`);
          grad.addColorStop(1, "transparent");
          sceneryCtx.fillStyle = grad;
          sceneryCtx.beginPath();
          sceneryCtx.arc(lx, l.y, l.size * 2.2, 0, Math.PI * 2);
          sceneryCtx.fill();
        }
      } else if (scenario === "aurora-glasshouse") {
        for (let band = 0; band < 3; band++) {
          sceneryCtx.beginPath();
          const baseY = h * (0.24 + band * 0.14);
          sceneryCtx.moveTo(0, baseY);
          for (let x = 0; x <= w; x += 48) {
            const y = baseY + Math.sin(x * 0.005 + gfx.phase * (0.7 + band * 0.2) + band) * 46;
            sceneryCtx.lineTo(x, y);
          }
          sceneryCtx.strokeStyle = `rgba(${palette[band]}, 0.18)`;
          sceneryCtx.lineWidth = 44;
          sceneryCtx.lineCap = "round";
          sceneryCtx.stroke();
        }
      } else if (scenario === "prism-rain-reflections") {
        for (let i = 0; i < gfx.rainStreaks.length; i++) {
          const r = gfx.rainStreaks[i];
          r.y += r.speed;
          if (r.y - r.len > h) {
            r.y = -20;
            r.x = Math.random() * w;
          }
          const grad = sceneryCtx.createLinearGradient(r.x, r.y - r.len, r.x, r.y);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(1, `rgba(${palette[r.colorIdx]}, ${r.alpha})`);
          sceneryCtx.strokeStyle = grad;
          sceneryCtx.lineWidth = 1.6;
          sceneryCtx.beginPath();
          sceneryCtx.moveTo(r.x, r.y - r.len);
          sceneryCtx.lineTo(r.x, r.y);
          sceneryCtx.stroke();
        }
      }

      sceneryCtx.save();
      sceneryCtx.translate(w * 0.5, h * 0.46);
      for (let g = 0; g < 2; g++) {
        sceneryCtx.save();
        sceneryCtx.rotate(gfx.phase * (g === 0 ? 0.14 : -0.1) + g * 0.8);
        sceneryCtx.beginPath();
        const rx = Math.min(w, h) * (0.28 + g * 0.11);
        const ry = rx * 0.42;
        sceneryCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        sceneryCtx.strokeStyle = `rgba(${palette[g]}, 0.12)`;
        sceneryCtx.lineWidth = 1.2;
        sceneryCtx.stroke();
        sceneryCtx.restore();
      }
      sceneryCtx.restore();
    }

    function renderFX(dtMs) {
      const w = gfx.width;
      const h = gfx.height;
      fxCtx.clearRect(0, 0, w, h);
      fxCtx.globalCompositeOperation = "lighter";

      const palette = getPalette();
      const speedFactor = 1.05 + gfx.boost;
      gfx.boost *= 0.94;
      if (gfx.boost < 0.01) gfx.boost = 0;

      const sceneEntry = REFLECTIONS_SCENES.find((s) => s.id === state.currentScenario);
      if (state.started && !state.paused && sceneEntry && sceneEntry.rockets) {
        gfx.rocketSpawnTimer += dtMs;
        if (gfx.rocketSpawnTimer > 1450) {
          gfx.rocketSpawnTimer = 0;
          spawnRocket();
        }
      }

      const particles = gfx.particles;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * speedFactor;
        p.y += p.vy * speedFactor;
        p.twinklePhase += p.twinkleSpeed;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        const a = p.alpha * twinkle;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fillStyle = `rgba(${palette[p.colorIdx]}, ${a})`;
        fxCtx.fill();
      }

      const maxDistSq = 122 * 122;
      fxCtx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / 122;
            fxCtx.beginPath();
            fxCtx.moveTo(p1.x, p1.y);
            fxCtx.lineTo(p2.x, p2.y);
            fxCtx.strokeStyle = `rgba(${palette[p1.colorIdx]}, ${ratio * 0.12})`;
            fxCtx.stroke();
          }
        }
      }

      RomanticPropsEngine.updateAndRender(fxCtx, w, h, dtMs);

      if (gfx.heroRocket) {
        const hr = gfx.heroRocket;
        const rawAudioMs = AudioSyncEngine.getRawTimeMs();
        const remainingMs = hr.targetDropMs - rawAudioMs;
        const rawT = 1 - remainingMs / Math.max(1, hr.flightDurationMs);
        const t = Number.isFinite(rawT) ? Math.max(0, Math.min(1, rawT)) : 0;
        const inv = 1 - t;
        const nx = inv * inv * hr.startX + 2 * inv * t * hr.ctrlX + t * t * hr.targetX;
        const ny = inv * inv * hr.startY + 2 * inv * t * hr.ctrlY + t * t * hr.targetY;
        if (Number.isFinite(nx) && Number.isFinite(ny)) {
          hr.vx = nx - hr.x;
          hr.vy = ny - hr.y;
          hr.x = nx;
          hr.y = ny;
        }

        hr.trail.push({ x: hr.x, y: hr.y, color: pickFestiveColor() });
        if (hr.trail.length > 28) hr.trail.shift();

        for (let i = 0; i < hr.trail.length; i++) {
          const pt = hr.trail[i];
          const ratio = i / hr.trail.length;
          fxCtx.beginPath();
          fxCtx.arc(pt.x, pt.y, 1.8 + ratio * 3.8, 0, Math.PI * 2);
          fxCtx.fillStyle = `rgba(${pt.color}, ${ratio * 0.85})`;
          fxCtx.fill();
        }

        drawStarShape(fxCtx, hr.x, hr.y, 6.2, 4, t * 8);
        fxCtx.fillStyle = "rgba(255, 255, 255, 0.98)";
        fxCtx.fill();

        CameraFollowRig.trackTarget(hr.x, hr.y, hr.vx, hr.vy, t);
      }

      for (let i = gfx.rockets.length - 1; i >= 0; i--) {
        const r = gfx.rockets[i];
        r.vx += r.curve;
        r.x += r.vx;
        r.y += r.vy;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 22) r.trail.shift();

        if (Math.random() < 0.65) {
          r.smoke.push({ x: r.x, y: r.y, size: 3 + Math.random() * 4, alpha: 0.35 });
        }

        for (let s = r.smoke.length - 1; s >= 0; s--) {
          const sm = r.smoke[s];
          sm.size += 0.25;
          sm.alpha -= 0.015;
          if (sm.alpha <= 0) {
            r.smoke.splice(s, 1);
            continue;
          }
          fxCtx.beginPath();
          fxCtx.arc(sm.x, sm.y, sm.size, 0, Math.PI * 2);
          fxCtx.fillStyle = `rgba(${r.color}, ${sm.alpha})`;
          fxCtx.fill();
        }

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = t / r.trail.length;
          fxCtx.beginPath();
          fxCtx.arc(pt.x, pt.y, 1.4 + ratio * 2.6, 0, Math.PI * 2);
          fxCtx.fillStyle = `rgba(${r.color}, ${ratio * 0.8})`;
          fxCtx.fill();
        }

        fxCtx.beginPath();
        fxCtx.arc(r.x, r.y, 3.6, 0, Math.PI * 2);
        fxCtx.fillStyle = "rgba(255, 255, 255, 0.96)";
        fxCtx.fill();

        if (r.y <= r.targetY) {
          spawnStarExplosion(r.x, r.y, 46, true);
          spawnFallingStars(r.x, r.y, 12);
          spawnPerspectiveRing(r.x, r.y, 0, i % 4);
          spawnLightWave(r.x, r.y, w * 0.3, 0.28);
          gfx.rockets.splice(i, 1);
        }
      }

      for (let i = gfx.rings3D.length - 1; i >= 0; i--) {
        const rg = gfx.rings3D[i];
        rg.radius += rg.speed;
        rg.speed *= 0.985;
        rg.rot += rg.rotSpeed;
        rg.alpha *= 0.965;
        if (rg.alpha <= 0.02 || rg.radius > rg.maxRadius) {
          gfx.rings3D.splice(i, 1);
          continue;
        }
        fxCtx.save();
        fxCtx.translate(rg.x, rg.y);
        fxCtx.rotate(rg.rot);
        fxCtx.beginPath();
        fxCtx.ellipse(0, 0, rg.radius, rg.radius * rg.tilt, 0, 0, Math.PI * 2);
        fxCtx.strokeStyle = `rgba(${rg.color}, ${rg.alpha})`;
        fxCtx.lineWidth = rg.lineWidth;
        fxCtx.stroke();
        fxCtx.restore();
      }

      for (let i = gfx.waves.length - 1; i >= 0; i--) {
        const wave = gfx.waves[i];
        wave.radius += wave.speed;
        wave.speed *= 0.992;
        wave.alpha *= 0.966;
        if (wave.alpha <= 0.008 || wave.radius > wave.maxRadius) {
          gfx.waves.splice(i, 1);
          continue;
        }
        fxCtx.beginPath();
        fxCtx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        fxCtx.strokeStyle = `rgba(${wave.color}, ${wave.alpha})`;
        fxCtx.lineWidth = 1.5;
        fxCtx.stroke();
      }

      for (let i = gfx.trail.length - 1; i >= 0; i--) {
        const t = gfx.trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.025;
        if (t.life <= 0) {
          gfx.trail.splice(i, 1);
          continue;
        }
        fxCtx.beginPath();
        fxCtx.arc(t.x, t.y, t.size * t.life, 0, Math.PI * 2);
        fxCtx.fillStyle = `rgba(${t.color}, ${t.alpha * t.life})`;
        fxCtx.fill();
      }

      const step = Math.max(0.2, Math.min(3, (dtMs || 16.67) / 16.67));
      for (let i = gfx.sparks.length - 1; i >= 0; i--) {
        const s = gfx.sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= Math.pow(s.drag || 0.96, step);
        s.vy = s.vy * Math.pow(s.drag || 0.96, step) + (s.gravity || 0.04) * step;
        s.x += s.vx * step;
        s.y += s.vy * step;
        s.rot += s.rotSpeed * step;
        s.twinklePhase = (s.twinklePhase || 0) + (s.twinkleSpeed || 0.14) * step;
        s.life -= s.decay * step;
        if (s.life <= 0 || s.y > h + 40) {
          gfx.sparks.splice(i, 1);
          continue;
        }

        const twinkle = 0.68 + 0.32 * Math.sin(s.twinklePhase);
        const alpha = Math.max(0, Math.min(1, s.life * twinkle));

        fxCtx.beginPath();
        fxCtx.moveTo(s.px, s.py);
        fxCtx.lineTo(s.x, s.y);
        fxCtx.strokeStyle = `rgba(${s.color}, ${alpha * 0.72})`;
        fxCtx.lineWidth = s.size * 0.52;
        fxCtx.stroke();

        if (s.points > 0) {
          drawStarShape(fxCtx, s.x, s.y, s.size * (0.55 + s.life * 0.75), s.points, s.rot);
          fxCtx.fillStyle = `rgba(${s.color}, ${alpha})`;
          fxCtx.fill();
        } else {
          fxCtx.beginPath();
          fxCtx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
          fxCtx.fillStyle = `rgba(${s.color}, ${alpha})`;
          fxCtx.fill();
        }
      }
      fxCtx.globalCompositeOperation = "source-over";
    }

    function boost(amount) {
      gfx.boost = Math.max(gfx.boost, amount);
    }

    function resetEffects() {
      gfx.heroRocket = null;
      gfx.rockets.length = 0;
      gfx.rings3D.length = 0;
      gfx.sparks.length = 0;
    }

    function render(dtMs) {
      renderScenery(dtMs);
      renderFX(dtMs);
    }

    return {
      resize,
      render,
      boost,
      resetEffects,
      spawnLightWave,
      spawnTrailParticle,
      spawnStarExplosion,
      spawnFallingStars,
      spawnRocket,
      spawnSecondarySalvo,
      launchHeroRocket,
      beginImplosion,
      detonateDrop
    };
  })();

  const SCENE_DIRECTOR = (() => {
    function applyScenario(sceneObj) {
      if (!sceneObj || sceneObj.id === state.currentScenario) return;
      state.currentScenario = sceneObj.id;
      body.dataset.scenario = sceneObj.id;

      editWipe.className = `edit-wipe ${sceneObj.transition || "wipe-diagonal"}`;
      void editWipe.offsetWidth;

      ParticleAndRocketEngine.boost(3.4);
      if (sceneObj.rockets) {
        ParticleAndRocketEngine.spawnRocket();
      }
    }

    function isDropWindow(rawAudioMs) {
      const safeRawMs = Number.isFinite(rawAudioMs) ? Math.max(0, rawAudioMs) : 0;
      const dropOffset = Number.isFinite(state.dropOffsetMs) ? state.dropOffsetMs : 0;
      for (let i = 0; i < MUSIC_DROPS.length; i++) {
        const detonationTimeMs = MUSIC_DROPS[i].time * 1000 + dropOffset;
        if (safeRawMs >= detonationTimeMs - 250 && safeRawMs <= detonationTimeMs + 2200) {
          return true;
        }
      }
      return false;
    }

    function update(rawAudioMs) {
      const safeRawMs = Number.isFinite(rawAudioMs) ? Math.max(0, rawAudioMs) : 0;
      const dropOffset = Number.isFinite(state.dropOffsetMs) ? state.dropOffsetMs : 0;
      const scenarioTimeSec = Math.max(0, (safeRawMs - dropOffset) / 1000);

      let target = REFLECTIONS_SCENES[0];
      for (let i = 0; i < REFLECTIONS_SCENES.length; i++) {
        if (scenarioTimeSec >= REFLECTIONS_SCENES[i].startSec) {
          target = REFLECTIONS_SCENES[i];
        } else {
          break;
        }
      }
      applyScenario(target);

      for (let i = 0; i < MUSIC_DROPS.length; i++) {
        const drop = MUSIC_DROPS[i];
        const configuredDropMs = drop.time * 1000;
        const detonationTimeMs = configuredDropMs + dropOffset;
        const flightDurationMs = Math.max(600, (drop.launchLeadSec || 1.4) * 1000);
        const launchTimeMs = detonationTimeMs - flightDurationMs;

        if (safeRawMs >= launchTimeMs && safeRawMs < detonationTimeMs && state.launchedDropIndex < i) {
          state.launchedDropIndex = i;
          ParticleAndRocketEngine.launchHeroRocket(flightDurationMs, detonationTimeMs);
        }

        if (safeRawMs >= detonationTimeMs - 450 && safeRawMs < detonationTimeMs && state.preSalvoDropIndex < i) {
          state.preSalvoDropIndex = i;
          ParticleAndRocketEngine.spawnSecondarySalvo(2);
        }

        if (safeRawMs >= detonationTimeMs - 120 && safeRawMs < detonationTimeMs && state.implodedDropIndex < i) {
          state.implodedDropIndex = i;
          ParticleAndRocketEngine.beginImplosion(window.innerWidth * 0.5, window.innerHeight * 0.34);
        }
      }

      let detonateIdx = -1;
      for (let i = 0; i < MUSIC_DROPS.length; i++) {
        const detonationTimeMs = MUSIC_DROPS[i].time * 1000 + dropOffset;
        if (safeRawMs >= detonationTimeMs) {
          detonateIdx = i;
        } else {
          break;
        }
      }
      if (detonateIdx !== state.detonatedDropIndex) {
        state.detonatedDropIndex = detonateIdx;
        if (detonateIdx >= 0) {
          const drop = MUSIC_DROPS[detonateIdx];
          const configuredDropMs = drop.time * 1000;
          const actualDetonationMs = configuredDropMs + dropOffset;
          state.launchedDropIndex = Math.max(state.launchedDropIndex, detonateIdx);
          state.preSalvoDropIndex = Math.max(state.preSalvoDropIndex, detonateIdx);
          console.debug({
            audioMs: Math.round(safeRawMs),
            configuredDropMs: Math.round(configuredDropMs),
            actualDetonationMs: Math.round(actualDetonationMs),
            deltaMs: Math.round(safeRawMs - actualDetonationMs)
          });
          ParticleAndRocketEngine.detonateDrop(drop);
          LyricKineticEngine.triggerPunch();
        }
      }
    }

    function reset() {
      state.preSalvoDropIndex = -1;
      state.implodedDropIndex = -1;
      state.launchedDropIndex = -1;
      state.detonatedDropIndex = -1;
      CameraFollowRig.release();
      ParticleAndRocketEngine.resetEffects();
      LyricTriggerPropsEngine.reset();
      applyScenario(REFLECTIONS_SCENES[0]);
    }

    return { update, reset, isDropWindow };
  })();

  const LyricKineticEngine = (() => {
    const ANIM_POOL = [
      "elastic-rise",
      "liquid-unblur",
      "split-mirror",
      "arc-orbit",
      "edit-punch",
      "drift-echo"
    ];
    let lastUsedAnim = "";

    function pickStyle(preferred) {
      if (preferred && preferred !== lastUsedAnim) {
        lastUsedAnim = preferred;
        return preferred;
      }
      const candidates = ANIM_POOL.filter((a) => a !== lastUsedAnim);
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      lastUsedAnim = chosen;
      return chosen;
    }

    function buildLyricElement(entry) {
      const line = document.createElement("div");
      const styleName = pickStyle(entry.style);
      line.className = `lyric-line lyric-style-${styleName}${entry.intensity >= 1.18 ? " is-drop-lyric" : ""}`;

      const words = entry.text.split(" ");
      const highlights = entry.highlights || {};

      words.forEach((word, idx) => {
        const cleanWord = word.toLowerCase().replace(/[^a-z']/g, "");
        const paletteKey = highlights[cleanWord];
        const span = document.createElement("span");
        span.className = `lyric-word${paletteKey ? " is-colored" : ""}`;
        span.style.setProperty("--wi", String(idx));
        span.style.setProperty("--word-dir", idx % 2 === 0 ? "-1" : "1");
        span.style.setProperty("--word-y", `${18 + (idx % 3) * 8}px`);
        span.style.setProperty("--word-rotate", `${idx % 2 === 0 ? -3 : 3}deg`);
        span.style.setProperty("--word-scale", paletteKey ? "1.08" : "1");

        if (paletteKey && WORD_PALETTES[paletteKey]) {
          span.style.setProperty("--word-color", WORD_PALETTES[paletteKey].color);
          span.style.setProperty("--word-glow", WORD_PALETTES[paletteKey].glow);
        }

        span.textContent = word;
        line.appendChild(span);
      });

      const ghost = document.createElement("div");
      ghost.className = "lyric-echo-ghost";
      ghost.setAttribute("aria-hidden", "true");
      ghost.textContent = entry.text;
      line.appendChild(ghost);

      if (styleName === "split-mirror") {
        const echo = document.createElement("div");
        echo.className = "lyric-echo";
        echo.textContent = entry.text;
        line.appendChild(echo);
      }

      return line;
    }

    function premount(index) {
      if (index < 0 || index >= REFLECTIONS_LYRICS.length) return;
      if (state.premountedIndex === index) return;

      if (state.premountedEl && state.premountedEl.parentNode) {
        state.premountedEl.parentNode.removeChild(state.premountedEl);
      }

      const el = buildLyricElement(REFLECTIONS_LYRICS[index]);
      el.classList.add("is-premounted");
      lyricsStage.appendChild(el);
      state.premountedIndex = index;
      state.premountedEl = el;
    }

    function showLyric(index) {
      const existing = lyricsStage.querySelectorAll(".lyric-line:not(.is-premounted)");
      existing.forEach((node) => {
        node.classList.add("is-leaving");
        setTimeout(() => {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 620);
      });

      if (index < 0 || index >= REFLECTIONS_LYRICS.length) return;

      if (state.premountedIndex === index && state.premountedEl) {
        const activeEl = state.premountedEl;
        state.premountedEl = null;
        state.premountedIndex = -1;
        activeEl.classList.remove("is-premounted");
      } else {
        const el = buildLyricElement(REFLECTIONS_LYRICS[index]);
        lyricsStage.appendChild(el);
      }
    }

    function syncDropKineticClass(inDropWindow) {
      const activeLines = lyricsStage.querySelectorAll(".lyric-line:not(.is-premounted)");
      activeLines.forEach((node) => {
        node.classList.toggle("drop-kinetic", inDropWindow);
      });
    }

    function triggerPunch() {
      const activeLines = lyricsStage.querySelectorAll(".lyric-line:not(.is-premounted)");
      activeLines.forEach((node) => {
        node.classList.add("drop-kinetic");
        node.classList.remove("is-punching");
        void node.offsetWidth;
        node.classList.add("is-punching");
        setTimeout(() => {
          node.classList.remove("is-punching");
        }, 560);
      });
    }

    function update(lyricTimeSec, rawAudioMs) {
      if (!state.started) return;

      let foundIndex = -1;
      for (let i = 0; i < REFLECTIONS_LYRICS.length; i++) {
        const entry = REFLECTIONS_LYRICS[i];
        const entryTime = entry.time + (entry.offsetMs || 0) / 1000;
        if (lyricTimeSec >= entryTime) {
          foundIndex = i;
        } else {
          break;
        }
      }

      const nextIndex = foundIndex + 1;
      if (nextIndex < REFLECTIONS_LYRICS.length) {
        const nextEntry = REFLECTIONS_LYRICS[nextIndex];
        const nextTime = nextEntry.time + (nextEntry.offsetMs || 0) / 1000;
        const leadSec = CONFIG.premountLeadMs / 1000;
        if (lyricTimeSec >= nextTime - leadSec && lyricTimeSec < nextTime) {
          premount(nextIndex);
        }
      }

      if (foundIndex !== state.activeLyricIndex) {
        state.activeLyricIndex = foundIndex;
        showLyric(foundIndex);
        if (foundIndex >= 0) {
          LyricTriggerPropsEngine.triggerFromText(REFLECTIONS_LYRICS[foundIndex].text);
        }
      }

      syncDropKineticClass(SCENE_DIRECTOR.isDropWindow(rawAudioMs));
    }

    function reset() {
      state.activeLyricIndex = -1;
      state.premountedIndex = -1;
      state.premountedEl = null;
      lyricsStage.innerHTML = "";
    }

    return { update, reset, triggerPunch };
  })();

  const StoryController = (() => {
    function buildAnimatedTextHTML(text, animation, accentWord) {
      const cleanAccent = accentWord ? accentWord.toLowerCase() : "";
      if (animation === "stagger-letters" || animation === "typewriter-glow") {
        const words = text.split(" ");
        let charCounter = 0;
        return words
          .map((word) => {
            const isAccent = cleanAccent && word.toLowerCase().includes(cleanAccent);
            const chars = Array.from(word)
              .map((ch) => {
                const token = `<span class="scene-token" style="--i:${charCounter}">${escapeHTML(ch)}</span>`;
                charCounter++;
                return token;
              })
              .join("");
            charCounter++;
            return isAccent
              ? `<span class="accent-word">${chars}</span>`
              : `<span style="display:inline-block;white-space:nowrap">${chars}</span>`;
          })
          .join(" ");
      }

      const words = text.split(" ");
      return words
        .map((word, idx) => {
          const isAccent = cleanAccent && word.toLowerCase().includes(cleanAccent);
          const inner = `<span class="scene-token" style="--i:${idx}">${escapeHTML(word)}</span>`;
          return isAccent ? `<span class="accent-word">${inner}</span>` : inner;
        })
        .join(" ");
    }

    function createBeatNode(beat) {
      const node = document.createElement("div");
      node.className = `scene-node anim-${beat.animation || "blur-bloom"}`;
      const effectiveDuration = computeBeatDuration(beat);

      if (beat.type === "words" && Array.isArray(beat.content)) {
        const wordEl = document.createElement("div");
        wordEl.className = "scene-text-words";
        const words = beat.content;
        const stepMs = Math.max(1000, Math.floor((effectiveDuration / state.speedMultiplier) / words.length));
        let wordIdx = 0;

        const showWord = (idx) => {
          const currentWord = words[idx];
          const isAccent = beat.accentWord && currentWord.toLowerCase().includes(beat.accentWord.toLowerCase());
          wordEl.innerHTML = isAccent
            ? `<span class="scene-word-step accent-word anim-parallax-zoom">${escapeHTML(currentWord)}</span>`
            : `<span class="scene-word-step anim-parallax-zoom">${escapeHTML(currentWord)}</span>`;
        };

        showWord(0);
        clearInterval(state.wordCycleTimer);
        state.wordCycleTimer = setInterval(() => {
          if (state.paused) return;
          wordIdx++;
          if (wordIdx < words.length) {
            showWord(wordIdx);
          } else {
            clearInterval(state.wordCycleTimer);
          }
        }, stepMs);

        node.appendChild(wordEl);
        return node;
      }

      if (beat.type === "split" && Array.isArray(beat.content)) {
        const wrap = document.createElement("div");
        wrap.className = "scene-split-wrap";
        beat.content.forEach((lineText, idx) => {
          const line = document.createElement("p");
          line.className = "scene-split-line";
          line.style.setProperty("--i", String(idx));
          line.innerHTML = buildAnimatedTextHTML(lineText, "blur-bloom", beat.accentWord);
          wrap.appendChild(line);
        });
        node.appendChild(wrap);
        return node;
      }

      if (beat.type === "final" && typeof beat.content === "object") {
        const wrap = document.createElement("div");
        wrap.className = "scene-final-wrap";

        const title = document.createElement("h2");
        title.className = "scene-final-title";
        title.innerHTML = buildAnimatedTextHTML(beat.content.title, "blur-bloom", beat.accentWord);

        const sub = document.createElement("p");
        sub.className = "scene-final-sub";
        sub.textContent = beat.content.subtitle;

        const replayBtn = document.createElement("button");
        replayBtn.type = "button";
        replayBtn.className = "btn-replay";
        replayBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="1 4 1 10 7 10"></polyline>
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
          </svg>
          <span>${escapeHTML(CONFIG.replayLabel)}</span>
        `;
        replayBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          replay();
        });

        wrap.appendChild(title);
        wrap.appendChild(sub);
        wrap.appendChild(replayBtn);
        node.appendChild(wrap);
        return node;
      }

      const typeClassMap = {
        phrase: "scene-text-phrase",
        statement: "scene-text-statement",
        quote: "scene-text-quote"
      };
      const textClass = typeClassMap[beat.type] || "scene-text-phrase";

      if (beat.animation === "mirror-reveal") {
        const primary = document.createElement("p");
        primary.className = `${textClass} mirror-primary`;
        primary.innerHTML = buildAnimatedTextHTML(String(beat.content), "blur-bloom", beat.accentWord);

        const reflection = document.createElement("p");
        reflection.className = `${textClass} mirror-reflection`;
        reflection.setAttribute("aria-hidden", "true");
        reflection.innerHTML = buildAnimatedTextHTML(String(beat.content), "blur-bloom", beat.accentWord);

        node.appendChild(primary);
        node.appendChild(reflection);
        return node;
      }

      const textEl = document.createElement("p");
      textEl.className = textClass;
      textEl.innerHTML = buildAnimatedTextHTML(String(beat.content), beat.animation, beat.accentWord);
      node.appendChild(textEl);
      return node;
    }

    function updateProgressUI() {
      const segments = sceneSegmentsEl.children;
      for (let i = 0; i < segments.length; i++) {
        segments[i].classList.toggle("is-done", i < state.currentBeatIndex);
        segments[i].classList.toggle("is-active", i === state.currentBeatIndex);
      }
      counterCurrent.textContent = String(state.currentBeatIndex + 1).padStart(2, "0");
    }

    function goTo(index) {
      if (index < 0 || index >= LOVE_STORY_BEATS.length || state.isTransitioning) return;

      state.isTransitioning = true;
      clearInterval(state.wordCycleTimer);
      state.currentBeatIndex = index;
      state.beatElapsedMs = 0;

      const beat = LOVE_STORY_BEATS[index];
      state.mood = beat.mood || "calm";
      body.dataset.mood = state.mood;
      ParticleAndRocketEngine.boost(2.8);
      ParticleAndRocketEngine.spawnLightWave(window.innerWidth * 0.5, window.innerHeight * 0.5, window.innerWidth * 0.6, 0.22);
      updateProgressUI();

      const oldNodes = Array.from(sceneContainer.children);
      oldNodes.forEach((n) => n.classList.add("is-exiting"));

      setTimeout(() => {
        sceneContainer.innerHTML = "";
        const newNode = createBeatNode(beat);
        sceneContainer.appendChild(newNode);
        state.isTransitioning = false;
      }, oldNodes.length ? CONFIG.sceneExitDelayMs : 0);
    }

    function next() {
      if (!state.started || state.isTransitioning) return;
      if (state.currentBeatIndex < LOVE_STORY_BEATS.length - 1) {
        goTo(state.currentBeatIndex + 1);
      }
    }

    function prev() {
      if (!state.started || state.isTransitioning) return;
      if (state.currentBeatIndex > 0) {
        goTo(state.currentBeatIndex - 1);
      }
    }

    function replay() {
      state.paused = false;
      body.classList.remove("is-paused");
      LyricKineticEngine.reset();
      SCENE_DIRECTOR.reset();
      AudioSyncEngine.reset();
      goTo(0);
    }

    function initSegments() {
      sceneSegmentsEl.innerHTML = "";
      LOVE_STORY_BEATS.forEach((_, idx) => {
        const seg = document.createElement("div");
        seg.className = "scene-seg";
        seg.dataset.index = String(idx);
        sceneSegmentsEl.appendChild(seg);
      });
      counterTotal.textContent = String(LOVE_STORY_BEATS.length).padStart(2, "0");
    }

    return {
      goTo,
      next,
      prev,
      replay,
      initSegments
    };
  })();

  function toggleMute() {
    state.muted = !state.muted;
    body.classList.toggle("is-muted", state.muted);
    AudioSyncEngine.setMuted(state.muted);
    showToast(state.muted ? "Áudio silenciado" : "Áudio ativado");
  }

  function togglePause() {
    if (!state.started) return;
    state.paused = !state.paused;
    body.classList.toggle("is-paused", state.paused);
    AudioSyncEngine.setPaused(state.paused);
    showToast(state.paused ? "Pausado" : "Continuando");
  }

  function cycleSpeed() {
    const speeds = [1, 0.75, 1.25];
    const nextIdx = (speeds.indexOf(state.speedMultiplier) + 1) % speeds.length;
    state.speedMultiplier = speeds[nextIdx];
    speedLabel.textContent = state.speedMultiplier.toFixed(2).replace(/0$/, "") + "×";
    showToast(`Ritmo ${speedLabel.textContent}`);
  }

  function toggleAutoAdvance() {
    state.autoAdvance = !state.autoAdvance;
    btnAuto.classList.toggle("is-off", !state.autoAdvance);
    autoLabel.textContent = state.autoAdvance ? "AUTO" : "MANUAL";
    showToast(state.autoAdvance ? "Avanço automático" : "Avanço manual");
  }

  function formatOffset(ms) {
    return `${ms >= 0 ? "+" : ""}${ms}ms`;
  }

  function adjustSyncOffset(deltaMs) {
    state.dropOffsetMs += deltaMs;
    syncOffsetValue.textContent = formatOffset(state.dropOffsetMs);
    showToast(`Drops ${formatOffset(state.dropOffsetMs)}`);
  }

  function resetIdleTimer() {
    body.classList.remove("is-idle");
    clearTimeout(state.idleTimer);
    if (!state.started) return;
    state.idleTimer = setTimeout(() => {
      body.classList.add("is-idle");
    }, CONFIG.idleHideDelayMs);
  }

  function updateParallax(clientX, clientY) {
    const nx = (clientX / window.innerWidth - 0.5) * 2;
    const ny = (clientY / window.innerHeight - 0.5) * 2;
    document.documentElement.style.setProperty("--px", `${(nx * -16).toFixed(2)}px`);
    document.documentElement.style.setProperty("--py", `${(ny * -12).toFixed(2)}px`);
  }

  function startExperience(clientX, clientY) {
    if (state.started) return;
    state.started = true;

    const x = typeof clientX === "number" ? clientX : window.innerWidth * 0.5;
    const y = typeof clientY === "number" ? clientY : window.innerHeight * 0.5;
    document.documentElement.style.setProperty("--click-x", `${(x / window.innerWidth) * 100}%`);
    document.documentElement.style.setProperty("--click-y", `${(y / window.innerHeight) * 100}%`);

    transitionRipple.style.left = `${x}px`;
    transitionRipple.style.top = `${y}px`;
    transitionRipple.classList.add("is-active");
    transitionFlash.classList.add("is-active");

    ParticleAndRocketEngine.boost(5.8);
    ParticleAndRocketEngine.spawnLightWave(x, y, Math.max(window.innerWidth, window.innerHeight) * 0.95, 0.58);
    ParticleAndRocketEngine.spawnStarExplosion(x, y, 42, true);
    AudioSyncEngine.unlockAndPlay();

    entryGate.classList.add("is-hidden");
    body.classList.remove("is-entry");
    body.classList.add("is-playing");

    resetIdleTimer();
    setTimeout(() => {
      StoryController.goTo(0);
    }, 460);
  }

  function mainLoop(now) {
    const dt = Math.min(100, Math.max(0, now - state.lastFrameTime));
    state.lastFrameTime = now;

    if (state.hitStopMs > 0) {
      state.hitStopMs = Math.max(0, state.hitStopMs - dt);
      CameraFollowRig.update(dt);
      ParticleAndRocketEngine.render(0);
      requestAnimationFrame(mainLoop);
      return;
    }

    if (state.started && !state.paused) {
      AudioSyncEngine.tickClock(dt);
      const rawAudioMs = AudioSyncEngine.getRawTimeMs();
      const lyricTimeSec = AudioSyncEngine.getLyricTimeSec();

      SCENE_DIRECTOR.update(rawAudioMs);
      LyricKineticEngine.update(lyricTimeSec, rawAudioMs);

      const currentBeat = LOVE_STORY_BEATS[state.currentBeatIndex];
      const isFinal = currentBeat.type === "final";
      if (!state.isTransitioning && !isFinal) {
        const effectiveDuration = Math.max(1000, computeBeatDuration(currentBeat) / Math.max(0.25, state.speedMultiplier));
        state.beatElapsedMs += dt;
        const progress = Math.max(0, Math.min(1, state.beatElapsedMs / effectiveDuration));
        sceneTimerFill.style.transform = `scaleX(${progress.toFixed(4)})`;

        if (state.autoAdvance && state.beatElapsedMs >= effectiveDuration) {
          StoryController.next();
        }
      } else if (isFinal) {
        sceneTimerFill.style.transform = "scaleX(1)";
      }
    }

    CameraFollowRig.update(dt);
    ParticleAndRocketEngine.render(dt);
    LyricTriggerPropsEngine.update(dt);
    requestAnimationFrame(mainLoop);
  }

  function bindEvents() {
    window.addEventListener("resize", ParticleAndRocketEngine.resize);

    entryGate.addEventListener("click", (e) => {
      startExperience(e.clientX, e.clientY);
    });

    entryGate.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startExperience(window.innerWidth * 0.5, window.innerHeight * 0.5);
      }
    });

    app.addEventListener("click", (e) => {
      if (!state.started) return;
      if (e.target.closest("#hud-controls") || e.target.closest("#sync-panel") || e.target.closest(".btn-replay")) return;
      ParticleAndRocketEngine.spawnLightWave(e.clientX, e.clientY, 280, 0.3);
      ParticleAndRocketEngine.spawnStarExplosion(e.clientX, e.clientY, 22, false);
      StoryController.next();
    });

    window.addEventListener("pointermove", (e) => {
      updateParallax(e.clientX, e.clientY);
      ParticleAndRocketEngine.spawnTrailParticle(e.clientX, e.clientY);
      resetIdleTimer();
    }, { passive: true });

    window.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches[0]) {
        const t = e.touches[0];
        ParticleAndRocketEngine.spawnTrailParticle(t.clientX, t.clientY);
        resetIdleTimer();
      }
    }, { passive: true });

    window.addEventListener("deviceorientation", (e) => {
      if (typeof e.gamma === "number" && typeof e.beta === "number") {
        const nx = Math.max(-1, Math.min(1, e.gamma / 30));
        const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
        document.documentElement.style.setProperty("--px", `${(nx * -14).toFixed(2)}px`);
        document.documentElement.style.setProperty("--py", `${(ny * -10).toFixed(2)}px`);
      }
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      if (!state.started) return;
      resetIdleTimer();
      if (e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        StoryController.next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        StoryController.prev();
      } else if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        togglePause();
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMute();
      } else if (e.key === "[") {
        e.preventDefault();
        adjustSyncOffset(-250);
      } else if (e.key === "]") {
        e.preventDefault();
        adjustSyncOffset(250);
      }
    });

    btnPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      StoryController.prev();
    });

    btnNext.addEventListener("click", (e) => {
      e.stopPropagation();
      StoryController.next();
    });

    btnPlayPause.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePause();
    });

    btnMute.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMute();
    });

    btnSpeed.addEventListener("click", (e) => {
      e.stopPropagation();
      cycleSpeed();
    });

    btnAuto.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleAutoAdvance();
    });

    btnSyncToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      syncPanel.classList.toggle("is-open");
    });

    btnSyncMinus.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustSyncOffset(-250);
    });

    btnSyncPlus.addEventListener("click", (e) => {
      e.stopPropagation();
      adjustSyncOffset(250);
    });
  }

  entrySubtitle.textContent = CONFIG.entrySubtitle;
  entryTitle.textContent = CONFIG.entryTitle;
  entryHint.textContent = CONFIG.entryHint;
  syncOffsetValue.textContent = formatOffset(state.dropOffsetMs);

  StoryController.initSegments();
  AudioSyncEngine.init();
  ParticleAndRocketEngine.resize();
  bindEvents();
  requestAnimationFrame(mainLoop);
})();
