const q = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
const english = document.documentElement.lang === "en";
all(".languages a").forEach((link) => {
  link.addEventListener("click", () => {
    try {
      localStorage.setItem("cutflow-site-language", link.lang.split("-")[0]);
    } catch {
      // The destination URL still selects the requested language.
    }
  });
});
const descriptions = english
  ? {
      etapas: q("#caption").textContent,
      inicio:
        "Compare deadlines and progress across projects. Choose “Let’s go” to open the suggested task.",
      revisao:
        "Browse feedback by timestamp and category. Check off each change as you go.",
      foco: "Start a focus session and keep your current task in sight while you edit.",
    }
  : {
      etapas: q("#caption").textContent,
      inicio:
        "Compare prazos e progresso dos projetos. Use “Continuar” para abrir a tarefa sugerida.",
      revisao:
        "Confira as notas do episódio por trecho e categoria. Marque cada correção conforme avança.",
      foco: "Comece um período de foco e mantenha a tarefa à vista enquanto edita.",
    };
function select(key) {
  all("[data-key]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.key === key),
  );
  q("#shot").src = (english ? "assets/en/" : "assets/") + key + ".png";
  q("#shot").alt = descriptions[key];
  q("#caption").textContent = descriptions[key];
}
all("[data-key]").forEach((b) => (b.onclick = () => select(b.dataset.key)));
all("[data-jump]").forEach(
  (b) =>
    (b.onclick = () => {
      select(b.dataset.jump);
      q("#tour").scrollIntoView();
      q("[data-key=" + b.dataset.jump + "]").focus({ preventScroll: true });
    }),
);
const modal = q("dialog");
all(".screen").forEach(
  (b) =>
    (b.onclick = () => {
      const im = b.querySelector("img");
      q("dialog img").src = im.src;
      q("dialog img").alt = im.alt;
      modal.showModal();
      modal.scrollLeft = 0;
    }),
);
q("dialog button").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function update() {
  let n = all(".note[aria-pressed=true]").length;
  q("#count").textContent = n + (english ? " of 3" : " de 3");
  q(".meter div").style.width = (n / 3) * 100 + "%";
  q("#hint").textContent = (
    english
      ? [
          "Check off a note to try it.",
          "Two changes left.",
          "One change left.",
          "Revision complete!",
        ]
      : [
          "Marque um ajuste para testar.",
          "Faltam dois ajustes.",
          "Falta um ajuste.",
          "Revisão concluída!",
        ]
  )[n];
}
all(".note").forEach(
  (b) =>
    (b.onclick = () => {
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
      update();
    }),
);
q("#reset").onclick = () => {
  all(".note").forEach((b) => b.setAttribute("aria-pressed", "false"));
  update();
};

// animações
document.body.classList.add("anim");
[
  [".hero + .stage .screen", ""],
  ["#revisoes > div:first-child", "left"],
  ["#revisoes .sample", "right"],
  ["#foco .split > div", "left"],
  ["#foco .screen", "right"],
  ["#sobre > *", ""],
  ["#baixar > *", ""],
].forEach(([sel, dir]) =>
  all(sel).forEach((el, i) => {
    el.dataset.r = dir;
    el.style.setProperty("--d", i * 90 + "ms");
  }),
);
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.18 },
);
all("[data-r]").forEach((el) => io.observe(el));
const tabs = q(".tabs"),
  ind = document.createElement("span");
ind.className = "ind";
tabs.prepend(ind);
function moveInd(animate = true) {
  const b = tabs.querySelector('[aria-pressed="true"]');
  if (!b) return;
  if (!animate) ind.style.transition = "none";
  ind.style.width = b.offsetWidth + "px";
  ind.style.transform = "translateX(" + b.offsetLeft + "px)";
  if (!animate) {
    void ind.offsetWidth;
    ind.style.transition = "";
  }
}
function restart(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}
all("[data-key], [data-jump]").forEach((b) =>
  b.addEventListener("click", () => {
    moveInd();
    restart(q("#shot"), "swap");
  }),
);
addEventListener("resize", () => moveInd(false));
moveInd(false);
document.fonts?.ready.then(() => moveInd(false));
all(".note, #reset").forEach((b) =>
  b.addEventListener("click", () => {
    restart(q("#hint"), "tick");
    q(".sample").classList.remove("done");
    if (all(".note[aria-pressed=true]").length === 3) {
      void q(".sample").offsetWidth;
      q(".sample").classList.add("done");
    }
  }),
);
