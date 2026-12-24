// Alphabet: every letter from A to Z with a picture and a word.
const picture = (c) => {
  const id = ABC[c][1],
    view = { mermaid: "36 0 220 424", queen: "86 0 128 164" }[id];
  return view
    ? `<svg viewBox="${view}" aria-hidden="true">${$("merm").innerHTML}</svg>`
    : use(id, 'style="color:#ff8420"');
};
G.alphabet = function () {
  const keys = Object.keys(ABC);
  let at = Math.max(0, keys.indexOf(load("abc", "A")));
  dots(0);
  const show = () => {
    const c = keys[at],
      word = ABC[c][0];
    save("abc", c);
    put(
      `<button class="turn" data-go="-1" aria-label="Letter before"><svg viewBox="0 0 48 48"><path d="M31 8L15 24L31 40"/></svg></button>
      <button class="page" aria-label="${letterLine(c)}"><b style="color:${["#d42f5b", "#8a4fd0", "#127f72", "#2467c4", "#c9480f"][at % 5]}">${c}<small>${c.toLowerCase()}</small></b>${picture(c)}<span>${word}</span></button>
      <button class="turn" data-go="1" aria-label="Next letter"><svg viewBox="0 0 48 48"><path d="M17 8L33 24L17 40"/></svg></button>
      <div class="strip" role="group" aria-label="Choose a letter">${keys.map((k, i) => `<button data-i="${i}" class="${i === at ? "on" : ""}">${k}</button>`).join("")}</div>`,
      (b) => {
        if (b.dataset.go) at = (at + +b.dataset.go + 26) % 26;
        else if (b.dataset.i) at = +b.dataset.i;
        else {
          anim(b, "yes");
          return speak(letterLine(c));
        }
        note(392 + (at % 8) * 40, 0.25);
        show();
      },
    );
    const strip = stage.querySelector(".strip");
    strip.scrollLeft = strip.children[at].offsetLeft - strip.clientWidth / 2 + 28;
    ask(letterLine(c));
  };
  show();
};
