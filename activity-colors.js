// Colors: pop the bubble in the color that is called.
G.colours = function () {
  const w = fresh(COL.map((c) => c[0])),
    set = shuf([
      w,
      ...shuf(
        COL.map((c) => c[0]).filter(
          (c) => c !== w && !(w === "pink" && c === "red") && !(w === "red" && c === "pink"),
        ),
      ).slice(0, 1 + ((turn / 2) | 0)),
    ]),
    q = `Pop the ${w} bubble!`;
  put(
    set
      .map(
        (c) =>
          `<button class="bl" data-c="${c}" aria-label="${c} bubble" style="color:${COL.find((x) => x[0] === c)[1]}">${use("balloon")}</button>`,
      )
      .join(""),
    (b) => {
      const c = b.dataset.c;
      if (c !== w)
        return wrong(b, `That one is ${c}. Can you find ${w}?`, stage.querySelector(`[data-c=${w}]`));
      b.classList.add("gone");
      note(140, 0.12, 0, "square");
      later(happy, 150);
      ask(`Pop! ${w[0].toUpperCase() + w.slice(1)}!`);
      next(G.colours);
    },
  );
  dots();
  ask(q);
};
