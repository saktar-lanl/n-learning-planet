// What's next: finish the pattern.
G.whatsnext = function () {
  const [a, b, c] = shuf([...SEA, ...FRUIT].map((x) => x[0]));
  const row = turn < 3 ? [a, b, a, b, a] : [a, a, b, a, a],
    w = b;
  const pic = (n) => use(n, 'style="color:#ff5c8a"');
  put(
    `<div class="line">${row.map((n) => `<span>${pic(n)}</span>`).join("")}<span class="gap">?</span></div><i class="brk"></i>` +
      shuf(turn < 2 ? [a, b] : [a, b, c])
        .map((n) => `<button class="opt" data-n="${n}" aria-label="${n}">${pic(n)}</button>`)
        .join(""),
    (x) => {
      const n = x.dataset.n,
        sing = [...row, w].join(", ");
      if (n !== w)
        return wrong(
          x,
          `Hmm. ${row.join(", ")}. What comes next?`,
          stage.querySelector(`button[data-n=${w}]`),
        );
      const g = stage.querySelector(".gap");
      g.innerHTML = pic(w);
      anim(g, "yes");
      x.style.visibility = "hidden";
      happy();
      ask(`${cap(w)}!`, `Yes! ${sing}!`);
      next(G.whatsnext, 4600);
    },
  );
  dots();
  ask("What comes next?", `${row.join(", ")}. What comes next?`);
};
