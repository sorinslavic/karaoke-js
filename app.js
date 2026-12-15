// Karaoke JS - player configurabil pe mai multe trackuri de voce.
// Editeaza CONFIG: adauga trackuri (coloanele se genereaza automat),
// schimba culorile, versurile si duratele.

const CONFIG = {
  // Secunde de pregatire inainte sa inceapa (numaratoare inversa).
  prepSeconds: 5,

  // Durata implicita a fiecarui rand/vers, in secunde.
  // Poate fi suprascrisa pe un singur rand cu: seconds: 3.5
  defaultLineSeconds: 2.2,

  // Trackurile de voce. Fiecare track = o coloana verticala.
  tracks: [
    { id: "baieti", name: "BĂIEȚI", color: "#50afff" },
    { id: "fete", name: "FETE", color: "#ff6eaf" },
    // { id: "toti", name: "TOȚI", color: "#ffd75e" }, // al treilea track
  ],

  // Randurile sunt interclasate: fiecare rand este un moment,
  // cu cate un vers per track. null = pauza pentru trackul acela.
  rows: [
    // Intro: doar baietii, de doua ori
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },

    // Strofa 1
    { baieti: "Domn, domn să-nălțăm", fete: "Am plecat să colindăm" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Când boierii nu-s acasă", fete: "Când boierii nu-s acasă" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Când boierii nu-s acasă", fete: "Când boierii nu-s acasă" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    // Pauza intre strofe: doar baietii
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },

    // Strofa 2
    { baieti: "Domn, domn să-nălțăm", fete: "C-au plecat la vânătoare" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Să vâneze căprioare", fete: "Să vâneze căprioare" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Să vâneze căprioare", fete: "Să vâneze căprioare" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },

    // Strofa 3
    { baieti: "Domn, domn să-nălțăm", fete: "Căprioare n-au vânat" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Și-au vânat un iepuraș", fete: "Și-au vânat un iepuraș" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Și-au vânat un iepuraș", fete: "Și-au vânat un iepuraș" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },

    // Strofa 4
    { baieti: "Domn, domn să-nălțăm", fete: "Să facă din blana lui" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Veșmânt frumos Domnului", fete: "Veșmânt frumos Domnului" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Veșmânt frumos Domnului", fete: "Veșmânt frumos Domnului" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },
  ],
};

// ---------- Player (nu trebuie sa editezi mai jos) ----------

const stage = document.getElementById("stage");
const countdownEl = document.getElementById("countdown");
const playBtn = document.getElementById("btn-play");
const restartBtn = document.getElementById("btn-restart");
const fullscreenBtn = document.getElementById("btn-fullscreen");
const lineSlider = document.getElementById("line-seconds");
const lineLabel = document.getElementById("line-label");
const prepSlider = document.getElementById("prep");
const prepLabel = document.getElementById("prep-label");
const totalLabel = document.getElementById("total-label");

let state = "idle"; // idle | prep | playing | paused | done
let rafId = null;
let startedAt = 0;      // performance.now() la pornire, ajustat la pauza
let pausedElapsed = 0;  // secunde scurse cand am pus pauza
let columns = [];       // { track, trackEl, rowEls }

function rowSeconds(row) {
  return row.seconds ?? Number(lineSlider.value);
}
function totalSeconds() {
  return Number(prepSlider.value) +
    CONFIG.rows.reduce((sum, row) => sum + rowSeconds(row), 0);
}
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.round(s % 60);
  return m + ":" + String(sec).padStart(2, "0");
}
function updateLabels() {
  lineLabel.textContent = Number(lineSlider.value).toFixed(1);
  prepLabel.textContent = prepSlider.value;
  totalLabel.textContent = formatTime(totalSeconds());
}

// Genereaza coloanele din CONFIG.tracks si injecteaza versurile.
function buildColumns() {
  stage.innerHTML = "";
  columns = CONFIG.tracks.map((track) => {
    const section = document.createElement("section");
    section.className = "column";
    section.style.setProperty("--track-color", track.color);
    section.setAttribute("aria-label", track.name);

    const title = document.createElement("h2");
    title.textContent = track.name;

    const viewport = document.createElement("div");
    viewport.className = "viewport";
    const trackEl = document.createElement("div");
    trackEl.className = "track";

    const rowEls = CONFIG.rows.map((row) => {
      const el = document.createElement("div");
      el.className = "row";
      const text = row[track.id];
      el.textContent = text ?? "—";
      if (!text) el.classList.add("rest");
      const fill = document.createElement("div");
      fill.className = "fill";
      el.appendChild(fill);
      trackEl.appendChild(el);
      return el;
    });

    viewport.appendChild(trackEl);
    section.append(title, viewport);
    stage.appendChild(section);
    return { track, viewport, trackEl, rowEls };
  });
}

function render(elapsed) {
  const prep = Number(prepSlider.value);
  if (elapsed < prep) {
    const remain = Math.ceil(prep - elapsed);
    countdownEl.textContent = "● ".repeat(remain).trim();
    positionRows(-1, 0);
    return;
  }
  countdownEl.textContent = "";
  let t = elapsed - prep;
  let idx = CONFIG.rows.length - 1;
  let progress = 1;
  for (let i = 0; i < CONFIG.rows.length; i++) {
    const dur = rowSeconds(CONFIG.rows[i]);
    if (t < dur) { idx = i; progress = t / dur; break; }
    t -= dur;
  }
  positionRows(idx, progress);
}

function positionRows(idx, progress) {
  for (const col of columns) {
    const viewportH = col.viewport.clientHeight;
    const rowH = col.rowEls[0]?.offsetHeight || 110;
    // Derulare lina in sus, ca la creditele de film:
    // randul curent sta in centru si urca treptat spre urmatorul.
    const smooth = progress * progress * (3 - 2 * progress);
    const scroll = idx + smooth * 0.85;
    const offset = viewportH / 2 - rowH / 2 - scroll * rowH;
    col.trackEl.style.transform = `translateY(${offset}px)`;

    col.rowEls.forEach((el, i) => {
      el.classList.toggle("current", i === idx);
      el.classList.toggle("sung", i < idx);
      const fill = el.querySelector(".fill");
      fill.style.width = i === idx ? `${progress * 100}%` : "0%";
    });
  }
}

function tick(now) {
  const elapsed = (now - startedAt) / 1000;
  if (elapsed >= totalSeconds()) {
    render(totalSeconds());
    stop("done");
    countdownEl.textContent = "🎄 La mulți ani!";
    return;
  }
  render(elapsed);
  rafId = requestAnimationFrame(tick);
}

function play() {
  if (state === "paused") {
    startedAt = performance.now() - pausedElapsed * 1000;
  } else {
    buildColumns();
    startedAt = performance.now();
  }
  state = "playing";
  playBtn.textContent = "⏸ Pauză";
  rafId = requestAnimationFrame(tick);
}
function pause() {
  pausedElapsed = (performance.now() - startedAt) / 1000;
  state = "paused";
  playBtn.textContent = "▶ Continuă";
  cancelAnimationFrame(rafId);
}
function stop(nextState) {
  state = nextState;
  playBtn.textContent = "▶ Pornește";
  cancelAnimationFrame(rafId);
}
function restart() {
  stop("idle");
  countdownEl.textContent = "";
  buildColumns();
  render(0);
}

playBtn.addEventListener("click", () => {
  if (state === "playing") pause(); else play();
});
restartBtn.addEventListener("click", restart);
fullscreenBtn.addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
});
lineSlider.addEventListener("input", updateLabels);
prepSlider.addEventListener("input", updateLabels);
window.addEventListener("resize", () => {
  if (state === "idle" || state === "done") render(state === "done" ? totalSeconds() : 0);
});

lineSlider.value = CONFIG.defaultLineSeconds;
prepSlider.value = CONFIG.prepSeconds;
updateLabels();
buildColumns();
render(0);
