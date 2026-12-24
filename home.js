// The home page: title, birthday countdown, shells and mermaid colors.
function garden() {
  const n = Math.min(flowers, 12);
  $("garden").innerHTML = Array.from({ length: n }, (_, i) =>
    use("flower", `style="color:${petals[(flowers - n + i) % 5]}"`),
  ).join("");
  $("garden").setAttribute("aria-label", `${flowers} shells found`);
}
function wear() {
  for (const k in dress)
    if (COL[dress[k] - 1]) document.documentElement.style.setProperty("--" + k, COL[dress[k] - 1][1]);
}
function title() {
  document.title = $("title").textContent = `${name}’s learning world`;
  const n = new Date(),
    t = new Date(n.getFullYear(), n.getMonth(), n.getDate()),
    d = new Date(t.getFullYear(), SETTINGS.birthday.month - 1, SETTINGS.birthday.day);
  if (d < t) d.setFullYear(d.getFullYear() + 1);
  const k = Math.round((d - t) / 864e5);
  $("sleeps").textContent = k
    ? `${k} ${k > 1 ? "sleeps" : "sleep"} until your birthday!`
    : `Happy birthday, ${name}!`;
}
