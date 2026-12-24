// Shapes: find the shape that fits the outline.
G.shapes = function () {
  const K = Object.keys(SH),
    w = fresh(K),
    set = shuf([w, ...shuf(K.filter((k) => k !== w)).slice(0, turn < 2 ? 1 : 2)]),
    cs = shuf(["#e8344e", "#2f7de1", "#8a4fd0", "#179c8c"]);
  put(
    `<div class="hole"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="3" stroke-dasharray="7 5">${SH[w]}</g></svg></div><i class="brk"></i>` +
      set
        .map(
          (k, i) =>
            `<button class="sh" data-k="${k}" aria-label="${k}"><svg viewBox="0 0 100 100" fill="${cs[i]}" aria-hidden="true">${SH[k]}</svg></button>`,
        )
        .join(""),
    (b) => {
      const k = b.dataset.k;
      if (k !== w)
        return wrong(b, `That's a ${k}. Can you find the ${w}?`, stage.querySelector(`[data-k=${w}]`));
      const h = stage.querySelector(".hole");
      h.innerHTML = b.innerHTML;
      b.style.visibility = "hidden";
      anim(h, "yes");
      happy();
      ask(`${w[0].toUpperCase() + w.slice(1)}!`, `Yes! It's a ${w}!`);
      next(G.shapes);
    },
  );
  dots();
  ask(`Find the ${w}!`);
};
