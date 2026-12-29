/* How the design meets the window.
   The design is drawn at one size (1440 by 810, or 390 by 844 on a phone). Everything is scaled so that it fits,
   the films are enlarged a little to cover what is left, and the words and controls stay in the middle, fully visible. */

export type Size = "desktop" | "phone";
export type Scene = "work" | "posters" | "music" | "contact";

export type Fit = {
  w: number; // the size of the design
  h: number;
  k: number; // how much the design is enlarged
  W: number; // the window, measured in the design's own pixels
  H: number;
  gx: number; // the room left on each side of the design, and above and below it
  gy: number;
  up: number; // the hero stands on the lower edge of the window, so the page starts this much further up
  z: Record<Scene, number>; // how much the films of each part grow to cover the window
  u: number; // how much the controls shrink when the window is shorter than the design
  mw: number; // the width of the computer's screen once you are inside it
};

/* These three also run as they stand before the first paint (see app/[size]/page.tsx), so they use nothing from outside. */
export const pick = (vw: number, vh: number): Size => (vw / vh < 0.82 ? "phone" : "desktop");

export function measure(size: Size, vw: number, vh: number): Fit {
  const [w, h] = size === "phone" ? [390, 844] : [1440, 810];
  const least = size === "phone" && vw < 600 ? 748 : h; // a phone's own bars may hide a strip of the picture, never a control
  const k = Math.min(vw / w, vh / least);
  const W = vw / k;
  const H = vh / k;
  // a film never grows so much that something in it leaves the window; what stays uncovered fades to black
  const grow = (wide: number, phone: number) =>
    Math.min(size === "phone" ? phone : W / w > H / h ? wide : 1.35, Math.max(1, W / w, H / h));
  return {
    w,
    h,
    k,
    W,
    H,
    gx: (W - w) / 2,
    gy: (H - h) / 2,
    up: Math.abs(H - h) / 2,
    z: { work: grow(1.2, 1.35), posters: grow(1.1, 1.35), music: grow(1.2, 1.35), contact: grow(1.08, 1.2) },
    u: Math.min(1, H / h),
    mw: size === "phone" ? Math.max(W, (H * 16) / 9) : W,
  };
}

/* the same numbers for the style sheet */
export function vars(f: Fit): Record<string, string> {
  const px = (n: number) => `${+n.toFixed(3)}px`;
  const all: Record<string, string> = {
    "--k": f.k.toFixed(5),
    "--vw": px(f.W),
    "--vh": px(f.H),
    "--gx": px(f.gx),
    "--gy": px(f.gy),
    "--mw": px(f.mw),
    "--py": px(f.gy + f.up),
    "--more": px(2 * f.gy + f.up),
    "--ui": f.u < 0.9995 ? `scale(${f.u.toFixed(5)})` : "none",
    "--lost": px(Math.max(0, (f.h - f.H / f.z.contact) / 2)), // the strip of the last film that falls below the window
  };
  for (const [name, z] of Object.entries(f.z)) {
    // the lit names above the posters sit close to the upper edge, so the bus moves down a little
    const down = name === "posters" && f.w > f.h ? Math.max(0, Math.min(14 * z, (f.h * z - f.H) / 2)) : 0;
    all[`--film-${name}`] = z > 1.0005 ? `translateY(${down.toFixed(2)}px) scale(${z.toFixed(5)})` : "none";
    all[`--edge-${name}`] = f.W > f.w * z + 1 ? "1" : "0";
  }
  return all;
}
