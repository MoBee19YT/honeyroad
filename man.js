/* The player on the Gear page: a plain block figure seen from the front, drawn only as a dark yellow outline.
   SPOTS are the places on him, and beside him, that hold gear (centre and width in his 440 x 560 picture). */
const MAN = (() => {
  const U = 104, W = 440, H = 560, box = (x, y, w, h, r = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="#1a1710" stroke="#e39a00" stroke-width="6">${box(158, 9, 124, 121, 36)}${box(12, 130, U, 2 * U)}${box(324, 130, U, 2 * U)}${box(116, 338, U, 2 * U)}${box(220, 338, U, 2 * U)}${box(116, 130, 2 * U, 2 * U)}</g></svg>`;
  const SPOTS = { mask: ['Hat', 220, 70, 104], guardR: ['Right shoulder', 64, 178, 90], guardL: ['Left shoulder', 376, 178, 90], bag: ['Bag', 220, 200, 116], belt: ['Belt', 220, 306, 94], tool: ['Hand', 64, 300, 104], glide: ['Glider', 376, 300, 104], boots: ['Boots', 220, 502, 104], spray: ['Sprinkler', 56, 470, 96], plant: ['Planter', 384, 470, 96] };
  return { svg, SPOTS, W, H };
})();
