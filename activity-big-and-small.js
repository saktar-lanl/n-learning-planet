// Big and small: find the big or the small sea animal.
G.sizes = function () {
  const w = turn % 2 ? "small" : "big",
    a = fresh(SEA.map((x) => x[0])),
    o = shuf(["big", "small"]),
    c = COL[turn][1];
  put(
    o
      .map(
        (z) =>
          `<button class="sz ${z[0]}" data-z="${z}" aria-label="${z} ${a}" style="color:${c}">${use(a)}</button>`,
      )
      .join(""),
    (b) => {
      const z = b.dataset.z;
      if (z !== w)
        return wrong(b, `That's the ${z} one. Find the ${w} ${a}.`, stage.querySelector(`[data-z=${w}]`));
      anim(b, "yes");
      happy();
      ask(`${cap(w)} ${a}!`, `Yes! ${w === "big" ? "Big" : "Little"} ${a}!`);
      next(G.sizes);
    },
  );
  dots();
  ask(`Find the ${w} ${a}!`);
};
