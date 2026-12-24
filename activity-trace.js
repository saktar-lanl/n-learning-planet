// Trace: follow a letter, number or shape with a finger. Used by three buttons on the home page.
function trace(kind) {
  const set = TRACE[kind],
    keys = Object.keys(set).sort((a, b) => (kind === "shapes" ? 0 : a < b ? -1 : 1));
  const slot = "trace-" + kind,
    C = COL.map((c) => c[1]);
  let at = Math.max(0, keys.indexOf(load(slot, keys[0])));
  const called = (k) =>
    kind === "letters" ? `the letter ${k}` : kind === "numbers" ? `the number ${k}` : `the ${k}`;
  const praise = (k) =>
    kind === "letters"
      ? letterLine(k)
      : kind === "numbers"
        ? `You made the number ${NUMBERS[k].toLowerCase()}!`
        : `You made a ${k === "oval" ? "n oval" : " " + k}!`.replace("a n ", "an ").replace("a  ", "a ");
  const draw = () => {
    const key = keys[at],
      strokes = set[key],
      color = C[at % C.length];
    save(slot, key);
    stage.innerHTML = `<svg id="pad" viewBox="-16 -16 132 152" tabindex="0" role="application" aria-label="Trace ${called(key)}. Press the right arrow key to draw.">
      ${strokes.map((d) => `<path class="road" d="${d}"/>`).join("")}${strokes.map((d) => `<path class="dash" d="${d}"/>`).join("")}
      ${strokes.map((d) => `<path class="ink" d="${d}" stroke="${color}"/>`).join("")}
      <g id="demo"></g><g id="guide"><circle r="13" fill="#fff"/><circle r="9" fill="#d42f5b"/></g></svg>
      <div class="strip" role="group" aria-label="Choose">${keys.map((k, i) => `<button data-i="${i}" class="${i === at ? "on" : ""}" aria-label="${k}">${kind === "shapes" ? `<svg viewBox="-10 -4 120 128" aria-hidden="true"><path d="${set[k][0]}"/></svg>` : k}</button>`).join("")}</div>`;
    const pad = $("pad"),
      inks = [...pad.querySelectorAll(".ink")],
      guide = $("guide");
    const strip = stage.querySelector(".strip"),
      chosen = strip.children[at];
    strip.scrollLeft = chosen.offsetLeft - strip.clientWidth / 2 + 28;
    strip.querySelectorAll("button").forEach(
      (b) =>
        (b.onclick = () => {
          if (!busy) {
            at = +b.dataset.i;
            draw();
          }
        }),
    );
    let n = 0,
      step = 0,
      points = [],
      down = false,
      done = false;
    inks.forEach((p) => {
      p.len = p.getTotalLength();
      p.style.strokeDasharray = `0 ${p.len + 50}`;
      p.style.opacity = 0;
    });
    const begin = () => {
      const p = inks[n],
        count = Math.ceil(p.len / 4);
      points = Array.from({ length: count + 1 }, (_, i) => p.getPointAtLength((p.len * i) / count));
      step = 0;
      show();
      $("demo").innerHTML =
        `<circle r="6" fill="#fff" stroke="#d42f5b" stroke-width="3"><animateMotion path="${strokes[n]}" dur="${Math.max(1.6, p.len / 80)}s" repeatCount="indefinite"/></circle>`;
    };
    const show = () => {
      const p = inks[n],
        q = points[step];
      guide.setAttribute("transform", `translate(${q.x} ${q.y})`);
      if (step) {
        p.style.opacity = 1;
        p.style.strokeDasharray = `${(p.len * step) / (points.length - 1)} ${p.len + 50}`;
      }
    };
    const move = (to) => {
      if (done || to <= step) return;
      step = to;
      $("demo").innerHTML = "";
      show();
      if (step < points.length - 1) return;
      note(440 + n * 90, 0.35);
      n++;
      if (n < strokes.length) return begin();
      done = true;
      guide.remove();
      happy();
      anim(pad, "yes");
      const line = praise(key);
      ask(line);
      if (kind === "letters")
        later(
          () => pad.insertAdjacentHTML("beforebegin", `<div class="prize yes">${picture(key)}</div>`),
          500,
        );
      at = (at + 1) % keys.length;
      save(slot, keys[at]);
      next(draw, 3000);
    };
    // Follow the finger, as long as it stays roughly on the line.
    const follow = (e) => {
      if (!down || done) return;
      const m = pad.getScreenCTM(),
        x = (e.clientX - m.e) / m.a,
        y = (e.clientY - m.f) / m.d;
      for (let again = true; again && !done; ) {
        again = false;
        const stroke = n,
          last = Math.min(points.length - 1, step + 5);
        for (let i = last; i > step; i--)
          if (Math.hypot(points[i].x - x, points[i].y - y) < 15) {
            move(i);
            again = stroke === n;
            break;
          }
      }
    };
    pad.onpointerdown = (e) => {
      down = true;
      try {
        pad.setPointerCapture(e.pointerId);
      } catch {}
      follow(e);
    };
    pad.onpointermove = (e) => (e.getCoalescedEvents?.() ?? []).concat(e).forEach(follow);
    pad.onpointerup = pad.onpointercancel = () => (down = false);
    pad.onkeydown = (e) => {
      if (e.key === "ArrowRight" && !done) {
        e.preventDefault();
        move(Math.min(points.length - 1, step + 3));
      }
    };
    begin();
    dots();
    ask(`Trace ${called(key)}!`, `Trace ${called(key)}! Follow the dot with your finger.`);
  };
  draw();
}
G.traceabc = () => trace("letters");
G.trace123 = () => trace("numbers");
G.traceshapes = () => trace("shapes");
