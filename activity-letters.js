// Letters: spell the child's name one letter at a time.
G.letters = function () {
  const L = [...name].filter((c) => c.trim()),
    cs = ["#d9501a", "#8a4fd0", "#127f72", "#d42f5b", "#2467c4"];
  let at = 0;
  dots(0);
  stage.innerHTML =
    '<div class="row">' +
    L.map(() => '<span class="lt slot"></span>').join("") +
    '</div><div class="row" id="pick" style="gap:16px;margin-top:20px"></div>';
  const slots = [...stage.querySelectorAll(".slot")];
  slots.forEach((s, i) => (s.textContent = L[i]));
  const step = () => {
    busy = false;
    slots.forEach((s, i) => s.classList.toggle("now", i === at));
    const c = L[at],
      set = shuf([
        c,
        ...shuf([...new Set(L)].filter((x) => x.toLowerCase() !== c.toLowerCase())).slice(0, at < 3 ? 1 : 2),
      ]);
    $("pick").innerHTML = "";
    set.forEach((x, i) => {
      const b = document.createElement("button");
      b.className = "lt";
      b.textContent = x;
      b.style.background = cs[(at + i) % 5];
      $("pick").append(b);
      b.onclick = () => {
        if (busy) return;
        if (x !== c)
          return wrong(
            b,
            `That's ${x.toUpperCase()}. Find ${c.toUpperCase()}.`,
            [...$("pick").children].find((k) => k.textContent === c),
          );
        busy = true;
        slots[at].classList.add("in");
        anim(slots[at], "yes");
        b.style.visibility = "hidden";
        note(392 + at * 50, 0.35);
        at++;
        if (at < L.length) {
          speak(c.toUpperCase() + "!");
          later(() => {
            step();
            ask($("ask").textContent, `Find ${L[at].toUpperCase()}.`);
          }, 1100);
        } else {
          slots.forEach((s) => s.classList.remove("now"));
          happy();
          speak(`${c.toUpperCase()}! That spells ${voiced()}!`);
          later(win, 3400);
        }
      };
    });
  };
  step();
  ask(`Let's spell ${name}!`, `Let's spell ${voiced()}! Find ${L[0].toUpperCase()}.`);
};
