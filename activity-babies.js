// Baby care: choose a baby or a stuffie, then feed, burp, change, play, wrap up and sing to sleep.
const CARE = [
  {
    need: "bottle",
    say: (n) => `${n} is hungry!`,
    help: "Give the milk!",
    done: "Gulp, gulp, gulp! All full!",
    before: { face: "cry", diaper: "clean" },
    after: { bottle: 1 },
    cry: 1,
  },
  {
    need: "hand",
    say: () => "Pat, pat, pat!",
    help: "Tap the hand. Pat the back and make a burp!",
    done: "Burp! Excuse me!",
    before: {},
    after: {},
    pat: 1,
  },
  {
    need: "wipes",
    say: () => "Uh-oh! Stinky diaper!",
    help: "Get the wipes!",
    done: "Wipe, wipe, wipe! All clean!",
    before: { face: "cry", diaper: "dirty" },
    after: { diaper: "foam" },
  },
  {
    need: "diaper",
    say: () => "Put on a clean diaper!",
    help: "",
    done: "Nice and dry!",
    before: { diaper: "foam" },
    after: {},
  },
  {
    need: "rattle",
    say: (n) => `${n} wants to play!`,
    help: "Shake the rattle!",
    done: "Shake, shake, shake! Hee, hee, hee!",
    before: {},
    after: { rattle: 1 },
  },
  {
    need: "blanket",
    say: (n) => `${n} is cold!`,
    help: "Wrap the blanket around!",
    done: "Snuggle, snuggle! So cozy!",
    before: { face: "cry" },
    after: { blanket: 1 },
    cry: 1,
  },
  {
    need: "moon",
    say: (n) => `${n} is sleepy!`,
    help: "Tap the moon and sing a song!",
    done: "Shhh.",
    before: { blanket: 1 },
    after: { blanket: 1, face: "sleep" },
    night: 1,
  },
];
const THING_NAMES = {
  bottle: "milk",
  hand: "hand",
  wipes: "wipes",
  diaper: "clean diaper",
  rattle: "rattle",
  blanket: "blanket",
  moon: "moon",
};
G.babies = function () {
  dots(0);
  put(
    ["baby", "teddy", "bunny", "kitty"]
      .map((k) => `<button class="friend" data-k="${k}" aria-label="${k}">${use("care-" + k)}</button>`)
      .join(""),
    (b) => {
      busy = true;
      anim(b, "yes");
      note(523, 0.3);
      speak(`${cap(b.dataset.k)}! Let's take care of ${b.dataset.k}!`);
      later(() => {
        busy = false;
        care(b.dataset.k);
      }, 2300);
    },
  );
  ask("Who needs you?", "Who needs you? Choose a baby or a stuffie!");
};
function care(kind) {
  const name = cap(kind),
    step = CARE[turn],
    right = step.need;
  const others = Object.keys(THING_NAMES).filter(
    (t) => t !== right && !(right === "wipes" && t === "diaper") && !(right === "diaper" && t === "wipes"),
  );
  const tools = shuf([right, ...shuf(others).slice(0, turn < 3 ? 1 : 2)]);
  const room = (o) =>
    `<g transform="translate(60 74) scale(.93)"><g id="friend">${careFigure(kind, o)}</g></g>`;
  stage.innerHTML = `<svg id="room" class="${step.night ? "night" : ""}" viewBox="0 0 400 400" role="img" aria-label="${name}">
    <rect class="wall" width="400" height="400" rx="36"/><path class="floor" d="M0 318H400V364Q400 400 364 400H36Q0 400 0 364Z"/>
    <g class="pane"><rect x="18" y="24" width="84" height="92" rx="14" fill="#fff"/><rect class="sky" x="27" y="33" width="66" height="74" rx="8"/><circle class="sun" cx="60" cy="66" r="15"/><path d="M60 33V107M27 72H93" stroke="#fff" stroke-width="5"/></g>
    <g stroke="#fff" stroke-width="3"><path d="M340 0V38"/><path d="M340 34l7 15l16 2l-12 11l3 16l-14 -8l-14 8l3 -16l-12 -11l16 -2z" fill="#ffd84d" stroke="none"/></g>
    <ellipse cx="200" cy="362" rx="168" ry="25" fill="#ff86b3"/><ellipse cx="200" cy="358" rx="140" ry="17" fill="#ffc0d8"/><g id="who">${room(step.before)}</g></svg>
    <div class="care-tools">${tools.map((t) => `<button data-t="${t}" aria-label="${THING_NAMES[t]}">${use("care-" + t)}</button>`).join("")}</div>`;
  const pic = $("room"),
    who = $("who");
  const give = (b) => {
    if (busy) return;
    const t = b.dataset.t;
    if (t !== right)
      return wrong(
        b,
        `That's the ${THING_NAMES[t]}. ${step.say(name)} ${step.help}`,
        stage.querySelector(`[data-t=${right}]`),
      );
    busy = true;
    b.style.visibility = "hidden";
    who.innerHTML = room(step.after);
    const f = $("friend");
    if (step.pat)
      [0, 450, 900].forEach((ms) =>
        later(() => {
          anim(f, "pat");
          note(170, 0.15, 0, "sine");
        }, ms),
      );
    else if (step.night) f.classList.add("rock");
    else anim(f, "joy");
    if (step.night) {
      ask("Good night!", `Shhh. Good night, ${name}.`);
      // Brahms' Lullaby
      [
        [330, 0.4],
        [330, 0.4],
        [392, 1.2],
        [330, 0.4],
        [330, 0.4],
        [392, 1.2],
        [330, 0.4],
        [392, 0.4],
        [523, 0.8],
        [494, 0.8],
        [440, 0.8],
        [440, 0.4],
        [392, 1.2],
      ].reduce((at, [p, d]) => (note(p, d + 0.3, at, "sine"), at + d), 1.8);
      return next(() => {}, 11500, CARE.length);
    }
    later(
      () => {
        happy();
        ask(step.done);
      },
      step.pat ? 1400 : 250,
    );
    next(() => care(kind), step.pat ? 4200 : 3400, CARE.length);
  };
  // Tap a thing, or drag it onto the baby.
  stage.querySelectorAll(".care-tools button").forEach((b) => {
    let from = null,
      dragged = false;
    b.onpointerdown = (e) => {
      if (busy) return;
      from = [e.clientX, e.clientY];
      dragged = false;
      try {
        b.setPointerCapture(e.pointerId);
      } catch {}
    };
    b.onpointermove = (e) => {
      if (!from) return;
      const x = e.clientX - from[0],
        y = e.clientY - from[1];
      if (Math.hypot(x, y) > 12) dragged = true;
      if (dragged) {
        b.classList.add("held");
        b.style.translate = `${x}px ${y}px`;
      }
    };
    const drop = (e) => {
      if (!from) return;
      from = null;
      b.classList.remove("held");
      b.style.translate = "";
      const r = pic.getBoundingClientRect();
      if (
        dragged &&
        e.type === "pointerup" &&
        e.clientX > r.left &&
        e.clientX < r.right &&
        e.clientY > r.top &&
        e.clientY < r.bottom
      )
        give(b);
    };
    b.onpointerup = b.onpointercancel = drop;
    b.onclick = () => {
      if (!dragged) give(b);
      dragged = false;
    };
  });
  dots(CARE.length);
  ask(step.say(name), `${step.cry ? "Waa, waa! " : ""}${step.say(name)} ${step.help}`);
}
