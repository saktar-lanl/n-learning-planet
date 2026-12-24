// Shared tools: saving, voice, sounds, prompts, hints and rewards.
const $ = (i) => document.getElementById(i),
  stage = $("stage"),
  load = (k, d) => {
    try {
      return localStorage.getItem("meadow-" + k) ?? d;
    } catch {
      return d;
    }
  },
  save = (k, v) => {
    try {
      localStorage.setItem("meadow-" + k, v);
    } catch {}
  },
  shuf = (a) => {
    a = [...a];
    for (let i = a.length; i > 1; ) {
      const j = (Math.random() * i--) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  use = (id, x = "") => `<svg ${x} aria-hidden="true"><use href="#${id}"/></svg>`,
  petals = ["#ff4f7b", "#8a4fd0", "#ff8a2b", "#2f7de1", "#fff"];
let say = load("say", ""),
  dress = { tail: 0, hair: 0, top: 0, crown: 0 };
try {
  dress = { ...dress, ...JSON.parse(load("dress", "{}")) };
} catch {}
let name = load("name", "").trim() || SETTINGS.childName,
  flowers = +load("flowers", 0) || 0,
  talk = load("voice", "1") === "1",
  timers = [],
  busy = false,
  turn = 0,
  said = "",
  game = "",
  ac;

const later = (f, ms) => timers.push(setTimeout(f, ms));
function speak(t) {
  const s = window.speechSynthesis;
  if (!s || !talk) return;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "en-US";
    u.rate = 0.85;
    u.pitch = 1.2;
    s.speak(u);
  } catch {}
}
function note(f, d = 0.5, at = 0, type = "triangle") {
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(),
      g = ac.createGain(),
      t = ac.currentTime + at;
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + d + 0.05);
  } catch {}
}
const happy = () => [523, 659, 784].forEach((f, i) => note(f, 0.35, i * 0.09));
function anim(b, c) {
  b.classList.remove(c);
  void b.offsetWidth;
  b.classList.add(c);
}
function ask(t, spoken = t) {
  $("ask").textContent = t;
  said = spoken;
  speak(spoken);
}
function dots(n = 5) {
  $("dots").innerHTML = n
    ? Array.from({ length: n }, (_, i) => `<i class="${i < turn ? "on" : ""}"></i>`).join("")
    : "";
}
function put(html, pick) {
  stage.innerHTML = html;
  stage.querySelectorAll("button").forEach(
    (b) =>
      (b.onclick = () => {
        if (!busy) pick(b);
      }),
  );
}
function next(f, ms = 1900, total = 5) {
  busy = true;
  turn++;
  dots(total);
  later(() => {
    busy = false;
    turn >= total ? win() : f();
  }, ms);
}
function wrong(b, t, target) {
  anim(b, "no");
  note(262, 0.25);
  speak(t);
  if (target) later(() => anim(target, "yes"), 900);
}
const voiced = () => say.trim() || name,
  cap = (t) => t[0].toUpperCase() + t.slice(1);
function win() {
  const c = petals[flowers % 5];
  flowers++;
  save("flowers", flowers);
  garden();
  $("dots").innerHTML = "";
  busy = false;
  stage.innerHTML = `<div id="win">${use("flower", `style="color:${c}"`)}<p></p><div><button class="round" aria-label="Play again">${use("iagain")}</button><a class="round" href="#home" aria-label="Back home">${use("ihome")}</a></div></div>`;
  const t = `Well done, ${name}!`;
  stage.querySelector("p").textContent = "You found a shell!";
  stage.querySelector("button").onclick = route;
  [523, 659, 784, 1047].forEach((f, i) => note(f, 0.5, i * 0.14));
  $("ask").textContent = t;
  said = `Well done, ${voiced()}! You found a shell!`;
  later(() => speak(said), 500);
}

let last = "";
const fresh = (a) => {
  const x = shuf(a.filter((v) => v !== last))[0];
  last = x;
  return x;
};

// Makes a part of a drawing work like a button, with a tap or the keyboard.
function tappable(el, label, f) {
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.setAttribute("aria-label", label);
  el.addEventListener("click", f);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      f();
    }
  });
}
// Meet six things, then find the one that is called. Used by Sea friends, Farm, Fruit and Feelings.
function meet(LIST, hello, question = (n) => `Where is the ${n}?`, other = (n) => `That's the ${n}.`) {
  const met = new Set();
  let want = null;
  dots(0);
  const find = () => {
    want = fresh(LIST.map((a) => a[0]));
    const few = [want, ...shuf(LIST.map((a) => a[0]).filter((n) => n !== want)).slice(0, turn < 2 ? 1 : 2)];
    stage.querySelectorAll(".an").forEach((b) => (b.hidden = !few.includes(b.dataset.n)));
    ask(question(want));
  };
  put(
    LIST.map(
      ([n]) => `<button class="an" data-n="${n}" aria-label="${n}" style="color:#ff5c8a">${use(n)}</button>`,
    ).join(""),
    (b) => {
      const n = b.dataset.n,
        s = LIST.find((a) => a[0] === n)[1];
      if (!want) {
        anim(b, "yes");
        note(440, 0.2);
        met.add(n);
        ask(`${cap(n)}! ${s}`);
        if (met.size === LIST.length) {
          busy = true;
          later(() => {
            busy = false;
            dots();
            find();
          }, 2600);
        }
      } else if (n === want) {
        anim(b, "yes");
        happy();
        ask(s, `Yes! ${cap(n)}! ${s}`);
        next(find, 2300);
      } else wrong(b, `${other(n)} ${question(want)}`, stage.querySelector(`[data-n=${want}]`));
    },
  );
  ask(hello);
}

// Every activity adds itself to this list.
const G = {};
