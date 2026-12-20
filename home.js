const q = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
const descriptions = {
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
  q("#shot").src = "assets/" + key + ".png";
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
  q("#count").textContent = n + " de 3";
  q(".meter div").style.width = (n / 3) * 100 + "%";
  q("#hint").textContent = [
    "Marque um ajuste para testar.",
    "Faltam dois ajustes.",
    "Falta um ajuste.",
    "Revisão concluída!",
  ][n];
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
