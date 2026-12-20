// PROTOTIPO local - nao publicar
const body = document.body;
const saved = sessionStorage.getItem("proto-anim") || "a";
function setAnim(v) {
  body.dataset.anim = v;
  sessionStorage.setItem("proto-anim", v);
  document
    .querySelectorAll(".proto-bar [data-v]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
  moveInd(false);
}
// switcher
const bar = document.createElement("div");
bar.className = "proto-bar";
bar.innerHTML =
  '<small>Animações</small><button data-v="a">A · Suave</button><button data-v="b">B · Expressiva</button><button data-v="c">C · Mínima</button><button data-v="replay">↻ Rever</button>';
body.append(bar);
bar.onclick = (e) => {
  const v = e.target.dataset?.v;
  if (!v) return;
  if (v === "replay") return replay();
  setAnim(v);
  replay();
};

// reveals
const targets = [
  [".hero + .stage .screen", ""],
  ["#revisoes > div:first-child", "left"],
  ["#revisoes .sample", "right"],
  ["#foco .split > div", "left"],
  ["#foco .screen", "right"],
  ["#sobre > *", ""],
  ["#baixar > *", ""],
];
targets.forEach(([sel, dir]) =>
  document.querySelectorAll(sel).forEach((el, i) => {
    el.dataset.r = dir;
    el.style.setProperty("--d", i * 90 + "ms");
  }),
);
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.18 },
);
function observe() {
  document.querySelectorAll("[data-r]").forEach((el) => {
    el.classList.remove("in");
    io.observe(el);
  });
}
function replay() {
  body.classList.remove("go");
  observe();
  void body.offsetWidth;
  body.classList.add("go");
  scrollTo({ top: 0 });
}

// indicador deslizante das abas
const tabs = document.querySelector(".tabs");
const ind = document.createElement("span");
ind.className = "ind";
tabs.prepend(ind);
function moveInd(animate = true) {
  const b = tabs.querySelector('[aria-pressed="true"]');
  if (!b) return;
  if (!animate) ind.style.transition = "none";
  ind.style.width = b.offsetWidth + "px";
  ind.style.transform = `translateX(${b.offsetLeft}px)`;
  if (!animate) {
    void ind.offsetWidth;
    ind.style.transition = "";
  }
}
tabs.querySelectorAll("[data-key]").forEach((b) =>
  b.addEventListener("click", () => {
    moveInd();
    const s = document.querySelector("#shot");
    s.classList.remove("swap");
    void s.offsetWidth;
    s.classList.add("swap");
  }),
);
addEventListener("resize", () => moveInd(false));
document.fonts?.ready.then(() => moveInd(false));

// feedback na revisão
const hint = document.querySelector("#hint");
document.querySelectorAll(".note, #reset").forEach((b) =>
  b.addEventListener("click", () => {
    hint.classList.remove("tick");
    void hint.offsetWidth;
    hint.classList.add("tick");
    const sample = document.querySelector(".sample");
    sample.classList.remove("done");
    if (document.querySelectorAll(".note[aria-pressed=true]").length === 3) {
      void sample.offsetWidth;
      sample.classList.add("done");
    }
  }),
);

setAnim(saved);
requestAnimationFrame(() => {
  observe();
  body.classList.add("go");
});
