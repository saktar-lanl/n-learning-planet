// Music: a xylophone. Follow the star to play Twinkle, Twinkle, Little Star.
G.music = function () {
  const F = [262, 294, 330, 349, 392, 440, 494, 523],
    C = ["#e8344e", "#ff8420", "#ffc928", "#3da544", "#179c8c", "#2f7de1", "#8a4fd0", "#ff86b3"],
    tune = [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0];
  let at = 0;
  dots(0);
  const star =
    '<svg viewBox="0 0 100 100" fill="#fff" stroke="#1d2b4f" stroke-width="5" stroke-linejoin="round" aria-hidden="true">' +
    SH.star +
    "</svg>";
  put(
    '<div class="xy">' +
      F.map(
        (_, i) =>
          `<button data-i="${i}" aria-label="Note ${i + 1}" style="background:${C[i]};height:${100 - i * 6}%"></button>`,
      ).join("") +
      "</div>",
    () => {},
  );
  const bs = [...stage.querySelectorAll("button")],
    show = () => {
      stage.querySelector(".xy svg")?.remove();
      if (at < tune.length) bs[tune[at]].insertAdjacentHTML("beforeend", star);
    };
  bs.forEach((b, i) => {
    b.onclick = null;
    b.addEventListener("click", () => {
      note(F[i], 0.9);
      anim(b, "yes");
      if (i === tune[at]) {
        at++;
        show();
        if (at === tune.length) later(win, 1200);
      }
    });
  });
  show();
  ask("Follow the star!");
};
