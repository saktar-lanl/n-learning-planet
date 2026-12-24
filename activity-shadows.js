// Shadows: find the shadow that belongs to the animal.
G.shadows = function () {
  const all = [...SEA, ...AN].map((a) => a[0]),
    w = fresh(all);
  const set = shuf([w, ...shuf(all.filter((n) => n !== w)).slice(0, turn < 2 ? 1 : 2)]);
  put(
    `<div class="who">${use(w, 'style="color:#ff5c8a"')}</div><i class="brk"></i>` +
      set
        .map(
          (n) =>
            `<button class="shade" data-n="${n}" aria-label="shadow of a ${n}">${use(n, 'style="color:#ff5c8a"')}</button>`,
        )
        .join(""),
    (b) => {
      const n = b.dataset.n;
      if (n !== w)
        return wrong(
          b,
          `That's the ${n}'s shadow. Find the ${w}'s shadow.`,
          stage.querySelector(`button[data-n=${w}]`),
        );
      b.classList.add("lit");
      anim(b, "yes");
      happy();
      ask(`The ${w}!`, `Yes! That's the ${w}'s shadow!`);
      next(G.shadows, 2400);
    },
  );
  dots();
  ask(`Find the ${w}'s shadow!`);
};
