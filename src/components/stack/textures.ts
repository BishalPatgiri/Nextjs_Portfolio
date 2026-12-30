import * as THREE from "three";

const MINT = "#7de2cb";
const COPPER = "#f0a56f";

export const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const surface = (width: number, height = width, fill?: string) => {
  const el = document.createElement("canvas");
  el.width = width;
  el.height = height;
  const ctx = el.getContext("2d");
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, width, height);
  }
  return ctx;
};

const font = (weight: number, size: number) => `${weight} ${size}px ${getComputedStyle(document.body).fontFamily}`;

const toTexture = (ctx: CanvasRenderingContext2D, colour = true) => {
  const texture = new THREE.CanvasTexture(ctx.canvas);
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

/**
 * One circuit board. `map` is what you see. `mask` drives the material:
 * red marks traces that carry light, green is roughness, blue is metalness.
 */
export const boardTextures = (label: string, seed: number) => {
  const S = 1536;
  const next = seeded(seed);
  const map = surface(S, S, "#07261f");
  const mask = surface(S, S, "rgb(0,105,20)");

  // Ground-plane hatching, just visible under the solder mask.
  map.strokeStyle = "rgba(70,150,128,.1)";
  map.lineWidth = 2;
  for (let i = -S; i < S; i += 16) {
    map.beginPath();
    map.moveTo(i, 0);
    map.lineTo(i + S, S);
    map.stroke();
  }

  const both = (live: boolean, draw: (ctx: CanvasRenderingContext2D) => void) => {
    for (const [ctx, paint] of [[map, live ? "#a8744a" : "#55685a"], [mask, live ? "rgb(255,70,225)" : "rgb(0,80,180)"]] as const) {
      ctx.fillStyle = ctx.strokeStyle = paint;
      draw(ctx);
    }
  };

  // Traces fan out from the centre on all four sides, each with a 45 degree jog, and end in a via.
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < 30; i++) {
      const lane = (i - 14.5) * 17;
      const spread = lane * (0.9 + next() * 1.3);
      const bend = S * (0.17 + (Math.abs(i - 14.5) / 15) * 0.1);
      const end = Math.min(S * 0.46, bend + Math.abs(spread) + S * (0.03 + next() * 0.16));
      const width = i % 7 === 0 ? 7 : 3.5;
      both(next() > 0.25, (ctx) => {
        ctx.save();
        ctx.translate(S / 2, S / 2);
        ctx.rotate((side * Math.PI) / 2);
        ctx.lineWidth = width;
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(S * 0.05, lane);
        ctx.lineTo(bend, lane);
        ctx.lineTo(bend + Math.abs(spread), lane + spread);
        ctx.lineTo(end, lane + spread);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(end, lane + spread, width + 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
  }

  // Stitching vias along the edge, and plated mounting holes.
  both(false, (ctx) => {
    for (let i = 90; i < S - 80; i += 26) {
      for (const [x, y] of [[i, 26], [i, S - 26], [26, i], [S - 26, i]]) {
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
  for (const x of [84, S - 84]) {
    for (const y of [84, S - 84]) {
      both(false, (ctx) => {
        ctx.beginPath();
        ctx.arc(x, y, 40, 0, Math.PI * 2);
        ctx.fill();
      });
      for (const ctx of [map, mask]) {
        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  map.font = font(600, 54);
  map.fillStyle = "rgba(236,245,241,.92)";
  map.fillText(label, 150, S - 74);

  return { map: toTexture(map), mask: toTexture(mask, false) };
};

/** Laser-etched marking for the top of a chip. */
export const etched = (text: string, width: number, depth: number, base = "#101514", ink = "#b9c6c1") => {
  const w = 512;
  const h = Math.max(64, Math.round((w * depth) / width));
  const ctx = surface(w, h, base);
  let size = Math.min(h * 0.4, 120);
  ctx.font = font(500, size);
  size *= Math.min(1, (w * 0.76) / ctx.measureText(text).width);
  ctx.font = font(500, size);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = ink;
  ctx.fillText(text, w / 2, h / 2);
  ctx.beginPath();
  ctx.arc(34, h - 34, 9, 0, Math.PI * 2);
  ctx.fill();
  return toTexture(ctx);
};

const bar = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, r = h / 2) => {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
};

/** The app on the display: a document Q&A screen, which is what Bishal builds. */
export const screenTexture = () => {
  const S = 1536;
  const ctx = surface(S, S, "#061d19");
  bar(ctx, 0, 0, 330, S, "#0a2b25", 0);
  bar(ctx, 50, 52, 46, 46, COPPER, 14);
  bar(ctx, 116, 64, 130, 22, "#d8ebe4");
  ["Contracts", "Invoices", "Meetings", "Research"].forEach((name, i) => {
    if (i === 0) bar(ctx, 34, 176, 262, 72, "#134a3f", 18);
    ctx.font = font(500, 32);
    ctx.fillStyle = i === 0 ? "#ecf5f1" : "#7fa398";
    ctx.fillText(name, 62, 223 + i * 84);
  });

  ctx.font = font(600, 58);
  ctx.fillStyle = "#ecf5f1";
  ctx.fillText("Ask your documents", 400, 112);
  bar(ctx, 850, 180, 610, 96, "#1c6a5a", 30);
  ctx.font = font(500, 34);
  ctx.fillStyle = "#ecf5f1";
  ctx.fillText("When does the contract renew?", 892, 240);

  bar(ctx, 400, 320, 820, 270, "#0c332c", 30);
  ctx.fillStyle = "#ecf5f1";
  ctx.fillText("It renews on 1 March, with", 446, 386);
  ctx.fillText("60 days notice to cancel.", 446, 436);
  bar(ctx, 446, 490, 190, 54, "#134a3f", 27);
  bar(ctx, 654, 490, 190, 54, "#134a3f", 27);
  ctx.font = font(500, 26);
  ctx.fillStyle = MINT;
  ctx.fillText("Page 4", 498, 526);
  ctx.fillText("Page 11", 702, 526);

  // Usage chart
  bar(ctx, 400, 640, 1060, 560, "#0a2b25", 30);
  ctx.strokeStyle = "#164a40";
  ctx.lineWidth = 2;
  for (let y = 740; y < 1160; y += 100) {
    ctx.beginPath();
    ctx.moveTo(450, y);
    ctx.lineTo(1410, y);
    ctx.stroke();
  }
  const points = [0.2, 0.34, 0.28, 0.5, 0.44, 0.63, 0.58, 0.8, 0.76, 0.95].map((v, i) => [450 + i * 106.6, 1140 - v * 400]);
  const trace = () => {
    ctx.beginPath();
    points.forEach(([x, y], i) => {
      if (!i) return ctx.moveTo(x, y);
      const [px, py] = points[i - 1];
      ctx.bezierCurveTo((px + x) / 2, py, (px + x) / 2, y, x, y);
    });
  };
  trace();
  ctx.lineTo(1410, 1160);
  ctx.lineTo(450, 1160);
  const fade = ctx.createLinearGradient(0, 740, 0, 1160);
  fade.addColorStop(0, "rgba(125,226,203,.5)");
  fade.addColorStop(1, "rgba(125,226,203,0)");
  ctx.fillStyle = fade;
  ctx.fill();
  trace();
  ctx.strokeStyle = MINT;
  ctx.lineWidth = 9;
  ctx.stroke();

  bar(ctx, 400, 1290, 1060, 130, "#0c332c", 65);
  ctx.font = font(500, 34);
  ctx.fillStyle = "#7fa398";
  ctx.fillText("Ask a question", 460, 1367);
  bar(ctx, 1340, 1308, 94, 94, COPPER, 47);
  return toTexture(ctx);
};

export const glowTexture = () => {
  const ctx = surface(256);
  const fade = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  fade.addColorStop(0, "rgba(255,255,255,1)");
  fade.addColorStop(0.35, "rgba(255,255,255,.35)");
  fade.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 256, 256);
  return toTexture(ctx);
};
