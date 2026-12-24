// Count: tap one to five fish and hear each number.
G.count = function () {
  const n = turn + 1;
  let c = 0;
  put(
    Array.from(
      { length: n },
      (_, i) =>
        `<button class="dk" style="color:${["#ff8420", "#ff5c8a", "#ffc928", "#8a4fd0", "#e8344e"][i]}" aria-label="fish">${use("fish")}</button>`,
    ).join(""),
    (b) => {
      if (b.dataset.d) return anim(b, "yes");
      b.dataset.d = 1;
      c++;
      b.insertAdjacentHTML("beforeend", `<b>${c}</b>`);
      anim(b, "yes");
      note(330 + c * 60, 0.3);
      if (c < n) ask(NUM[c] + "!");
      else {
        const t = `${NUM[n]} fish!`;
        ask(t, `${NUM[n]}! ${t}`);
        later(happy, 500);
        next(G.count, 2800);
      }
    },
  );
  dots();
  ask(n > 1 ? "Count the fish!" : "Tap the fish!");
};
