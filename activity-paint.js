// Paint: draw anything with a finger.
G.paint = function () {
  const colors = [...COL.map((c) => c[1]), "#7a4a2b", "#24201f"],
    names = [...COL.map((c) => c[0]), "brown", "black"];
  let color = colors[0];
  const lines = [],
    live = {};
  dots(0);
  stage.innerHTML = `<canvas id="paper" aria-label="Painting paper"></canvas>
    <div class="paints" role="group" aria-label="Paint colors">${colors.map((c, i) => `<button class="pot ${i ? "" : "on"}" data-i="${i}" aria-label="${names[i]}" style="background:${c}"></button>`).join("")}</div>
    <div class="tools"><button id="undo">Undo</button><button id="wipe">New paper</button><button id="finish">All done!</button></div>`;
  const paper = $("paper"),
    pen = paper.getContext("2d");
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    paper.width = paper.clientWidth * r;
    paper.height = paper.clientHeight * r;
    redraw();
  };
  const stroke = (l, from = 0) => {
    const W = paper.width;
    pen.strokeStyle = l.color;
    pen.lineWidth = W * 0.028 + 6;
    pen.lineCap = pen.lineJoin = "round";
    pen.beginPath();
    l.points.slice(from).forEach(([x, y], i) => (i ? pen.lineTo(x * W, y * W) : pen.moveTo(x * W, y * W)));
    if (l.points.length === 1) pen.lineTo(l.points[0][0] * W + 0.1, l.points[0][1] * W);
    pen.stroke();
  };
  const redraw = () => {
    pen.clearRect(0, 0, paper.width, paper.height);
    lines.forEach((l) => stroke(l));
  };
  const place = (e) => {
    const b = paper.getBoundingClientRect();
    return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.width];
  };
  paper.onpointerdown = (e) => {
    try {
      paper.setPointerCapture(e.pointerId);
    } catch {}
    lines.push((live[e.pointerId] = { color, points: [place(e)] }));
    stroke(live[e.pointerId]);
  };
  paper.onpointermove = (e) => {
    const l = live[e.pointerId];
    if (l) {
      l.points.push(place(e));
      stroke(l, l.points.length - 2);
    }
  };
  paper.onpointerup = paper.onpointercancel = (e) => delete live[e.pointerId];
  stage.querySelectorAll(".pot").forEach(
    (b) =>
      (b.onclick = () => {
        color = colors[b.dataset.i];
        stage.querySelectorAll(".pot").forEach((p) => p.classList.toggle("on", p === b));
        note(392 + b.dataset.i * 40, 0.25);
        speak(names[b.dataset.i]);
      }),
  );
  $("undo").onclick = () => {
    lines.pop();
    redraw();
  };
  $("wipe").onclick = () => {
    lines.length = 0;
    redraw();
  };
  $("finish").onclick = () => {
    if (!busy) {
      busy = true;
      ask("What a beautiful picture!");
      later(win, 2200);
    }
  };
  const watch = new ResizeObserver(() => (paper.isConnected ? size() : watch.disconnect()));
  watch.observe(paper);
  ask("Paint a picture!");
};
