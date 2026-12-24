// Dress up the mermaid: tap a part of her to change its color, then make her dance.
G.mermaid = function () {
  dots(0);
  stage.innerHTML = `<svg class="m" viewBox="36 0 220 424">${$("merm").innerHTML}</svg><button id="go">Dance!</button>`;
  const m = stage.querySelector(".m");
  m.querySelectorAll("[data-part]").forEach((p, i) => {
    const k = p.dataset.part;
    if (i !== 3) {
      p.setAttribute("role", "button");
      p.setAttribute("tabindex", "0");
      p.setAttribute("aria-label", `Change the ${k}`);
    }
    const f = () => {
      if (busy) return;
      dress[k] = (dress[k] % COL.length) + 1;
      save("dress", JSON.stringify(dress));
      wear();
      note(440 + dress[k] * 50, 0.3);
      ask(`${cap(COL[dress[k] - 1][0])} ${k}!`);
    };
    p.addEventListener("click", f);
    p.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        f();
      }
    });
  });
  $("go").onclick = () => {
    if (busy) return;
    busy = true;
    anim(m, "dance");
    ask("Dance, mermaid, dance!");
    [523, 587, 659, 784, 659, 784, 880, 1047].forEach((f, i) => note(f, 0.35, i * 0.28));
    later(win, 3000);
  };
  ask("Tap her tail!", "Tap the mermaid! Tap her tail, her hair, or her crown!");
};
