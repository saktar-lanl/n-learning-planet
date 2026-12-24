// Matching: turn over the shells and find two the same.
G.matching = function () {
  const pairs = [2, 3, 3][turn],
    kinds = shuf([...SEA, ...AN])
      .slice(0, pairs)
      .map((a) => a[0]);
  let open = null,
    found = 0;
  put(
    shuf([...kinds, ...kinds])
      .map(
        (n) =>
          `<button class="card" data-n="${n}" aria-label="Shell"><span class="back">${use("flower", 'style="color:#ff86b3"')}</span><span class="front">${use(n, 'style="color:#ff5c8a"')}</span></button>`,
      )
      .join(""),
    (b) => {
      if (b.classList.contains("up")) return;
      const n = b.dataset.n;
      b.classList.add("up");
      b.setAttribute("aria-label", n);
      note(480, 0.2);
      if (!open) {
        open = b;
        return speak(`${cap(n)}!`);
      }
      const a = open;
      open = null;
      if (a.dataset.n === n) {
        found++;
        anim(a, "yes");
        anim(b, "yes");
        happy();
        speak(`Two! ${cap(n)} and ${n}!`);
        if (found === pairs) next(G.matching, 2400, 3);
      } else {
        busy = true;
        speak(`${cap(n)}! Try again.`);
        later(() => {
          [a, b].forEach((x) => {
            x.classList.remove("up");
            x.setAttribute("aria-label", "Shell");
          });
          busy = false;
        }, 1600);
      }
    },
  );
  dots(3);
  ask("Find two the same!");
};
