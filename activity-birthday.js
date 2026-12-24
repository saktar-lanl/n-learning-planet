// Birthday: put three candles on the cake, then blow them out.
G.cake = function () {
  let on = 0,
    out = 0;
  dots(0);
  const X = [92, 150, 208],
    cs = ["#2f7de1", "#8a4fd0", "#179c8c"],
    candle = (x, y, c) =>
      `<rect x="${x - 9}" y="${y}" width="18" height="62" rx="5" fill="${c}"/><path d="M${x - 9} ${y + 20}l18 -10v10l-18 10z" fill="#fff" opacity=".7"/><path class="fl" d="M${x} ${y - 44}Q${x + 20} ${y - 14} ${x} ${y - 4}Q${x - 20} ${y - 14} ${x} ${y - 44}Z" fill="#ff9a1f"/><path class="fl" d="M${x} ${y - 26}Q${x + 9} ${y - 10} ${x} ${y - 6}Q${x - 9} ${y - 10} ${x} ${y - 26}Z" fill="#fff3a8"/>`;
  put(
    `<svg id="cake" viewBox="0 0 300 270"><g id="cs"></g><ellipse cx="150" cy="256" rx="146" ry="13" fill="#fff"/><path d="M34 126Q34 108 52 108H248Q266 108 266 126V254H34Z" fill="#ff86b3"/><path d="M232 108H248Q266 108 266 126V254H206Q240 190 232 108Z" fill="#e8649a"/><path d="M34 126Q34 108 52 108H248Q266 108 266 126V146${"q-14.500 24-29 0".repeat(8)}Z" fill="#fff"/><path d="M34 206${"q14.500 -16 29 0".repeat(8)}" stroke="#fff" stroke-width="7" fill="none"/><g fill="#ffd23e"><circle cx="76" cy="184" r="8"/><circle cx="224" cy="184" r="8"/><circle cx="150" cy="184" r="8"/></g></svg><i class="brk"></i>` +
      cs
        .map(
          (c) =>
            `<button class="cd" aria-label="candle"><svg viewBox="0 0 60 116" aria-hidden="true">${candle(30, 50, c)}</svg></button>`,
        )
        .join(""),
    (b) => {
      if (b.dataset.d) return;
      b.dataset.d = 1;
      const c = cs[[...stage.querySelectorAll(".cd")].indexOf(b)];
      b.style.visibility = "hidden";
      $("cs").insertAdjacentHTML(
        "beforeend",
        `<g data-c="${on}" tabindex="0" role="button" aria-label="Blow out candle">${candle(X[on], 52, c)}<rect x="${X[on] - 29}" y="0" width="58" height="110" fill="transparent"/></g>`,
      );
      on++;
      note(392 + on * 66, 0.4);
      ask(NUM[on] + "!");
      if (on === 3) {
        busy = true;
        later(() => {
          busy = false;
          ask("Blow! Tap the candles!", "Three candles! Now blow them out! Tap each one!");
          stage.querySelectorAll("[data-c]").forEach((g) => {
            const f = () => {
              if (g.dataset.o) return;
              g.dataset.o = 1;
              g.querySelectorAll(".fl").forEach((x) => x.remove());
              out++;
              note(200, 0.2, 0, "sine");
              if (out < 3) speak("Whoosh!");
              else {
                ask(`Happy birthday, ${name}!`, `Whoosh! Happy birthday, ${voiced()}! Three years old!`);
                [
                  [392, 0.25],
                  [392, 0.25],
                  [440, 0.5],
                  [392, 0.5],
                  [523, 0.5],
                  [494, 0.9],
                  [392, 0.25],
                  [392, 0.25],
                  [440, 0.5],
                  [392, 0.5],
                  [587, 0.5],
                  [523, 1],
                ].reduce((t, [f, d]) => (note(f, d + 0.15, t), t + d), 2.6);
                later(win, 8800);
              }
            };
            g.addEventListener("click", f);
            g.addEventListener("keydown", (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                f();
              }
            });
          });
        }, 1300);
      }
    },
  );
  ask("Put 3 candles on the cake!", "Put three candles on the birthday cake!");
};
