import { lessons, getLesson } from "./lessons/index.js";
import { load, save, reset, backup, restore } from "./storage.js";

let s = load(),
  lesson;
const $ = (id) => document.getElementById(id),
  root = $("lesson");
const esc = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );

function ensureClassState(id) {
  if (!s.classes) s.classes = {};
  if (!s.classes[id]) s.classes[id] = { answers: {}, completed: false };
  if (!s.classes[id].answers) s.classes[id].answers = {};
}

function renderTabs() {
  const tabsContainer = document.querySelector(".tabs");
  if (!tabsContainer) return;
  tabsContainer.innerHTML = lessons
    .map(
      (l) =>
        `<button type="button" data-id="${l.id}" class="${
          l.id === lesson.id ? "active" : ""
        }">${esc(l.id)}</button>`,
    )
    .join("");
  tabsContainer.querySelectorAll("button").forEach((b) => {
    b.onclick = () => {
      s.active = b.dataset.id;
      save(s);
      render();
    };
  });
}

function renderIllustration(sec) {
  const ill = sec.illustration;
  const fallbackArt = `${sec.icon || "✨"} 👗 📐`;
  const art = ill?.art || fallbackArt;
  const caption = ill?.caption || sec.intro || "";
  const tag = ill?.tag || `ESCENA · ${sec.title.toUpperCase()}`;
  return `<figure class="book-scene">
    <div class="scene-badge">${esc(tag)}</div>
    <div class="scene-art" aria-hidden="true">${esc(art)}</div>
    <figcaption class="scene-caption">${esc(caption)}</figcaption>
  </figure>`;
}

function renderCards(cards) {
  if (!Array.isArray(cards) || !cards.length) return "";
  return `<div class="art-banner">${cards
    .map(
      (c) =>
        `<div class="art-card">
          <div class="art-visual">${esc(c.visual || "✨")}</div>
          <div class="art-caption">${esc(c.title || "")}</div>
          ${c.desc ? `<div class="art-sub">${esc(c.desc)}</div>` : ""}
        </div>`,
    )
    .join("")}</div>`;
}

function renderStory(story) {
  if (!Array.isArray(story) || !story.length) return "";
  const [title, text, icons] = story;
  return `<article class="story">
    <small>📖 CUENTO ILUSTRADO DEL ATELIER</small>
    <h3>${esc(title || "")}</h3>
    <p>${esc(text || "")}</p>
    <div class="story-strip">${esc(icons || "✂️ 👗 🎨 ✨")}</div>
  </article>`;
}

function textStats(val) {
  const clean = String(val || "").trim();
  if (!clean) return "0 palabras · 0 oraciones";
  const words = clean.split(/\s+/).filter(Boolean).length;
  const sentences = clean
    .split(/[.!?]+/)
    .map((x) => x.trim())
    .filter(Boolean).length;
  return `${words} palabras · ${sentences} ${sentences === 1 ? "oración" : "oraciones"}`;
}

function field(q) {
  let [id, label, type, opts] = q,
    v = s.classes[lesson.id].answers[id] || "";
  if (type === "note")
    return `<div class="drawing">🎨 <strong>Actividad ilustrada:</strong> ${esc(label)} <span>Haz el dibujo en tu cuaderno o tableta y adjunta una foto al compartirlo.</span></div>`;
  let el =
    type === "area" || type === "tall"
      ? `<textarea class="answer ${type}" data-id="${id}" placeholder="Escribe tu respuesta aquí...">${esc(v)}</textarea>${
          type === "tall"
            ? `<div class="writing-meter" data-meter="${id}">${esc(textStats(v))}</div>`
            : ""
        }`
      : type === "select"
        ? `<select class="answer" data-id="${id}"><option value="">Selecciona una opción...</option>${opts
            .map(
              (o) => `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`,
            )
            .join("")}</select>`
        : `<input class="answer" data-id="${id}" value="${esc(v)}" placeholder="Escribe aquí...">`;
  return `<div class="q"><label>${esc(label)}</label>${el}</div>`;
}

function updatePrintMeta() {
  $("printMeta").textContent = `Estudiante: ${
    s.name || "____________________"
  }  Fecha: ${s.date || lesson.date}  Programa: 5P-2027 · ${lesson.id}`;
}

function renderNavCounts() {
  const ans = s.classes[lesson.id].answers || {};
  $("nav").innerHTML = lesson.sections
    .map((x) => {
      const qs = x.acts.flatMap((a) => a[2]).filter((q) => q[2] !== "note");
      const done = qs.filter((q) => String(ans[q[0]] || "").trim()).length;
      const badge = qs.length
        ? ` <span class="nav-pill">${done}/${qs.length}</span>`
        : "";
      return `<a href="#${x.id}">${x.icon} ${esc(x.title)}${badge}</a>`;
    })
    .join("");
}

function render() {
  lesson = getLesson(s.active);
  ensureClassState(lesson.id);

  $("code").textContent = "5P-2027-" + lesson.id;
  $("title").textContent = lesson.title;
  $("subtitle").textContent = lesson.subtitle;
  $("name").value = s.name;
  $("date").value = s.date || lesson.date;
  updatePrintMeta();

  renderTabs();
  if ($("family")) $("family").hidden = lesson.id !== "C001";
  renderNavCounts();

  root.innerHTML = lesson.sections
    .map(
      (sec) =>
        `<section class="section ${sec.theme || ""}" id="${sec.id}">
          <div class="head">
            <span class="icon">${sec.icon}</span>
            <div>
              <h2>${esc(sec.title)}</h2>
              <small>⏱️ ${sec.min} minutos sugeridos</small>
            </div>
          </div>
          ${renderIllustration(sec)}
          ${renderCards(sec.cards)}
          ${renderStory(sec.story)}
          ${sec.acts
            .map(
              (a, idx) =>
                `<div class="activity">
                  <h3>${esc(a[0])}</h3>
                  ${a[1] ? `<p>${esc(a[1])}</p>` : ""}
                  ${
                    a[3]
                      ? `<details class="hint-box">
                          <summary>💡 Pista del Atelier (intenta primero y ábrela si necesitas ayuda)</summary>
                          <p>${esc(a[3])}</p>
                        </details>`
                      : ""
                  }
                  ${a[2].map(field).join("")}
                </div>`,
            )
            .join("")}
        </section>`,
    )
    .join("");

  progress();
}

function progress() {
  let qs = lesson.sections
      .flatMap((x) => x.acts.flatMap((a) => a[2]))
      .filter((q) => q[2] !== "note"),
    ans = s.classes[lesson.id].answers,
    n = qs.filter((q) => String(ans[q[0]] || "").trim()).length,
    p = qs.length ? Math.round((n / qs.length) * 100) : 0;

  $("pct").textContent = p + "%";
  $("count").textContent = `${n} de ${qs.length} respuestas completadas`;
  $("fill").style.width = p + "%";
  s.classes[lesson.id].completed = p === 100;
  renderNavCounts();
}

function persist() {
  progress();
  save(s);
  $("status").textContent = "● Guardado automáticamente";
}

function handleFieldUpdate(target) {
  const qid = target.dataset.id;
  if (!qid) return;
  s.classes[lesson.id].answers[qid] = target.value;
  const meter = root.querySelector(`[data-meter="${qid}"]`);
  if (meter) meter.textContent = textStats(target.value);
  persist();
}

root.addEventListener("input", (e) => handleFieldUpdate(e.target));
root.addEventListener("change", (e) => handleFieldUpdate(e.target));

$("name").oninput = (e) => {
  s.name = e.target.value;
  updatePrintMeta();
  persist();
};

$("date").onchange = (e) => {
  s.date = e.target.value;
  updatePrintMeta();
  persist();
};

$("pdf").onclick = () => window.print();

$("reset").onclick = () => {
  if (confirm("¿Borrar solamente las respuestas de esta clase?")) {
    s = reset(s, lesson.id);
    render();
  }
};

$("backup").onclick = () => backup(s);
$("restore").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  try {
    s = await restore(e.target.files[0]);
    render();
    alert("Respaldo recuperado.");
  } catch (err) {
    alert(err.message);
  }
  e.target.value = "";
};

render();
