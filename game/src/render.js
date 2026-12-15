// render.js — drawing primitives shared by every scene, plus the
// found-marker rings, hint lens and sparkle particles drawn over a panel.
// Panel space is always 560 x 420; the canvas scales it to the page.

export const PANEL_W = 560;
export const PANEL_H = 420;

// Deterministic pseudo-random stream so both twins share identical
// stars, window lights and foliage: only deliberate differences differ.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function paintSky(ctx, top, middle, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, middle);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function paintStars(ctx, seed, count, maxY = 240) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * maxY;
    const r = 0.8 + rnd() * 1.7;
    ctx.globalAlpha = 0.45 + rnd() * 0.55;
    ctx.fillStyle = rnd() > 0.25 ? "#ffffff" : "#ffe9a8";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 2.1) {
      ctx.globalAlpha *= 0.6;
      ctx.fillRect(x - r * 2.6, y - 0.7, r * 5.2, 1.4);
      ctx.fillRect(x - 0.7, y - r * 2.6, 1.4, r * 5.2);
    }
  }
  ctx.globalAlpha = 1;
}

export function paintMoon(ctx, x, y, r, crescent = false) {
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, "rgba(255,240,190,0.55)");
  glow.addColorStop(1, "rgba(255,240,190,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  ctx.fillStyle = "#fdf3c9";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (crescent) {
    // even-odd cut-out: a crescent without erasing the sky behind it
    ctx.arc(x + r * 0.55, y - r * 0.25, r * 0.88, 0, Math.PI * 2);
    ctx.fill("evenodd");
  } else {
    ctx.fill();
    ctx.fillStyle = "rgba(214,190,130,0.65)";
    for (const [dx, dy, cr] of [[-0.35, -0.2, 0.18], [0.3, 0.35, 0.14], [0.45, -0.4, 0.1]]) {
      ctx.beginPath();
      ctx.arc(x + dx * r, y + dy * r, cr * r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function paintSun(ctx, x, y, r) {
  const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 4);
  glow.addColorStop(0, "rgba(255,214,110,0.85)");
  glow.addColorStop(1, "rgba(255,160,60,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  ctx.fillStyle = "#ffd76e";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff3b0";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.fill();
}

export function paintCloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 6, 21], [-12, -10, 18], [14, -9, 17]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(x - 46 * scale, y, 92 * scale, 14 * scale);
}

export function paintBird(ctx, x, y, scale, color = "#1d2440") {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 13 * scale, y);
  ctx.quadraticCurveTo(x - 5 * scale, y - 8 * scale, x, y);
  ctx.quadraticCurveTo(x + 5 * scale, y - 8 * scale, x + 13 * scale, y);
  ctx.stroke();
}

export function paintMountains(ctx, baseY, color, seed, snowColor = null) {
  const rnd = seededRandom(seed);
  const peaks = [];
  let x = -30;
  while (x < PANEL_W + 40) {
    const w = 90 + rnd() * 110;
    const h = 60 + rnd() * 95;
    peaks.push([x, w, h]);
    x += w * 0.72;
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-10, baseY);
  for (const [px, w, h] of peaks) {
    ctx.lineTo(px + w / 2, baseY - h);
    ctx.lineTo(px + w, baseY);
  }
  ctx.lineTo(PANEL_W + 10, baseY);
  ctx.closePath();
  ctx.fill();
  if (snowColor) {
    ctx.fillStyle = snowColor;
    for (const [px, w, h] of peaks) {
      if (h < 105) continue;
      const cx = px + w / 2;
      const cy = baseY - h;
      ctx.beginPath();
      ctx.moveTo(cx - 15, cy + 26);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + 15, cy + 26);
      ctx.lineTo(cx + 6, cy + 19);
      ctx.lineTo(cx, cy + 27);
      ctx.lineTo(cx - 7, cy + 18);
      ctx.closePath();
      ctx.fill();
    }
  }
}

export function paintPineTree(ctx, x, groundY, h, color = "#14532d", trunk = "#5b3a1e") {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - 3, groundY - h * 0.16, 6, h * 0.16);
  ctx.fillStyle = color;
  for (let i = 0; i < 3; i++) {
    const w = h * (0.52 - i * 0.13);
    const yBase = groundY - h * (0.12 + i * 0.26);
    const yTop = groundY - h * (0.48 + i * 0.26);
    ctx.beginPath();
    ctx.moveTo(x - w / 2, yBase);
    ctx.lineTo(x, yTop);
    ctx.lineTo(x + w / 2, yBase);
    ctx.closePath();
    ctx.fill();
  }
}

export function paintRoundTree(ctx, x, groundY, r, leaf, fruit = null) {
  ctx.strokeStyle = "#5b3a1e";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.quadraticCurveTo(x + 3, groundY - r * 0.9, x, groundY - r * 1.35);
  ctx.stroke();
  ctx.fillStyle = leaf;
  for (const [dx, dy, rr] of [[0, -1.75, 1], [-0.72, -1.35, 0.72], [0.72, -1.35, 0.72], [0, -1.15, 0.8]]) {
    ctx.beginPath();
    ctx.arc(x + dx * r, groundY + dy * r, rr * r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (fruit) {
    const rnd = seededRandom(Math.round(x * 7 + r));
    ctx.fillStyle = fruit;
    for (let i = 0; i < 9; i++) {
      const a = rnd() * Math.PI * 2;
      const d = rnd() * r * 0.95;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * d, groundY - r * 1.55 + Math.sin(a) * d * 0.8, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function paintHouse(ctx, x, groundY, w, h, wall, roof, seed, litRatio = 0.75) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, groundY - h, w, h);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 7, groundY - h);
  ctx.lineTo(x + w / 2, groundY - h - w * 0.42);
  ctx.lineTo(x + w + 7, groundY - h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(x + w / 2 - 8, groundY - 30, 16, 30);
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath();
  ctx.arc(x + w / 2 + 4.5, groundY - 15, 2, 0, Math.PI * 2);
  ctx.fill();
  const rnd = seededRandom(seed);
  const cols = Math.max(2, Math.floor(w / 26));
  const rows = Math.max(1, Math.floor(h / 34));
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const wx = x + 9 + c * ((w - 18) / cols);
      const wy = groundY - h + 12 + r * 32;
      if (wy + 16 > groundY - 34 && Math.abs(wx + 7 - (x + w / 2)) < 16) continue;
      ctx.fillStyle = rnd() < litRatio ? "#ffe08a" : "#33415e";
      ctx.fillRect(wx, wy, 13, 16);
      ctx.strokeStyle = "rgba(40,24,8,0.8)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(wx, wy, 13, 16);
      ctx.beginPath();
      ctx.moveTo(wx + 6.5, wy);
      ctx.lineTo(wx + 6.5, wy + 16);
      ctx.stroke();
    }
  }
}

export function paintLantern(ctx, x, y, r, color, glowAlpha = 0.5) {
  const glow = ctx.createRadialGradient(x, y, 1, x, y, r * 3.4);
  glow.addColorStop(0, color);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.globalAlpha = glowAlpha;
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
  ctx.restore();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(90,40,0,0.55)";
  ctx.lineWidth = 1.3;
  for (const f of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * 0.82 * Math.cos(f * 1.2)) + 0.1, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#7a4b12";
  ctx.fillRect(x - r * 0.42, y - r - 4, r * 0.84, 5);
  ctx.fillRect(x - r * 0.42, y + r - 1, r * 0.84, 5);
  ctx.strokeStyle = "#e8b64c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + r + 4);
  ctx.lineTo(x, y + r + 13);
  ctx.stroke();
}

export function paintLanternString(ctx, x0, y0, x1, y1, sag, count, colors, r = 11) {
  ctx.strokeStyle = "rgba(20,16,40,0.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag * 2, x1, y1);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const mt = 1 - t;
    const x = mt * mt * x0 + 2 * mt * t * ((x0 + x1) / 2) + t * t * x1;
    const y = mt * mt * y0 + 2 * mt * t * (Math.max(y0, y1) + sag * 2) + t * t * y1;
    ctx.strokeStyle = "rgba(20,16,40,0.85)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + 9);
    ctx.stroke();
    paintLantern(ctx, x, y + 9 + r, r, colors[i % colors.length], 0.38);
  }
}

export function paintBoat(ctx, x, y, scale, hull, sail, flagColor = null) {
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x - 44 * scale, y);
  ctx.lineTo(x + 44 * scale, y);
  ctx.lineTo(x + 30 * scale, y + 17 * scale);
  ctx.lineTo(x - 28 * scale, y + 17 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#4a2c14";
  ctx.lineWidth = 3.4 * scale;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 62 * scale);
  ctx.stroke();
  ctx.fillStyle = sail;
  ctx.beginPath();
  ctx.moveTo(x + 3 * scale, y - 60 * scale);
  ctx.quadraticCurveTo(x + 34 * scale, y - 30 * scale, x + 3 * scale, y - 4 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 3 * scale, y - 54 * scale);
  ctx.quadraticCurveTo(x - 28 * scale, y - 28 * scale, x - 3 * scale, y - 4 * scale);
  ctx.closePath();
  ctx.fill();
  if (flagColor) {
    ctx.fillStyle = flagColor;
    ctx.beginPath();
    ctx.moveTo(x, y - 62 * scale);
    ctx.lineTo(x + 20 * scale, y - 57 * scale);
    ctx.lineTo(x, y - 51 * scale);
    ctx.closePath();
    ctx.fill();
  }
}

export function paintWater(ctx, topY, deep, shallow, seed) {
  const grad = ctx.createLinearGradient(0, topY, 0, PANEL_H);
  grad.addColorStop(0, shallow);
  grad.addColorStop(1, deep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, topY, PANEL_W, PANEL_H - topY);
  const rnd = seededRandom(seed);
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  for (let i = 0; i < 42; i++) {
    const x = rnd() * PANEL_W;
    const y = topY + 8 + rnd() * (PANEL_H - topY - 16);
    const len = 10 + rnd() * 26;
    ctx.globalAlpha = 0.18 + rnd() * 0.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 3, x + len, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function paintReflection(ctx, x, topY, width, color, seed) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < 16; i++) {
    const y = topY + 6 + i * 7;
    const w = width * (0.35 + rnd() * 0.75) * (1 - i / 26);
    ctx.globalAlpha = 0.34 - i * 0.016;
    ctx.fillRect(x - w / 2 + (rnd() - 0.5) * 10, y, w, 3.2);
  }
  ctx.globalAlpha = 1;
}

export function paintFlowerBed(ctx, x, y, w, seed, colors) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = "#1e6b35";
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y, w / 2, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 46; i++) {
    const fx = x + rnd() * w;
    const fy = y - 10 + rnd() * 18;
    ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(fx + Math.cos(a) * 3.2, fy + Math.sin(a) * 3.2, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#fff3b0";
    ctx.beginPath();
    ctx.arc(fx, fy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function paintCat(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 15 * scale, 9 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 14 * scale, y - 8 * scale, 8 * scale, 0, Math.PI * 2);
  ctx.fill();
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + (14 + s * 6) * scale, y - 14 * scale);
    ctx.lineTo(x + (14 + s * 8) * scale, y - 22 * scale);
    ctx.lineTo(x + (14 + s * 1) * scale, y - 16 * scale);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 14 * scale, y - 2 * scale);
  ctx.quadraticCurveTo(x - 26 * scale, y - 14 * scale, x - 20 * scale, y - 24 * scale);
  ctx.stroke();
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath();
  ctx.arc(x + 17 * scale, y - 9 * scale, 1.6 * scale, 0, Math.PI * 2);
  ctx.fill();
}

// --- overlays drawn after a scene -------------------------------------------

export function drawFoundRing(ctx, diff, nowMs) {
  const pulse = 1 + Math.sin(nowMs / 280) * 0.05;
  const r = diff.r * pulse;
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#22c55e";
  ctx.shadowColor = "rgba(34,197,94,0.9)";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  // check badge at the ring's shoulder
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.fillStyle = "#22c55e";
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.5, by + 4);
  ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.stroke();
  ctx.restore();
}

export function drawHintLens(ctx, diff, progress) {
  // progress 0..1: the brass lens shrinks onto the hidden difference.
  const r = diff.r + 130 * (1 - progress);
  ctx.save();
  ctx.strokeStyle = "#ffd23e";
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 8]);
  ctx.shadowColor = "rgba(255,210,62,0.95)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#ffd23e";
  ctx.font = "bold 26px Verdana, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("?", diff.x, diff.y - r - 8);
  ctx.restore();
}

export function drawWrongMark(ctx, x, y, ageMs) {
  const fade = Math.max(0, 1 - ageMs / 650);
  const s = 13 + ageMs / 90;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = "#ff4d3d";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255,77,61,0.9)";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s);
  ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s);
  ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}

export function makeSparkles(x, y, count = 26) {
  const parts = [];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 130;
    parts.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 60,
      life: 0,
      maxLife: 0.55 + Math.random() * 0.5,
      size: 2 + Math.random() * 3.4,
      color: ["#ffd23e", "#57d977", "#7ee2ff", "#ff9ecb", "#ffffff"][i % 5],
    });
  }
  return parts;
}

export function stepSparkles(ctx, parts, dtSeconds) {
  for (const p of parts) {
    p.life += dtSeconds;
    p.x += p.vx * dtSeconds;
    p.y += p.vy * dtSeconds;
    p.vy += 260 * dtSeconds;
    const fade = Math.max(0, 1 - p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * fade + 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  return parts.filter((p) => p.life < p.maxLife);
}

export function drawKeyboardLens(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#7ee2ff";
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x - 8, y);
  ctx.lineTo(x + 8, y);
  ctx.moveTo(x, y - 8);
  ctx.lineTo(x, y + 8);
  ctx.stroke();
  ctx.restore();
}
