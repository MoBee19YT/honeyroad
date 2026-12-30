/* The player on Home: a plain block figure seen from the front, drawn only as a dark yellow outline.
   SPOTS are the places on him that hold gear (centre and width in his 440 x 586 picture). */
const MAN = (() => {
  const U = 104, W = 440, H = 586, box = (x, y, w, h, r = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="#1a1710" stroke="#e39a00" stroke-width="6">${box(158, 9, 124, 121, 36)}${box(12, 130, U, 2 * U)}${box(324, 130, U, 2 * U)}${box(116, 338, U, 2 * U)}${box(220, 338, U, 2 * U)}${box(116, 130, 2 * U, 2 * U)}</g></svg>`;
  const SPOTS = { mask: ['Masks', 220, 68, 108], guardR: ['Guards', 64, 176, 94], guardL: ['Guards', 376, 176, 94], bag: ['Canisters', 220, 196, 116], belt: ['Belts', 220, 312, 100], tool: ['Dippers', 64, 308, 108], glide: ['Gliders', 376, 308, 108], boots: ['Boots', 220, 508, 112] };
  return { svg, SPOTS, W, H };
})();
