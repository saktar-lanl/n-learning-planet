// The baby, the stuffies and their things, drawn as SVG.
// careFigure draws one friend. Options: face (happy, cry, sleep), diaper (clean, dirty, foam), bottle, rattle, blanket.
function careFigure(kind, o = {}) {
  const [fur, dark, top, topDark] = {
    baby: ["#e0a577", "#cc8f62", "#ffd84d", "#efba27"],
    teddy: ["#b97a45", "#9b6233", "#6fc3f0", "#4da6da"],
    bunny: ["#fbeef4", "#e8cfdd", "#8fd6a4", "#69bd84"],
    kitty: ["#ffab5c", "#ee8f3a", "#c79bf0", "#ab7ae0"],
  }[kind];
  const inner = "#ff9ec4";
  const ears = {
    baby: `<circle cx="78" cy="104" r="15" fill="${fur}"/><circle cx="222" cy="104" r="15" fill="${dark}"/>`,
    teddy: `<circle cx="92" cy="46" r="29" fill="${fur}"/><circle cx="208" cy="46" r="29" fill="${dark}"/><circle cx="92" cy="46" r="15" fill="#f0cfa2"/><circle cx="208" cy="46" r="15" fill="#f0cfa2"/>`,
    bunny: `<ellipse cx="116" cy="2" rx="21" ry="56" fill="${fur}" transform="rotate(-8 116 2)"/><ellipse cx="184" cy="2" rx="21" ry="56" fill="${dark}" transform="rotate(8 184 2)"/><ellipse cx="116" cy="4" rx="10" ry="40" fill="${inner}" transform="rotate(-8 116 4)"/><ellipse cx="184" cy="4" rx="10" ry="40" fill="${inner}" transform="rotate(8 184 4)"/>`,
    kitty: `<path d="M82 82L74 14Q76 6 84 10L138 40Z" fill="${fur}"/><path d="M218 82L226 14Q224 6 216 10L162 40Z" fill="${dark}"/><path d="M92 60L88 30L116 44ZM208 60L212 30L184 44Z" fill="${inner}"/>`,
  }[kind];
  const extra = {
    baby: `<path d="M150 30Q128 8 146 -4Q166 -8 162 10Q156 20 150 14" stroke="#3b2430" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    teddy: `<ellipse cx="150" cy="126" rx="34" ry="27" fill="#f0cfa2"/><ellipse cx="150" cy="113" rx="11" ry="8" fill="#3b2430"/>`,
    bunny: `<path d="M141 111H159L150 121Z" fill="#e8557a"/><path d="M104 124L74 118M104 133L74 137M196 124L226 118M196 133L226 137" stroke="#c9a9ba" stroke-width="4" stroke-linecap="round"/>`,
    kitty: `<path d="M141 111H159L150 121Z" fill="#e8557a"/><path d="M104 124L70 118M104 133L70 137M196 124L230 118M196 133L230 137M136 34L139 54M150 31V54M164 34L161 54" stroke="#b9621b" stroke-width="5" stroke-linecap="round"/>`,
  }[kind];
  const eyes = {
    happy: `<circle cx="121" cy="100" r="9" fill="#24201f"/><circle cx="179" cy="100" r="9" fill="#24201f"/><circle cx="118" cy="96" r="3.500" fill="#fff"/><circle cx="176" cy="96" r="3.500" fill="#fff"/>`,
    cry: `<circle cx="121" cy="100" r="9" fill="#24201f"/><circle cx="179" cy="100" r="9" fill="#24201f"/><circle cx="118" cy="96" r="3.500" fill="#fff"/><circle cx="176" cy="96" r="3.500" fill="#fff"/><path d="M106 86L128 80M194 86L172 80" stroke="#24201f" stroke-width="5" stroke-linecap="round"/><path class="tear" d="M108 112Q118 126 108 132Q98 126 108 112ZM192 112Q202 126 192 132Q182 126 192 112Z" fill="#5ab4f5"/>`,
    sleep: `<path d="M109 100Q121 111 133 100M167 100Q179 111 191 100" stroke="#24201f" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  }[o.face || "happy"];
  const mouth = {
    happy: `<path d="M134 131Q150 152 166 131Z" fill="#a8323f"/>`,
    cry: `<path d="M132 146Q150 122 168 146Z" fill="#a8323f"/>`,
    sleep: `<path d="M142 134Q150 141 158 134" stroke="#a8323f" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  }[o.face || "happy"];
  const mess = {
    dirty: `<path d="M112 258Q150 274 188 258Q184 284 150 286T112 258Z" fill="#b99a45"/><path class="smell" d="M8 272q-13 -13 0 -26t0 -26M26 250q-13 -13 0 -26t0 -26M292 272q-13 -13 0 -26t0 -26M274 250q-13 -13 0 -26t0 -26" stroke="#7fae3a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    foam: `<g fill="#e9f8ff" stroke="#9bd8f2" stroke-width="3"><circle cx="96" cy="250" r="22"/><circle cx="204" cy="250" r="22"/><circle cx="118" cy="276" r="24"/><circle cx="182" cy="276" r="24"/><circle cx="130" cy="244" r="24"/><circle cx="170" cy="244" r="24"/><circle cx="150" cy="270" r="30"/></g>`,
    clean: `<path d="M150 268C141 258 131 265 136 274Q141 281 150 287Q159 281 164 274C169 265 159 258 150 268Z" fill="#ff86b3"/>`,
  }[o.diaper || "clean"];
  return `<g class="legs"><path d="M112 262Q80 270 62 292" stroke="${fur}" stroke-width="36" stroke-linecap="round" fill="none"/><path d="M188 262Q220 270 238 292" stroke="${dark}" stroke-width="36" stroke-linecap="round" fill="none"/><ellipse cx="56" cy="296" rx="24" ry="21" fill="${kind === "baby" ? "#fff" : fur}"/><ellipse cx="244" cy="296" rx="24" ry="21" fill="${kind === "baby" ? "#e6e9f4" : dark}"/></g>
  <path d="M92 176Q150 150 208 176Q230 240 208 272H92Q70 240 92 176Z" fill="${top}"/><path d="M208 176Q230 240 208 272H176Q200 220 184 167Z" fill="${topDark}"/>
  <path d="M80 236Q150 252 220 236Q226 304 150 306T80 236Z" fill="#fff"/><path d="M220 236Q226 304 150 306Q190 284 194 241Z" fill="#dfe5f2"/>${mess}
  <path d="M98 190Q68 204 56 228" stroke="${top}" stroke-width="28" stroke-linecap="round" fill="none"/><path d="M202 190Q232 204 244 228" stroke="${topDark}" stroke-width="28" stroke-linecap="round" fill="none"/><circle cx="52" cy="236" r="17" fill="${fur}"/><circle cx="248" cy="236" r="17" fill="${dark}"/>
  ${o.rattle ? `<g class="shake" transform="translate(196 156) scale(.9)">${THINGS.rattle}</g>` : ""}
  ${o.blanket ? `<path d="M72 176Q150 142 228 176Q264 246 232 300Q150 334 68 300Q36 246 72 176Z" fill="#8a4fd0"/><path d="M228 176Q264 246 232 300Q150 334 68 300Q60 288 56 274Q190 300 200 164Z" fill="#7340b5"/><path d="M76 180Q150 236 226 180" stroke="#c9a6f2" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="#ffd84d"><circle cx="96" cy="236" r="8"/><circle cx="136" cy="262" r="8"/><circle cx="184" cy="242" r="8"/><circle cx="212" cy="276" r="8"/><circle cx="92" cy="284" r="8"/></g>` : ""}
  ${ears}<circle cx="150" cy="96" r="74" fill="${fur}"/><path d="M206 48A74 74 0 0 1 104 154Q200 152 206 48Z" fill="${dark}"/>${extra}${eyes}
  <circle cx="100" cy="122" r="12" fill="#ff7f8f" opacity=".5"/><circle cx="200" cy="122" r="12" fill="#ff7f8f" opacity=".5"/>${mouth}
  ${o.bottle ? `<g class="sip" transform="translate(158 137) rotate(-50) scale(.95) translate(-50 -4)">${THINGS.bottle}</g>` : ""}`;
}
// Everything used to look after them. Each one fits a 100 by 100 square.
const THINGS = {
  bottle: `<path d="M41 12Q50 -2 59 12L62 24H38Z" fill="#ffb27d"/><path d="M30 23H70V36H30Z" fill="#ff5c8a"/><path d="M28 38Q28 36 32 36H68Q72 36 72 38V88Q72 97 63 97H37Q28 97 28 88Z" fill="#dff4ff"/><path d="M28 54H72V88Q72 97 63 97H37Q28 97 28 88Z" fill="#fff"/><path d="M62 36H68Q72 36 72 38V88Q72 97 63 97H54Q62 90 62 36Z" opacity=".12"/><path d="M36 60H48M36 71H48M36 82H48" stroke="#5ab4f5" stroke-width="4" stroke-linecap="round"/>`,
  hand: `<path d="M30 58V26Q30 18 37 18T44 26V18Q44 10 51 10T58 18V24Q58 17 65 17T72 25V34Q72 28 78 28T84 35V64Q84 94 56 94Q40 94 32 82L14 58Q10 50 17 47T30 58Z" fill="#e0a577"/><path d="M44 26V50M58 24V50M72 34V54" stroke="#c08455" stroke-width="4" stroke-linecap="round"/>`,
  wipes: `<path d="M34 44Q30 14 46 20Q56 4 64 20Q78 16 68 44Z" fill="#fff"/><path d="M58 44Q66 30 64 20Q78 16 68 44Z" fill="#dfe5f2"/><path d="M8 48Q8 40 16 40H84Q92 40 92 48V84Q92 92 84 92H16Q8 92 8 84Z" fill="#5ac8c0"/><path d="M80 40H84Q92 40 92 48V84Q92 92 84 92H64Q82 78 80 40Z" fill="#3faaa2"/><ellipse cx="50" cy="44" rx="25" ry="6" fill="#2b827b"/><path d="M36 42Q50 48 66 42L64 30H38Z" fill="#fff"/><path d="M50 60Q62 74 50 82Q38 74 50 60Z" fill="#fff"/>`,
  diaper: `<path d="M6 24H94V46Q74 50 68 84Q50 92 32 84Q26 50 6 46Z" fill="#fff"/><path d="M94 24V46Q74 50 68 84Q60 88 50 88Q72 60 74 24Z" fill="#dfe5f2"/><path d="M4 28H22V41H4ZM78 28H96V41H78Z" fill="#5ab4f5"/><path d="M50 46C43 38 35 44 39 51Q43 57 50 62Q57 57 61 51C65 44 57 38 50 46Z" fill="#ff86b3"/>`,
  rattle: `<path d="M50 52V84" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="50" cy="88" r="10" fill="none" stroke="#5ab4f5" stroke-width="6"/><circle cx="50" cy="32" r="28" fill="#ff5c8a"/><path d="M23 26H77V40H23Z" fill="#ffd84d"/><path d="M70 12A28 28 0 0 1 34 55Q70 54 70 12Z" opacity=".14"/><circle cx="40" cy="16" r="5" fill="#fff"/>`,
  blanket: `<path d="M10 34Q10 22 22 22H78Q90 22 90 34V82H10Z" fill="#8a4fd0"/><path d="M10 50H90M10 66H90" stroke="#7340b5" stroke-width="4"/><path d="M8 80H92V90H8Z" fill="#c9a6f2"/><path d="M58 22H78Q90 22 90 34V82H58Z" fill="#a673e6"/><g fill="#ffd84d"><circle cx="26" cy="37" r="5"/><circle cx="44" cy="58" r="5"/><circle cx="24" cy="72" r="4"/><circle cx="74" cy="42" r="5"/><circle cx="74" cy="70" r="5"/></g>`,
  moon: `<path d="M64 8A44 44 0 1 0 92 64A36 36 0 0 1 64 8Z" fill="#ffd84d"/><path d="M92 64A44 44 0 0 1 22 82Q62 96 92 64Z" fill="#efba27"/><path d="M34 50Q40 56 46 50M44 70Q52 76 58 68" stroke="#8a5a10" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M80 12L84 22L94 24L86 31L88 41L80 35L72 41L74 31L66 24L76 22Z" fill="#fff"/>`,
};
document.body.insertAdjacentHTML(
  "afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
${["baby", "teddy", "bunny", "kitty"].map((k) => `<symbol id="care-${k}" viewBox="0 -60 300 390">${careFigure(k)}</symbol>`).join("")}
${Object.keys(THINGS)
  .map((k) => `<symbol id="care-${k}" viewBox="0 0 100 100">${THINGS[k]}</symbol>`)
  .join("")}
</svg>`,
);
