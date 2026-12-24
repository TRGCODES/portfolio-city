// Shape of the drivable world: three circuit boards, two bridges, ramps, bumps and the loop. The physics engine and the Blender script both read this.
export const EAST = 110, WEST = -110, BZ = 6, BH = 32; // centres and half size of the two side boards
const W = WEST, Z = BZ;
export const RAMPS = [ // height goes from h0 at x0 to h1 at x1
  { x0: W + 7, x1: W + 14, z0: Z - 3.4, z1: Z + 3.4, h0: 2.8, h1: 0 }, { x0: W - 11, x1: W - 3, z0: Z - 3.4, z1: Z + 3.4, h0: 0, h1: 2.6 },
];
export const WAVES = [{ x0: W - 22, x1: W + 22, z0: -21.4, z1: -16.6, h: .75, n: 6 }];
export const LOOP = { x: W, r: 4.4, za: -8.6, zb: -12.4, w: 3 }; // drive west on za or east on zb
export const PADS = [[W + 23, Z, -1], [W + 17, LOOP.za, -1], [W - 17, LOOP.zb, 1], [W - 23, Z, 1], [W + 26, -19, -1]];
export const RING = { x: W + 2, y: 4.7, z: Z, r: 2.7 };
export const RIDES = { swing: [W - 21, 27], tramp: [W - 10.5, 27.5], merry: [W + 1, 27], seesaw: [W + 11.5, 27.5], slide: [W + 22, 27] };
export const inWorld = (x, z, m = 0) => (Math.abs(x) <= 67 - m && Math.abs(z) <= 67 - m) || (Math.abs(z - BZ) <= 3.4 - m * .5 && Math.abs(x) < 82 && Math.abs(x) > 60) || (Math.abs(Math.abs(x) - 110) <= 30 - m && Math.abs(z - BZ) <= 30 - m);
const out = [0, 0, 0];
export function surface(x, z) { // height and slope of the ground under a point
  out[0] = out[1] = out[2] = 0; if (x > -80) return out;
  for (const r of RAMPS) if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) { const k = (r.h1 - r.h0) / (r.x1 - r.x0); out[0] = r.h0 + (x - r.x0) * k; out[1] = k; }
  for (const r of WAVES) if (x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) { const f = Math.PI * r.n / (r.x1 - r.x0), a = (x - r.x0) * f; out[0] = r.h * Math.sin(a) ** 2; out[1] = r.h * f * Math.sin(2 * a); }
  return out;
}
export const onStunt = (x, z) => (z > -23 && z < 11 && x > W - 26 && x < W + 27);
