// Faces for the Feelings activity and the child for My body, drawn as SVG.
{
  const face = (id, color, dark, inner) =>
    `<symbol id="${id}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="${color}"/><path d="M85 22A45 45 0 0 1 20 82Q84 84 85 22Z" fill="${dark}"/><g stroke="#24201f" stroke-width="5" fill="none" stroke-linecap="round">${inner}</g></symbol>`;
  const eyes =
    '<g fill="#24201f" stroke="none"><circle cx="33" cy="44" r="6.500"/><circle cx="67" cy="44" r="6.500"/></g><g fill="#fff" stroke="none"><circle cx="31" cy="41" r="2.300"/><circle cx="65" cy="41" r="2.300"/></g>';
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
${face("happy", "#ffd33d", "#f4b41f", eyes + '<path d="M28 60Q50 90 72 60Z" fill="#a8323f"/>')}
${face("sad", "#7db7f5", "#5a99e0", eyes + '<path d="M32 76Q50 58 68 76M24 32L38 28M76 32L62 28"/><path d="M72 54Q82 68 72 72Q62 68 72 54Z" fill="#fff" stroke="none"/>')}
${face("angry", "#f5705c", "#d94f3d", eyes + '<path d="M22 28L42 36M78 28L58 36M34 74Q50 62 66 74"/>')}
${face("sleepy", "#c3a4ee", "#a582da", '<path d="M24 46Q33 54 42 46M58 46Q67 54 76 46"/><ellipse cx="50" cy="70" rx="7" ry="8" fill="#6b3f9e" stroke="none"/><path d="M72 10H84L72 24H84" stroke="#fff" stroke-width="4"/>')}
${face("surprised", "#ffb05c", "#ec9238", eyes + '<path d="M24 28Q33 20 42 28M58 28Q67 20 76 28"/><ellipse cx="50" cy="71" rx="10" ry="13" fill="#a8323f" stroke="none"/>')}
${face("silly", "#8fdc7c", "#6dc05a", '<circle cx="33" cy="42" r="6.500" fill="#24201f" stroke="none"/><path d="M58 44Q67 36 76 44M28 60Q50 76 72 60"/><path d="M46 67H64V78Q64 88 55 88T46 78Z" fill="#ff7f9e" stroke="none"/>')}
</svg>`,
  );
}
