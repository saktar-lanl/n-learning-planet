// My body: touch the nose, the hands, the feet and more.
G.body = function () {
  const skin = "#d99a6c",
    shade = "#c98a5e";
  dots();
  stage.innerHTML = `<svg id="kidpic" viewBox="0 0 240 330">
    <g data-b="hair"><path d="M58 92Q44 18 120 16T182 92Q196 130 178 140H62Q44 130 58 92Z" fill="#3b2430"/><circle cx="46" cy="66" r="22" fill="#3b2430"/><circle cx="194" cy="66" r="22" fill="#3b2430"/></g>
    <g data-b="legs" stroke-width="30" stroke-linecap="round"><path d="M100 236V290" stroke="${skin}"/><path d="M140 236V290" stroke="${shade}"/></g>
    <g data-b="feet" fill="#d42f5b"><ellipse cx="92" cy="308" rx="26" ry="15"/><ellipse cx="148" cy="308" rx="26" ry="15"/></g>
    <g data-b="hands"><path d="M82 176Q52 184 34 150M158 176Q188 184 206 150" stroke="#ffc928" stroke-width="24" fill="none" stroke-linecap="round"/><circle cx="30" cy="140" r="19" fill="${skin}"/><circle cx="210" cy="140" r="19" fill="${skin}"/></g>
    <g data-b="tummy"><path d="M84 160Q120 146 156 160L172 250Q120 266 68 250Z" fill="#ffc928"/><path d="M156 160L172 250Q150 256 134 257Q152 210 142 156Z" fill="#eeb01f"/><path d="M120 184l7 14l16 2l-12 11l3 16l-14 -8l-14 8l3 -16l-12 -11l16 -2z" fill="#fff"/></g>
    <g data-b="ears" fill="${skin}"><circle cx="60" cy="98" r="14"/><circle cx="180" cy="98" r="14"/><circle cx="60" cy="98" r="6" fill="${shade}"/><circle cx="180" cy="98" r="6" fill="${shade}"/></g>
    <path d="M62 90Q62 40 120 40T178 90Q178 150 120 150T62 90Z" fill="${skin}"/>
    <path data-b="hair" d="M60 84Q60 28 120 28T180 84Q164 58 134 52Q100 72 60 84Z" fill="#3b2430"/>
    <g data-b="eyes"><ellipse cx="94" cy="90" rx="16" ry="15" fill="#fff"/><ellipse cx="146" cy="90" rx="16" ry="15" fill="#fff"/><circle cx="95" cy="91" r="9" fill="#24201f"/><circle cx="145" cy="91" r="9" fill="#24201f"/><circle cx="92" cy="87" r="3" fill="#fff"/><circle cx="142" cy="87" r="3" fill="#fff"/></g>
    <g data-b="nose"><circle cx="120" cy="107" r="15" fill="transparent"/><ellipse cx="120" cy="107" rx="9" ry="7" fill="#b87449"/></g>
    <g data-b="mouth"><rect x="92" y="122" width="56" height="26" fill="transparent"/><path d="M98 124Q120 148 142 124Z" fill="#a8323f"/></g></svg>`;
  const parts = ["eyes", "nose", "mouth", "ears", "hair", "hands", "tummy", "feet", "legs"],
    pic = $("kidpic");
  let want;
  const hop = (n) => pic.querySelectorAll(`[data-b=${n}]`).forEach((g) => anim(g, "yes"));
  const round = () => {
    want = fresh(parts);
    ask(`Touch the ${want}!`);
  };
  pic.querySelectorAll("[data-b]").forEach((g) =>
    tappable(g, g.dataset.b, () => {
      if (busy) return;
      const n = g.dataset.b;
      if (n !== want) {
        note(262, 0.25);
        speak(
          `${["nose", "mouth", "tummy", "hair"].includes(n) ? "That's the" : "Those are the"} ${n}. Touch the ${want}!`,
        );
        return later(() => hop(want), 900);
      }
      hop(n);
      happy();
      ask(`${cap(n)}!`, `Yes! ${cap(n)}! Now touch your own ${n}!`);
      next(round, 3400);
    }),
  );
  round();
};
