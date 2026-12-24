// Starts the site and opens the activity named in the address, such as #count.
function route() {
  timers.forEach(clearTimeout);
  timers = [];
  busy = false;
  turn = 0;
  last = "";
  try {
    speechSynthesis.cancel();
  } catch {}
  const h = location.hash.slice(1);
  game = Object.hasOwn(G, h) ? h : "";
  const names = h === "name"; // the page for her name and the voice
  $("scene").hidden = !!game || names;
  $("grownups").hidden = !names;
  $("play").hidden = !game;
  if (game) {
    $("play").dataset.g = game;
    scrollTo(0, 0);
    G[game]();
  } else {
    title();
    stage.innerHTML = "";
    scrollTo(0, 0);
  }
}
$("hear").onclick = () => speak(said);
$("kid").value = name;
$("voice").checked = talk;
$("kid").oninput = (e) => {
  name = e.target.value.trim() || SETTINGS.childName;
  save("name", name);
  title();
};
$("say").value = say;
$("say").oninput = (e) => {
  say = e.target.value;
  save("say", say);
};
$("voice").onchange = (e) => {
  talk = e.target.checked;
  save("voice", talk ? 1 : 0);
};
$("clear").onclick = () => {
  flowers = 0;
  save("flowers", 0);
  garden();
};
addEventListener("hashchange", route);
wear();
title();
garden();
route();
