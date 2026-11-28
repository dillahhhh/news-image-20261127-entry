// art.ts — illustrations for news-image-20261127 entry (Friday 27 Nov 2026).
// Plain JavaScript (type-stripped .ts), no imports, no randomness.
// Every function draws ONLY inside its (x, y, w, h) box.
// g API: px(x,y,c) rect(x,y,w,h,c) circle(cx,cy,r,c) tri(x1,y1,x2,y2,x3,y3,c)
//        line(x1,y1,x2,y2,c,w).  Colors are [r,g,b] arrays. Origin top-left.
// Scenes are big simple geometric shapes, no human figures.

const BLACK = [18, 18, 20];
const DARK = [38, 38, 44];
const GREY = [90, 90, 96];
const LIGHTGREY = [150, 150, 155];
const WHITE = [245, 244, 238];
const ORANGE = [255, 122, 26];
const YELLOW = [255, 196, 66];
const RED = [214, 48, 32];
const DARKBLUE = [16, 34, 68];
const MIDBLUE = [36, 68, 120];
const LIGHTBLUE = [96, 140, 190];
const SKYBLUE = [150, 190, 220];
const GREEN = [74, 140, 60];
const SAND = [214, 164, 96];
const STEEL = [88, 104, 126];
const STEELLIGHT = [140, 158, 182];
const NAVY = [16, 35, 63];
const GOLD = [232, 182, 76];
const TEAL = [0, 128, 128];

// ---------------------------------------------------------------------------
// 1. LEAD — US jet disables a bulk carrier in the Gulf of Oman at dusk.
// Big dark hull, explosion at the stern, jet silhouette above, orange sun.
// ---------------------------------------------------------------------------
export function drawShip(g, x, y, w, h) {
  // Dusk sky: orange bands fading to purple at the top.
  const bands = 5;
  for (let i = 0; i < bands; i++) {
    const t = i / (bands - 1); // 0 top -> 1 bottom
    const c = [
      Math.round(70 + 185 * t),
      Math.round(40 + 90 * t),
      Math.round(90 + 10 * t),
    ];
    g.rect(x, y + Math.floor((i * h) / bands), w, Math.ceil(h / bands) + 1, c);
  }
  // Sea, bottom third.
  const seaY = y + Math.floor(h * 0.66);
  g.rect(x, seaY, w, h - Math.floor(h * 0.66), [20, 52, 96]);
  // NO sun in this scene: the blast must be the only orange disc, or the
  // picture reads as a sunset, not a strike.
  // Jet, upper centre, the SUBJECT of the scene: a big WHITE delta-wing
  // aircraft (fuselage + swept wing + tailfin) flying left-to-right and
  // diving at the stern, drawn with a dark 2px shadow copy behind it so
  // the white shape pops off the purple dusk sky. ~0.28w long, so it
  // still reads as a jet at a 300px thumbnail.
  const jx = x + Math.floor(w * 0.40), jy = y + Math.floor(h * 0.20);
  // Long bright white contrail from the tail, up-left (drawn first).
  g.line(jx - Math.floor(w * 0.13), jy, x + Math.floor(w * 0.02), jy - Math.floor(h * 0.08), WHITE, 4);
  // Fuselage: long slender dart, nose right.
  g.tri(jx + Math.floor(w * 0.15) + 2, jy + 2, jx - Math.floor(w * 0.13) + 2, jy - Math.floor(h * 0.05) + 2, jx - Math.floor(w * 0.13) + 2, jy + Math.floor(h * 0.05) + 2, DARK);
  g.tri(jx + Math.floor(w * 0.15), jy, jx - Math.floor(w * 0.13), jy - Math.floor(h * 0.05), jx - Math.floor(w * 0.13), jy + Math.floor(h * 0.05), WHITE);
  // Main delta wing, swept back below the fuselage.
  g.tri(jx + Math.floor(w * 0.03) + 2, jy + Math.floor(h * 0.01) + 2, jx - Math.floor(w * 0.09) + 2, jy + Math.floor(h * 0.17) + 2, jx + Math.floor(w * 0.07) + 2, jy + Math.floor(h * 0.01) + 2, DARK);
  g.tri(jx + Math.floor(w * 0.03), jy + Math.floor(h * 0.01), jx - Math.floor(w * 0.09), jy + Math.floor(h * 0.17), jx + Math.floor(w * 0.07), jy + Math.floor(h * 0.01), WHITE);
  // Tailfin, vertical at the tail.
  g.tri(jx - Math.floor(w * 0.08) + 2, jy - Math.floor(h * 0.01) + 2, jx - Math.floor(w * 0.12) + 2, jy - Math.floor(h * 0.15) + 2, jx - Math.floor(w * 0.04) + 2, jy - Math.floor(h * 0.01) + 2, DARK);
  g.tri(jx - Math.floor(w * 0.08), jy - Math.floor(h * 0.01), jx - Math.floor(w * 0.12), jy - Math.floor(h * 0.15), jx - Math.floor(w * 0.04), jy - Math.floor(h * 0.01), WHITE);
  // Big layered explosion at the stern (right end of the hull), with
  // grey smoke puffs rising above it — the blast, not a second sun.
  const fx = x + Math.floor(w * 0.76);
  const hullY = seaY - Math.floor(h * 0.10);
  // Missile trail: bright orange streak from the jet's nose diving to
  // the stern blast, yellow missile dot part-way down it. Drawn before
  // the blast circles so its tip tucks into the explosion.
  const mx0 = jx + Math.floor(w * 0.15), my0 = jy + Math.floor(h * 0.01);
  const mx1 = fx - Math.floor(w * 0.06), my1 = hullY - Math.floor(h * 0.16);
  g.line(mx0, my0, mx1, my1, ORANGE, 4);
  g.circle(mx0 + Math.floor((mx1 - mx0) * 0.62), my0 + Math.floor((my1 - my0) * 0.62), 3, YELLOW);
  g.circle(fx + Math.floor(w * 0.02), hullY - Math.floor(h * 0.26), Math.floor(w * 0.045), GREY);
  g.circle(fx - Math.floor(w * 0.03), hullY - Math.floor(h * 0.32), Math.floor(w * 0.035), LIGHTGREY);
  g.circle(fx, hullY - Math.floor(h * 0.10), Math.floor(w * 0.070), RED);
  g.circle(fx, hullY - Math.floor(h * 0.08), Math.floor(w * 0.050), ORANGE);
  g.circle(fx, hullY - Math.floor(h * 0.05), Math.floor(w * 0.032), YELLOW);
  // Tall dark hull: long rectangle with raked bow (left).
  const hullH = Math.floor(h * 0.24);
  g.rect(x + Math.floor(w * 0.10), hullY, Math.floor(w * 0.74), hullH, [24, 24, 30]);
  g.tri(
    x + Math.floor(w * 0.02), hullY + Math.floor(hullH / 2),
    x + Math.floor(w * 0.10), hullY,
    x + Math.floor(w * 0.10), hullY + hullH,
    [24, 24, 30]
  );
  // White superstructure block with portholes, mid-ship.
  const sw = Math.floor(w * 0.14), sh = Math.floor(h * 0.20);
  const sx = x + Math.floor(w * 0.40), sy = hullY - sh;
  g.rect(sx, sy, sw, sh, WHITE);
  g.rect(sx + Math.floor(sw * 0.25), sy - Math.floor(h * 0.07), Math.floor(sw * 0.5), Math.floor(h * 0.07), STEEL);
  for (let i = 0; i < 3; i++) {
    g.rect(sx + Math.floor(sw * (0.14 + i * 0.30)), sy + Math.floor(sh * 0.30), Math.floor(sw * 0.14), Math.floor(sh * 0.28), NAVY);
  }
  // Red waterline stripe.
  g.rect(x + Math.floor(w * 0.08), hullY + hullH - 3, Math.floor(w * 0.76), 3, RED);
  // Wave lines.
  g.line(x + Math.floor(w * 0.05), seaY + Math.floor(h * 0.14), x + Math.floor(w * 0.30), seaY + Math.floor(h * 0.14), LIGHTBLUE, 2);
  g.line(x + Math.floor(w * 0.62), seaY + Math.floor(h * 0.20), x + Math.floor(w * 0.95), seaY + Math.floor(h * 0.20), LIGHTBLUE, 2);
}

// ---------------------------------------------------------------------------
// 2. Hackers breach the Air Force's Cloud One: server rack + white cloud
// split by a red lightning bolt.
// ---------------------------------------------------------------------------
export function drawCloudBreach(g, x, y, w, h) {
  g.rect(x, y, w, h, DARKBLUE);
  // Server rack, left: dark cabinet with blinking lights.
  const rx = x + Math.floor(w * 0.06), rw = Math.floor(w * 0.20);
  g.rect(rx, y + Math.floor(h * 0.14), rw, Math.floor(h * 0.72), DARK);
  for (let i = 0; i < 4; i++) {
    const ly = y + Math.floor(h * (0.22 + i * 0.16));
    g.rect(rx + 3, ly, rw - 6, 2, STEELLIGHT);
    g.circle(rx + rw - 6, ly + 1, 2, i % 2 ? GREEN : YELLOW);
  }
  // Big white cloud, centre-right: three circles + base.
  const cx = x + Math.floor(w * 0.58), cy = y + Math.floor(h * 0.42);
  g.circle(cx - Math.floor(w * 0.10), cy, Math.floor(w * 0.09), WHITE);
  g.circle(cx, cy - Math.floor(h * 0.12), Math.floor(w * 0.11), WHITE);
  g.circle(cx + Math.floor(w * 0.10), cy, Math.floor(w * 0.09), WHITE);
  g.rect(cx - Math.floor(w * 0.19), cy, Math.floor(w * 0.38), Math.floor(h * 0.14), WHITE);
  // Red lightning bolt splitting the cloud.
  const bx = cx + Math.floor(w * 0.02), by = cy - Math.floor(h * 0.10);
  g.line(bx, by, bx - Math.floor(w * 0.04), by + Math.floor(h * 0.18), RED, 4);
  g.line(bx - Math.floor(w * 0.04), by + Math.floor(h * 0.18), bx + Math.floor(w * 0.03), by + Math.floor(h * 0.18), RED, 4);
  g.line(bx + Math.floor(w * 0.03), by + Math.floor(h * 0.18), bx - Math.floor(w * 0.02), by + Math.floor(h * 0.36), RED, 4);
}

// ---------------------------------------------------------------------------
// 3. Bank failure: classical bank facade with a red down arrow.
// ---------------------------------------------------------------------------
export function drawBank(g, x, y, w, h) {
  g.rect(x, y, w, h, [232, 226, 210]);
  // Pediment (triangle) + entablature.
  g.tri(x + Math.floor(w * 0.08), y + Math.floor(h * 0.34), x + Math.floor(w * 0.62), y + Math.floor(h * 0.34), x + Math.floor(w * 0.35), y + Math.floor(h * 0.08), NAVY);
  g.rect(x + Math.floor(w * 0.08), y + Math.floor(h * 0.34), Math.floor(w * 0.54), Math.floor(h * 0.06), NAVY);
  // Three columns.
  for (let i = 0; i < 3; i++) {
    const cx = x + Math.floor(w * (0.14 + i * 0.20));
    g.rect(cx, y + Math.floor(h * 0.40), Math.floor(w * 0.07), Math.floor(h * 0.40), WHITE);
    g.rect(cx - 2, y + Math.floor(h * 0.40), Math.floor(w * 0.07) + 4, Math.floor(h * 0.03), GOLD);
  }
  // Steps.
  g.rect(x + Math.floor(w * 0.06), y + Math.floor(h * 0.82), Math.floor(w * 0.58), Math.floor(h * 0.05), GREY);
  g.rect(x + Math.floor(w * 0.04), y + Math.floor(h * 0.88), Math.floor(w * 0.62), Math.floor(h * 0.05), DARK);
  // Red down arrow, right side.
  const ax = x + Math.floor(w * 0.80), ay = y + Math.floor(h * 0.16);
  g.rect(ax, ay, Math.floor(w * 0.06), Math.floor(h * 0.42), RED);
  g.tri(ax - Math.floor(w * 0.06), ay + Math.floor(h * 0.42), ax + Math.floor(w * 0.12), ay + Math.floor(h * 0.42), ax + Math.floor(w * 0.03), ay + Math.floor(h * 0.62), RED);
}

// ---------------------------------------------------------------------------
// 4. China stocks soar: ascending green bars + gold arrow (small cell).
// ---------------------------------------------------------------------------
export function drawStocks(g, x, y, w, h) {
  g.rect(x, y, w, h, NAVY);
  const bars = [0.25, 0.45, 0.65, 0.90];
  for (let i = 0; i < 4; i++) {
    const bw = Math.floor(w * 0.16);
    const bx = x + Math.floor(w * (0.08 + i * 0.22));
    const bh = Math.floor(h * bars[i]);
    g.rect(bx, y + h - bh - 2, bw, bh, GREEN);
  }
  g.line(x + Math.floor(w * 0.08), y + Math.floor(h * 0.30), x + Math.floor(w * 0.90), y + Math.floor(h * 0.08), GOLD, 3);
  g.tri(x + Math.floor(w * 0.90), y + Math.floor(h * 0.08), x + Math.floor(w * 0.78), y + Math.floor(h * 0.06), x + Math.floor(w * 0.88), y + Math.floor(h * 0.20), GOLD);
}

// ---------------------------------------------------------------------------
// 5. Germany defence budget: gold shield with a star on navy (small cell).
// ---------------------------------------------------------------------------
export function drawShield(g, x, y, w, h) {
  g.rect(x, y, w, h, MIDBLUE);
  const sx = x + Math.floor(w * 0.32), sw = Math.floor(w * 0.36);
  const sy = y + Math.floor(h * 0.08), sh = Math.floor(h * 0.78);
  g.rect(sx, sy, sw, Math.floor(sh * 0.62), GOLD);
  g.tri(sx, sy + Math.floor(sh * 0.62), sx + sw, sy + Math.floor(sh * 0.62), sx + Math.floor(sw / 2), sy + sh, GOLD);
  g.circle(sx + Math.floor(sw / 2), sy + Math.floor(sh * 0.30), Math.floor(w * 0.07), NAVY);
}

// ---------------------------------------------------------------------------
// 6. Spain votes: blue ballot box, white paper, red check (small cell).
// ---------------------------------------------------------------------------
export function drawBallot(g, x, y, w, h) {
  g.rect(x, y, w, h, [232, 226, 210]);
  // Paper sticking out of the slot.
  g.rect(x + Math.floor(w * 0.42), y + Math.floor(h * 0.04), Math.floor(w * 0.16), Math.floor(h * 0.30), WHITE);
  g.line(x + Math.floor(w * 0.45), y + Math.floor(h * 0.12), x + Math.floor(w * 0.55), y + Math.floor(h * 0.12), GREY, 1);
  g.line(x + Math.floor(w * 0.45), y + Math.floor(h * 0.20), x + Math.floor(w * 0.55), y + Math.floor(h * 0.20), GREY, 1);
  // Box.
  g.rect(x + Math.floor(w * 0.22), y + Math.floor(h * 0.34), Math.floor(w * 0.56), Math.floor(h * 0.56), MIDBLUE);
  g.rect(x + Math.floor(w * 0.22), y + Math.floor(h * 0.34), Math.floor(w * 0.56), Math.floor(h * 0.06), NAVY);
  // Red check on the box front.
  g.line(x + Math.floor(w * 0.32), y + Math.floor(h * 0.66), x + Math.floor(w * 0.44), y + Math.floor(h * 0.78), RED, 3);
  g.line(x + Math.floor(w * 0.44), y + Math.floor(h * 0.78), x + Math.floor(w * 0.68), y + Math.floor(h * 0.50), RED, 3);
}

// ---------------------------------------------------------------------------
// 7. EU summit: blue field, circle of twelve gold stars (small cell).
// ---------------------------------------------------------------------------
export function drawEU(g, x, y, w, h) {
  g.rect(x, y, w, h, MIDBLUE);
  const cx = x + Math.floor(w / 2), cy = y + Math.floor(h / 2);
  const r = Math.floor(Math.min(w, h) * 0.32);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    g.circle(cx + Math.round(Math.cos(a) * r), cy + Math.round(Math.sin(a) * r), 3, GOLD);
  }
}

// ---------------------------------------------------------------------------
// 8. Kuwait drone was Iranian-made: grey quadcopter + orange burst below.
// ---------------------------------------------------------------------------
export function drawDrone(g, x, y, w, h) {
  // Sky bands: pale blue to warm sand.
  g.rect(x, y, w, Math.floor(h * 0.6), SKYBLUE);
  g.rect(x, y + Math.floor(h * 0.6), w, h - Math.floor(h * 0.6), SAND);
  // Rotor discs: wide flat bars, clearly four of them.
  const ry = y + Math.floor(h * 0.18);
  for (const dx of [0.18, 0.38, 0.62, 0.82]) {
    g.rect(x + Math.floor(w * (dx - 0.09)), ry, Math.floor(w * 0.18), Math.floor(h * 0.07), GREY);
  }
  // Arms: two crossing bars from the body to the rotors.
  const cy = y + Math.floor(h * 0.34);
  g.line(x + Math.floor(w * 0.18), ry + 2, x + Math.floor(w * 0.82), cy, DARK, 3);
  g.line(x + Math.floor(w * 0.82), ry + 2, x + Math.floor(w * 0.18), cy, DARK, 3);
  // Body: big dark lozenge with a red eye.
  g.rect(x + Math.floor(w * 0.40), cy - Math.floor(h * 0.08), Math.floor(w * 0.20), Math.floor(h * 0.18), DARK);
  g.circle(x + Math.floor(w * 0.50), cy + Math.floor(h * 0.01), Math.floor(w * 0.035), RED);
  // Orange burst below (impact).
  g.circle(x + Math.floor(w * 0.50), y + Math.floor(h * 0.82), Math.floor(w * 0.08), ORANGE);
  g.circle(x + Math.floor(w * 0.58), y + Math.floor(h * 0.86), Math.floor(w * 0.05), YELLOW);
}

// ---------------------------------------------------------------------------
// 9. Thanksgiving storms: dark cloud, lightning, rain, tilted power pole.
// ---------------------------------------------------------------------------
export function drawStorm(g, x, y, w, h) {
  g.rect(x, y, w, h, [70, 76, 92]);
  // Cloud: dark grey blobs, top.
  g.circle(x + Math.floor(w * 0.30), y + Math.floor(h * 0.22), Math.floor(w * 0.12), DARK);
  g.circle(x + Math.floor(w * 0.50), y + Math.floor(h * 0.16), Math.floor(w * 0.14), DARK);
  g.circle(x + Math.floor(w * 0.68), y + Math.floor(h * 0.24), Math.floor(w * 0.11), DARK);
  g.rect(x + Math.floor(w * 0.18), y + Math.floor(h * 0.22), Math.floor(w * 0.62), Math.floor(h * 0.12), DARK);
  // Lightning bolt.
  const lx = x + Math.floor(w * 0.50);
  g.line(lx, y + Math.floor(h * 0.34), lx - Math.floor(w * 0.06), y + Math.floor(h * 0.58), YELLOW, 3);
  g.line(lx - Math.floor(w * 0.06), y + Math.floor(h * 0.58), lx + Math.floor(w * 0.02), y + Math.floor(h * 0.58), YELLOW, 3);
  g.line(lx + Math.floor(w * 0.02), y + Math.floor(h * 0.58), lx - Math.floor(w * 0.04), y + Math.floor(h * 0.82), YELLOW, 3);
  // Rain streaks.
  for (const dx of [0.12, 0.26, 0.74, 0.88]) {
    g.line(x + Math.floor(w * dx), y + Math.floor(h * 0.42), x + Math.floor(w * (dx - 0.03)), y + Math.floor(h * 0.62), LIGHTBLUE, 1);
  }
  // Tilted power pole + sagging wire, right.
  const px = x + Math.floor(w * 0.84);
  g.line(px, y + Math.floor(h * 0.30), px + Math.floor(w * 0.06), y + Math.floor(h * 0.95), DARK, 3);
  g.line(px - Math.floor(w * 0.10), y + Math.floor(h * 0.36), px + Math.floor(w * 0.10), y + Math.floor(h * 0.30), DARK, 2);
}

// ---------------------------------------------------------------------------
// 10. Gaza strikes: dusk skyline, smoke column, orange glow at the base.
// ---------------------------------------------------------------------------
export function drawGaza(g, x, y, w, h) {
  g.rect(x, y, w, Math.floor(h * 0.7), [120, 62, 40]);
  g.rect(x, y + Math.floor(h * 0.7), w, h - Math.floor(h * 0.7), [52, 36, 26]);
  // Buildings.
  const bw = Math.floor(w * 0.16);
  const heights = [0.42, 0.58, 0.34];
  for (let i = 0; i < 3; i++) {
    const bx = x + Math.floor(w * (0.08 + i * 0.24));
    const bh = Math.floor(h * heights[i]);
    g.rect(bx, y + Math.floor(h * 0.7) - bh, bw, bh, DARK);
  }
  // Smoke column above the middle building.
  const sx = x + Math.floor(w * 0.40);
  g.circle(sx, y + Math.floor(h * 0.10), Math.floor(w * 0.06), GREY);
  g.circle(sx + Math.floor(w * 0.04), y + Math.floor(h * 0.04), Math.floor(w * 0.05), LIGHTGREY);
  // Orange glow at the base.
  g.circle(x + Math.floor(w * 0.40), y + Math.floor(h * 0.68), Math.floor(w * 0.07), ORANGE);
  g.circle(x + Math.floor(w * 0.40), y + Math.floor(h * 0.68), Math.floor(w * 0.04), YELLOW);
}

// ---------------------------------------------------------------------------
// 11. France recession: descending red line over falling grey bars.
// ---------------------------------------------------------------------------
export function drawRecession(g, x, y, w, h) {
  g.rect(x, y, w, h, [232, 226, 210]);
  const bars = [0.72, 0.58, 0.44, 0.30];
  for (let i = 0; i < 4; i++) {
    const bw = Math.floor(w * 0.16);
    const bx = x + Math.floor(w * (0.08 + i * 0.22));
    const bh = Math.floor(h * bars[i]);
    g.rect(bx, y + h - bh - 2, bw, bh, STEEL);
  }
  g.line(x + Math.floor(w * 0.08), y + Math.floor(h * 0.22), x + Math.floor(w * 0.90), y + Math.floor(h * 0.68), RED, 3);
  g.tri(x + Math.floor(w * 0.90), y + Math.floor(h * 0.68), x + Math.floor(w * 0.78), y + Math.floor(h * 0.62), x + Math.floor(w * 0.88), y + Math.floor(h * 0.80), RED);
}

// ---------------------------------------------------------------------------
// 12. Black Friday: gold shopping bag with a red tag (small cell).
// ---------------------------------------------------------------------------
export function drawCart(g, x, y, w, h) {
  g.rect(x, y, w, h, [232, 226, 210]);
  // Bag: trapezoid body.
  const bx = x + Math.floor(w * 0.30), bw = Math.floor(w * 0.40);
  g.tri(bx, y + Math.floor(h * 0.30), bx + bw, y + Math.floor(h * 0.30), bx + Math.floor(w * 0.04), y + Math.floor(h * 0.88), GOLD);
  g.tri(bx + bw, y + Math.floor(h * 0.30), bx + bw, y + Math.floor(h * 0.30), bx + bw - Math.floor(w * 0.04), y + Math.floor(h * 0.88), GOLD);
  g.rect(bx + Math.floor(w * 0.04), y + Math.floor(h * 0.30), bw - Math.floor(w * 0.08), Math.floor(h * 0.58), GOLD);
  // Handle.
  g.line(bx + Math.floor(w * 0.08), y + Math.floor(h * 0.30), bx + Math.floor(w * 0.12), y + Math.floor(h * 0.12), DARK, 2);
  g.line(bx + Math.floor(w * 0.12), y + Math.floor(h * 0.12), bx + Math.floor(w * 0.32), y + Math.floor(h * 0.12), DARK, 2);
  g.line(bx + Math.floor(w * 0.32), y + Math.floor(h * 0.12), bx + Math.floor(w * 0.36), y + Math.floor(h * 0.30), DARK, 2);
  // Red tag.
  g.rect(x + Math.floor(w * 0.62), y + Math.floor(h * 0.44), Math.floor(w * 0.14), Math.floor(h * 0.16), RED);
}

// ---------------------------------------------------------------------------
// 13. US trade deficit: stacked shipping containers (small cell).
// ---------------------------------------------------------------------------
export function drawContainers(g, x, y, w, h) {
  g.rect(x, y, w, h, SKYBLUE);
  // Bottom row: two containers.
  g.rect(x + Math.floor(w * 0.08), y + Math.floor(h * 0.56), Math.floor(w * 0.40), Math.floor(h * 0.32), TEAL);
  g.rect(x + Math.floor(w * 0.52), y + Math.floor(h * 0.56), Math.floor(w * 0.40), Math.floor(h * 0.32), ORANGE);
  // Top container, centred.
  g.rect(x + Math.floor(w * 0.30), y + Math.floor(h * 0.20), Math.floor(w * 0.40), Math.floor(h * 0.32), RED);
  // Container ribs (white vertical lines).
  for (const cx of [0.18, 0.28, 0.38, 0.62, 0.72, 0.82]) {
    g.line(x + Math.floor(w * cx), y + Math.floor(h * 0.58), x + Math.floor(w * cx), y + Math.floor(h * 0.86), WHITE, 1);
  }
  for (const cx of [0.40, 0.50, 0.60]) {
    g.line(x + Math.floor(w * cx), y + Math.floor(h * 0.22), x + Math.floor(w * cx), y + Math.floor(h * 0.50), WHITE, 1);
  }
}

// ---------------------------------------------------------------------------
// 14. Uganda Ebola vaccine trial: vial + green cross (small cell).
// ---------------------------------------------------------------------------
export function drawVaccine(g, x, y, w, h) {
  g.rect(x, y, w, h, [232, 226, 210]);
  // Vial: body + neck + cap.
  const vx = x + Math.floor(w * 0.30), vw = Math.floor(w * 0.22);
  g.rect(vx, y + Math.floor(h * 0.34), vw, Math.floor(h * 0.52), WHITE);
  g.rect(vx + Math.floor(vw * 0.25), y + Math.floor(h * 0.22), Math.floor(vw * 0.5), Math.floor(h * 0.12), LIGHTGREY);
  g.rect(vx + Math.floor(vw * 0.15), y + Math.floor(h * 0.14), Math.floor(vw * 0.7), Math.floor(h * 0.08), NAVY);
  // Liquid.
  g.rect(vx + 2, y + Math.floor(h * 0.58), vw - 4, Math.floor(h * 0.26), TEAL);
  // Green cross badge, right — kept small and low so it never touches
  // the RFI source chip at the top-right corner of the cell.
  const cx = x + Math.floor(w * 0.66), cy = y + Math.floor(h * 0.55);
  g.circle(cx, cy, Math.floor(w * 0.10), GREEN);
  g.rect(cx - 2, cy - Math.floor(h * 0.16), 4, Math.floor(h * 0.32), WHITE);
  g.rect(cx - Math.floor(w * 0.06), cy - 2, Math.floor(w * 0.12), 4, WHITE);
}

// ---------------------------------------------------------------------------
// 15. UK migration: clock tower at dusk (small cell).
// ---------------------------------------------------------------------------
export function drawClock(g, x, y, w, h) {
  g.rect(x, y, w, h, [52, 52, 78]);
  // Tower.
  const tx = x + Math.floor(w * 0.38), tw = Math.floor(w * 0.24);
  g.rect(tx, y + Math.floor(h * 0.22), tw, Math.floor(h * 0.72), DARK);
  g.tri(tx - 2, y + Math.floor(h * 0.22), tx + tw + 2, y + Math.floor(h * 0.22), tx + Math.floor(tw / 2), y + Math.floor(h * 0.06), GOLD);
  // Clock face.
  const cx = tx + Math.floor(tw / 2), cy = y + Math.floor(h * 0.40);
  g.circle(cx, cy, Math.floor(w * 0.11), WHITE);
  g.circle(cx, cy, Math.floor(w * 0.11), WHITE);
  // Hands: 11 o'clock.
  g.line(cx, cy, cx - 3, cy - Math.floor(h * 0.10), DARK, 2);
  g.line(cx, cy, cx + 4, cy - Math.floor(h * 0.06), DARK, 2);
  // Windows.
  g.rect(tx + 4, y + Math.floor(h * 0.62), 4, Math.floor(h * 0.10), GOLD);
  g.rect(tx + tw - 8, y + Math.floor(h * 0.62), 4, Math.floor(h * 0.10), GOLD);
}
