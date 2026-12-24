// Find letters: tap the letter that is called.
G.findletters = function () {
  const all = Object.keys(ABC),
    w = fresh(all);
  const alike = ["CG", "OQ", "MW", "MN", "IL", "PR", "UV", "VW", "EF", "BD", "BP", "OC", "XK", "VY"];
  const others = shuf(all.filter((c) => c !== w && !alike.some((p) => p.includes(c) && p.includes(w))));
  const colors = shuf(["#d9501a", "#8a4fd0", "#127f72", "#d42f5b", "#2467c4"]);
  put(
    shuf([w, ...others.slice(0, turn < 2 ? 1 : 2)])
      .map((c, i) => `<button class="lt" data-l="${c}" style="background:${colors[i]}">${c}</button>`)
      .join(""),
    (b) => {
      const c = b.dataset.l;
      if (c !== w) return wrong(b, `That's ${c}. Where is ${w}?`, stage.querySelector(`[data-l=${w}]`));
      anim(b, "yes");
      happy();
      ask(letterLine(w), `Yes! ${letterLine(w)}`);
      b.innerHTML = picture(w);
      b.style.background = "#fff";
      next(G.findletters, 2600);
    },
  );
  dots();
  ask(`Where is ${w}?`, `Where is the letter ${w}?`);
};
