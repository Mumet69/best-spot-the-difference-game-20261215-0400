// scenes.js — the six twin maps. Each scene paints itself twice: once
// plain (the original) and once with a set of changed difference ids
// (the twin). A difference is fair when a careful eye can find it, so
// every change is a visible object, colour, count or missing piece —
// never a single pixel. Coordinates are panel space, 560 x 420.

import {
  PANEL_W, PANEL_H, seededRandom, paintSky, paintStars, paintMoon, paintSun,
  paintCloud, paintBird, paintMountains, paintPineTree, paintRoundTree,
  paintHouse, paintLantern, paintLanternString, paintBoat, paintWater,
  paintReflection, paintFlowerBed, paintCat,
} from "./render.js";

const diff = (id, x, y, r, label) => ({ id, x, y, r, label });

// ---------------------------------------------------------------- scene 1
function paintLanternHarbor(ctx, changed) {
  paintSky(ctx, "#2e3a6e", "#c65d7b", "#ffb36b");
  paintStars(ctx, 11, 46, 130);
  paintSun(ctx, 458, 108, 34);
  paintCloud(ctx, 105, 62, 0.9, "rgba(255,205,190,0.9)");
  paintCloud(ctx, 300, 44, 0.7, "rgba(255,190,200,0.85)");
  paintCloud(ctx, 492, 168, 0.62, "rgba(255,180,170,0.8)");
  paintBird(ctx, 196, 88, 1);
  paintBird(ctx, 238, 66, 0.8);
  if (!changed.has("bird")) paintBird(ctx, 332, 74, 1.1);
  paintBird(ctx, 376, 102, 0.75);
  paintMountains(ctx, 302, "#4a4470", 21, "#f4e9ff");
  paintMountains(ctx, 306, "#37315c", 33);

  // harbour houses along the quay
  paintHouse(ctx, 18, 306, 74, 86, "#8c5a44", "#5d2f3c", 41);
  paintHouse(ctx, 100, 306, 66, 68, "#a9744f", changed.has("roof") ? "#1f7a6d" : "#74304a", 42);
  paintHouse(ctx, 382, 306, 70, 78, "#7d5a8c", "#3c2a5d", 43);
  paintHouse(ctx, 460, 306, 82, 94, "#96604a", "#5d2f3c", 44);
  paintPineTree(ctx, 196, 308, 92, "#1d4d33");
  paintPineTree(ctx, 356, 308, 78, "#17512f");
  paintRoundTree(ctx, 248, 308, 30, "#2e7d4f", "#ffb36b");
  paintRoundTree(ctx, 318, 308, 24, "#35935c");

  // quay and lantern posts
  ctx.fillStyle = "#5d4632";
  ctx.fillRect(0, 300, PANEL_W, 16);
  ctx.fillStyle = "#7a5c40";
  for (let x = 6; x < PANEL_W; x += 34) ctx.fillRect(x, 302, 26, 4);
  for (const px of [78, 282, 486]) {
    ctx.strokeStyle = "#2b2135";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(px, 304);
    ctx.lineTo(px, 238);
    ctx.stroke();
  }
  paintLantern(ctx, 78, 224, 15, changed.has("lantern") ? "#b388ff" : "#ffb347");
  paintLantern(ctx, 282, 224, 15, "#ff8a5c");
  paintLantern(ctx, 486, 224, 15, "#ffd23e");

  paintWater(ctx, 316, "#1d2f5e", "#7a4a7e", 51);
  paintReflection(ctx, 458, 316, 90, "#ffb36b", 52);
  paintReflection(ctx, 78, 316, 44, "#ffb347", 53);
  paintReflection(ctx, 486, 316, 44, "#ffd23e", 54);

  paintBoat(ctx, 142, 348, 1.05, "#7a3b2e", "#fff3d6", changed.has("flag") ? "#1abc9c" : "#e63b2e");
  paintBoat(ctx, 330, 366, 0.82, "#2e5d7a", "#ffe3a3", "#ffd23e");
  paintBoat(ctx, 468, 342, 0.66, "#5d2f3c", "#f4e9ff", "#ff8ac2");

  // dock planks and the harbour cat
  ctx.fillStyle = "#6b4a2f";
  ctx.fillRect(356, 388, 150, 10);
  for (const px of [368, 420, 486]) ctx.fillRect(px, 388, 8, 26);
  if (!changed.has("cat")) paintCat(ctx, 430, 380, 1, "#2b2135");
  ctx.fillStyle = "#8c5a2e";
  ctx.fillRect(374, 366, 26, 22);
  ctx.strokeStyle = "#5d3a14";
  ctx.lineWidth = 2;
  ctx.strokeRect(374, 366, 26, 22);
  ctx.beginPath();
  ctx.moveTo(374, 377);
  ctx.lineTo(400, 377);
  ctx.stroke();
}

// ---------------------------------------------------------------- scene 2
function paintAstronomersGarden(ctx, changed) {
  paintSky(ctx, "#131a3d", "#33356e", "#6d4a8c");
  paintStars(ctx, 71, 130, 300);
  // constellation the astronomer charts every night
  const stars = [[70, 60], [118, 42], [164, 66], [206, 40], [248, 74]];
  ctx.strokeStyle = "rgba(160,200,255,0.65)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  for (const [x, y] of stars) {
    ctx.fillStyle = "#cfe6ff";
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (changed.has("constellation")) {
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath();
    ctx.arc(226, 96, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(160,200,255,0.65)";
    ctx.beginPath();
    ctx.moveTo(206, 40);
    ctx.lineTo(226, 96);
    ctx.lineTo(248, 74);
    ctx.stroke();
  }
  paintMoon(ctx, 486, 66, 30, changed.has("moon"));
  // ringed planet
  ctx.fillStyle = "#e8a2c0";
  ctx.beginPath();
  ctx.arc(352, 84, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.ellipse(352, 78, 17, 6, -0.25, 0, Math.PI * 2);
  ctx.fill();
  if (!changed.has("ring")) {
    ctx.strokeStyle = "#ffd98a";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(352, 88, 34, 10, -0.25, 0, Math.PI * 2);
    ctx.stroke();
  }
  paintMountains(ctx, 330, "#232550", 77);
  // observatory dome
  ctx.fillStyle = "#cbb8d9";
  ctx.fillRect(408, 252, 104, 78);
  ctx.fillStyle = "#8c7bb8";
  ctx.beginPath();
  ctx.arc(460, 252, 56, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#241b3d";
  ctx.save();
  ctx.translate(460, 252);
  ctx.rotate(-0.62);
  ctx.fillRect(-11, -96, 22, 52);
  ctx.restore();
  ctx.fillStyle = changed.has("dome-window") ? "#33415e" : "#ffe08a";
  ctx.fillRect(446, 282, 26, 32);
  ctx.strokeStyle = "#4a3566";
  ctx.lineWidth = 2.4;
  ctx.strokeRect(446, 282, 26, 32);
  ctx.beginPath();
  ctx.moveTo(459, 282);
  ctx.lineTo(459, 314);
  ctx.stroke();

  // garden ground, path and fence
  ctx.fillStyle = "#1d4d33";
  ctx.fillRect(0, 330, PANEL_W, PANEL_H - 330);
  ctx.fillStyle = "#265e3e";
  ctx.beginPath();
  ctx.ellipse(280, 432, 360, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c9b18c";
  ctx.beginPath();
  ctx.moveTo(258, 420);
  ctx.quadraticCurveTo(300, 368, 428, 334);
  ctx.lineTo(452, 334);
  ctx.quadraticCurveTo(330, 376, 306, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e8dcc0";
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(282 + i * 34, 408 - i * 17, 17, 6, -0.45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "#8c6a44";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 348);
  ctx.lineTo(250, 348);
  ctx.stroke();
  ctx.fillStyle = "#a37c50";
  for (let x = 8; x < 250; x += 30) ctx.fillRect(x, 332, 7, 34);

  paintPineTree(ctx, 52, 344, 128, "#123d28");
  paintPineTree(ctx, 118, 348, 96, "#17512f");
  paintRoundTree(ctx, 196, 356, 36, "#1e6b45", changed.has("fruit") ? null : "#ff6b81");
  // the owl keeps watch from the round tree
  if (!changed.has("owl")) {
    ctx.fillStyle = "#8c5a2e";
    ctx.beginPath();
    ctx.ellipse(196, 272, 13, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f4e3c2";
    ctx.beginPath();
    ctx.arc(191, 266, 5.4, 0, Math.PI * 2);
    ctx.arc(201, 266, 5.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#241b3d";
    ctx.beginPath();
    ctx.arc(191, 266, 2.4, 0, Math.PI * 2);
    ctx.arc(201, 266, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f39c12";
    ctx.beginPath();
    ctx.moveTo(193, 272);
    ctx.lineTo(199, 272);
    ctx.lineTo(196, 277);
    ctx.closePath();
    ctx.fill();
  }

  // brass telescope on its tripod
  ctx.strokeStyle = "#6b4a2f";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (const [dx] of [[-26], [0], [26]]) {
    ctx.beginPath();
    ctx.moveTo(318, 356);
    ctx.lineTo(318 + dx, 404);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(318, 348);
  ctx.rotate(changed.has("telescope") ? -0.95 : -0.62);
  const tube = ctx.createLinearGradient(0, -11, 0, 11);
  tube.addColorStop(0, "#ffe3a3");
  tube.addColorStop(0.5, "#c98f2e");
  tube.addColorStop(1, "#8c5f14");
  ctx.fillStyle = tube;
  ctx.fillRect(-46, -11, 104, 22);
  ctx.fillStyle = "#5d3f0a";
  ctx.fillRect(48, -13, 12, 26);
  ctx.fillRect(-58, -6, 14, 12);
  ctx.restore();

  paintFlowerBed(ctx, 24, 396, 190, 83, ["#ff6b81", "#ffd23e", "#b388ff", "#ffffff"]);
  paintFlowerBed(ctx, 392, 400, 150, 89, ["#7ee2ff", "#ff9ecb", "#ffd23e"]);
  paintLantern(ctx, 268, 318, 12, "#ffb347", 0.4);
  ctx.strokeStyle = "#2b2135";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(268, 332);
  ctx.lineTo(268, 372);
  ctx.stroke();
}

// ---------------------------------------------------------------- scene 3
function paintMarketStall(ctx, x, groundY, w, awningA, awningB, goods) {
  ctx.fillStyle = "#6b4a2f";
  ctx.fillRect(x, groundY - 62, w, 62);
  ctx.fillStyle = "#8c6544";
  ctx.fillRect(x - 4, groundY - 70, w + 8, 10);
  for (const px of [x + 4, x + w - 9]) {
    ctx.fillStyle = "#4a2c14";
    ctx.fillRect(px, groundY - 128, 5, 66);
  }
  // striped awning
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? awningB : awningA;
    const sx = x - 10 + (i * (w + 20)) / stripes;
    ctx.beginPath();
    ctx.moveTo(sx, groundY - 128);
    ctx.lineTo(sx + (w + 20) / stripes, groundY - 128);
    ctx.lineTo(sx + (w + 20) / stripes - 5, groundY - 102);
    ctx.lineTo(sx - 5, groundY - 102);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx + (w + 20) / stripes / 2 - 5, groundY - 102, (w + 20) / stripes / 2, 0, Math.PI);
    ctx.fill();
  }
  // goods: neat piles of round produce
  const rnd = seededRandom(Math.round(x));
  for (let pile = 0; pile < 3; pile++) {
    const cx = x + 24 + pile * ((w - 44) / 2);
    ctx.fillStyle = "#a37c50";
    ctx.fillRect(cx - 20, groundY - 84, 40, 15);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = goods[(pile + i) % goods.length];
      ctx.beginPath();
      ctx.arc(cx - 13 + (i % 4) * 9 + rnd() * 2, groundY - 88 - Math.floor(i / 4) * 8, 5.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function paintNightMarket(ctx, changed) {
  paintSky(ctx, "#191233", "#3b2a63", "#7a3b63");
  paintStars(ctx, 101, 90, 200);
  paintMoon(ctx, 72, 62, 26, !changed.has("moon"));
  // rooftops behind the market
  paintHouse(ctx, 150, 268, 92, 128, "#3d3266", "#241b45", 103, 0.55);
  paintHouse(ctx, 330, 268, 104, 148, "#463a70", "#2b214f", 107, 0.55);
  paintHouse(ctx, 462, 268, 84, 112, "#3d3266", "#241b45", 109, 0.55);
  paintPineTree(ctx, 128, 272, 104, "#123d28");

  paintLanternString(ctx, 16, 96, 292, 76, 34, 6,
    ["#ff6b81", "#ffd23e", "#ff8a5c", "#7ee2ff", "#b388ff", "#57d977"], 12);
  paintLanternString(ctx, 292, 76, 548, 100, 34, 6,
    changed.has("string-lantern")
      ? ["#7ee2ff", "#ff6b81", "#ff8a5c", "#ffd23e", "#b388ff", "#ff8a5c"]
      : ["#7ee2ff", "#ff6b81", "#57d977", "#ffd23e", "#b388ff", "#ff8a5c"], 12);

  // bunting under the strings
  const flagColors = ["#ff6b81", "#ffd23e", "#57d977", "#7ee2ff", "#ff9ecb"];
  for (let i = 0; i < 11; i++) {
    if (changed.has("bunting") && i === 5) continue;
    const x = 42 + i * 47;
    const y = 168 + Math.sin(i / 10 * Math.PI) * 16;
    ctx.fillStyle = flagColors[i % flagColors.length];
    ctx.beginPath();
    ctx.moveTo(x - 13, y);
    ctx.lineTo(x + 13, y);
    ctx.lineTo(x, y + 24);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(20,16,40,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 164);
  ctx.quadraticCurveTo(280, 206, 540, 164);
  ctx.stroke();

  // cobbled ground
  ctx.fillStyle = "#33284f";
  ctx.fillRect(0, 330, PANEL_W, PANEL_H - 330);
  const rnd = seededRandom(113);
  ctx.strokeStyle = "rgba(190,170,230,0.28)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 60; i++) {
    const x = rnd() * PANEL_W;
    const y = 338 + rnd() * 74;
    ctx.beginPath();
    ctx.ellipse(x, y, 15 + rnd() * 12, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  paintMarketStall(ctx, 26, 356, 148, changed.has("awning") ? "#1f7a6d" : "#c0392b", "#fff3d6",
    ["#ff8a5c", "#ffd23e", "#e63b2e"]);
  paintMarketStall(ctx, 206, 366, 152, "#2e5d9e", "#fff3d6",
    changed.has("fruit") ? ["#57d977", "#b8e356", "#2e9e4f"] : ["#b388ff", "#ff6b81", "#7a3b8c"]);
  paintMarketStall(ctx, 392, 356, 146, "#7a3b8c", "#ffd98a",
    ["#ffd23e", "#ff9ecb", "#7ee2ff"]);

  // hanging sign over the middle stall
  ctx.strokeStyle = "#2b2135";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(282, 232);
  ctx.lineTo(282, 248);
  ctx.stroke();
  ctx.fillStyle = "#8c5a2e";
  if (changed.has("sign")) {
    ctx.beginPath();
    ctx.arc(282, 266, 19, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(258, 248, 48, 34);
  }
  ctx.fillStyle = "#ffd23e";
  ctx.font = "bold 21px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("★", 282, 274);

  // crates and the market cat
  ctx.fillStyle = "#a37c50";
  ctx.fillRect(180, 378, 34, 28);
  ctx.strokeStyle = "#6b4a2f";
  ctx.lineWidth = 2.4;
  ctx.strokeRect(180, 378, 34, 28);
  ctx.beginPath();
  ctx.moveTo(180, 378);
  ctx.lineTo(214, 406);
  ctx.moveTo(214, 378);
  ctx.lineTo(180, 406);
  ctx.stroke();
  if (!changed.has("crate")) {
    ctx.fillStyle = "#8c6544";
    ctx.fillRect(186, 350, 30, 28);
    ctx.strokeRect(186, 350, 30, 28);
    ctx.beginPath();
    ctx.moveTo(186, 350);
    ctx.lineTo(216, 378);
    ctx.moveTo(216, 350);
    ctx.lineTo(186, 378);
    ctx.stroke();
  }
  paintCat(ctx, 486, 396, 1.05, changed.has("cat") ? "#f4e9ff" : "#e8862e");
  paintLantern(ctx, 356, 392, 13, "#ffb347", 0.42);
  paintLantern(ctx, 60, 398, 12, "#ff8ac2", 0.42);
}

// ---------------------------------------------------------------- scene 4
function paintBookshelf(ctx, x, y, w, h, seed, changedBook) {
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(x + 5, y + 5, w - 10, h - 10);
  const rnd = seededRandom(seed);
  const palette = ["#c0392b", "#2e5d9e", "#2e9e4f", "#e8a13a", "#7a3b8c", "#1f7a6d", "#a34a6d"];
  const shelves = 4;
  for (let s = 0; s < shelves; s++) {
    const shelfY = y + 12 + s * ((h - 20) / shelves);
    const shelfH = (h - 20) / shelves;
    let bx = x + 10;
    let bookIndex = 0;
    while (bx < x + w - 20) {
      const bw = 9 + rnd() * 8;
      const bh = shelfH - 12 - rnd() * 8;
      let color = palette[Math.floor(rnd() * palette.length)];
      if (changedBook && s === changedBook.shelf && bookIndex === changedBook.index) color = "#f4f6ff";
      ctx.fillStyle = color;
      ctx.fillRect(bx, shelfY + shelfH - 8 - bh, bw, bh);
      ctx.fillStyle = "rgba(255,217,138,0.85)";
      ctx.fillRect(bx + 1.5, shelfY + shelfH - 8 - bh + 5, bw - 3, 2.4);
      bx += bw + 2.5;
      bookIndex++;
      if (rnd() > 0.93) bx += 12;
    }
    ctx.fillStyle = "#3a2210";
    ctx.fillRect(x + 5, shelfY + shelfH - 8, w - 10, 6);
  }
}

function paintGear(ctx, x, y, r, teeth, color, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.16, -r * 1.22, r * 0.32, r * 0.34);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b1c10";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintClockworkLibrary(ctx, changed) {
  ctx.fillStyle = "#3a2a4a";
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  const wall = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  wall.addColorStop(0, "rgba(255,190,120,0.16)");
  wall.addColorStop(1, "rgba(0,0,0,0.34)");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // floorboards
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(0, 352, PANEL_W, PANEL_H - 352);
  ctx.strokeStyle = "rgba(30,16,6,0.55)";
  ctx.lineWidth = 2;
  for (let x = 0; x < PANEL_W; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, 352);
    ctx.lineTo(x - 22, PANEL_H);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 352);
  ctx.lineTo(PANEL_W, 352);
  ctx.stroke();

  paintBookshelf(ctx, 14, 44, 150, 308, 131, changed.has("book") ? { shelf: 1, index: 4 } : null);
  paintBookshelf(ctx, 396, 44, 150, 308, 137, null);

  // arched window with the night outside
  ctx.fillStyle = "#141c38";
  ctx.beginPath();
  ctx.moveTo(226, 252);
  ctx.lineTo(226, 108);
  ctx.arc(280, 108, 54, Math.PI, 0);
  ctx.lineTo(334, 252);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  paintStars(ctx, 139, 40, 240);
  paintMoon(ctx, 306, 96, 21, false);
  if (changed.has("window-star")) {
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath();
    ctx.arc(248, 150, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(248 - 13, 149, 26, 2);
    ctx.fillRect(247, 150 - 13, 2, 26);
  }
  paintMountains(ctx, 252, "#232550", 141);
  ctx.restore();
  ctx.strokeStyle = "#8c5a2e";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(226, 252);
  ctx.lineTo(226, 108);
  ctx.arc(280, 108, 54, Math.PI, 0);
  ctx.lineTo(334, 252);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(280, 56);
  ctx.lineTo(280, 252);
  ctx.moveTo(226, 168);
  ctx.lineTo(334, 168);
  ctx.stroke();
  // curtains
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#7a2545";
    ctx.beginPath();
    const cx = 280 + side * 62;
    ctx.moveTo(cx, 52);
    ctx.quadraticCurveTo(cx + side * 20, 150, cx - side * 4, 258);
    ctx.lineTo(cx - side * 26, 258);
    ctx.quadraticCurveTo(cx - side * 12, 150, cx - side * 22, 52);
    ctx.closePath();
    ctx.fill();
  }

  // the great clock above the window arch
  ctx.fillStyle = "#8c5a2e";
  ctx.beginPath();
  ctx.arc(280, 34, 0.1, 0, Math.PI * 2);
  ctx.fill();
  paintGear(ctx, 196, 66, 21, 9, "#c98f2e", 0.3);
  paintGear(ctx, 366, 58, 16, 8, changed.has("gear") ? "#7ee2ff" : "#a37c50", 0.8);
  ctx.fillStyle = "#f7ead0";
  ctx.beginPath();
  ctx.arc(280, 292, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8c5a2e";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = "#4a2c14";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(280 + Math.sin(a) * 27, 292 - Math.cos(a) * 27, i % 3 ? 1.8 : 3, 0, Math.PI * 2);
    ctx.fill();
  }
  const hourAngle = changed.has("clock") ? (9.1 / 12) * Math.PI * 2 : (7.1 / 12) * Math.PI * 2;
  const minuteAngle = (6 / 60) * Math.PI * 2;
  ctx.strokeStyle = "#2b1c10";
  ctx.lineCap = "round";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(280, 292);
  ctx.lineTo(280 + Math.sin(hourAngle) * 17, 292 - Math.cos(hourAngle) * 17);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(280, 292);
  ctx.lineTo(280 + Math.sin(minuteAngle) * 25, 292 - Math.cos(minuteAngle) * 25);
  ctx.stroke();
  ctx.fillStyle = "#c0392b";
  ctx.beginPath();
  ctx.arc(280, 292, 4, 0, Math.PI * 2);
  ctx.fill();

  // rolling ladder against the left shelves
  ctx.strokeStyle = "#a37c50";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(176, 356);
  ctx.lineTo(140, 84);
  ctx.moveTo(206, 356);
  ctx.lineTo(170, 84);
  ctx.stroke();
  ctx.lineWidth = 4.4;
  for (let i = 0; i < 7; i++) {
    if (changed.has("ladder") && i === 3) continue;
    const t = i / 6;
    ctx.beginPath();
    ctx.moveTo(176 - 36 * t, 356 - 272 * t);
    ctx.lineTo(206 - 36 * t, 356 - 272 * t);
    ctx.stroke();
  }

  // desk with globe, candles and an open atlas
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(196, 352, 196, 14);
  ctx.fillRect(206, 366, 12, 40);
  ctx.fillRect(370, 366, 12, 40);
  ctx.fillStyle = "#2e5d9e";
  ctx.beginPath();
  ctx.arc(352, 316, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#57d977";
  ctx.beginPath();
  ctx.ellipse(342, 306, 13, 8, 0.5, 0, Math.PI * 2);
  ctx.ellipse(364, 328, 10, 7, -0.4, 0, Math.PI * 2);
  if (!changed.has("globe")) ctx.ellipse(358, 300, 7, 5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c98f2e";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(352, 316, 31, 0.5, Math.PI * 1.45);
  ctx.stroke();
  ctx.fillStyle = "#8c5a2e";
  ctx.fillRect(346, 344, 12, 9);

  for (const [cx, lit] of [[222, true], [244, !changed.has("candle")]]) {
    ctx.fillStyle = "#f7ead0";
    ctx.fillRect(cx - 5, 322, 10, 30);
    ctx.fillStyle = "#c98f2e";
    ctx.fillRect(cx - 9, 350, 18, 4);
    if (lit) {
      const glow = ctx.createRadialGradient(cx, 312, 1, cx, 312, 34);
      glow.addColorStop(0, "rgba(255,190,80,0.75)");
      glow.addColorStop(1, "rgba(255,190,80,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(cx - 34, 278, 68, 68);
      ctx.fillStyle = "#ffb347";
      ctx.beginPath();
      ctx.ellipse(cx, 313, 4.6, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff3b0";
      ctx.beginPath();
      ctx.ellipse(cx, 316, 2.2, 4.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // open atlas
  ctx.fillStyle = "#f7ead0";
  ctx.beginPath();
  ctx.moveTo(282, 352);
  ctx.quadraticCurveTo(262, 340, 240, 346);
  ctx.lineTo(240, 356);
  ctx.quadraticCurveTo(262, 350, 282, 360);
  ctx.quadraticCurveTo(302, 350, 324, 356);
  ctx.lineTo(324, 346);
  ctx.quadraticCurveTo(302, 340, 282, 352);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#8c6a44";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.strokeStyle = "#7a9cc6";
  ctx.beginPath();
  ctx.arc(262, 350, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(296, 346);
  ctx.lineTo(316, 352);
  ctx.moveTo(296, 352);
  ctx.lineTo(312, 346);
  ctx.stroke();

  // rug with a diamond pattern
  ctx.fillStyle = "#7a2545";
  ctx.beginPath();
  ctx.ellipse(280, 404, 168, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffd98a";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(280, 404, 150, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = -3; i <= 3; i++) {
    ctx.fillStyle = changed.has("rug") && i === 0 ? "#7ee2ff" : "#ffd98a";
    const cx = 280 + i * 40;
    ctx.beginPath();
    ctx.moveTo(cx, 394);
    ctx.lineTo(cx + 11, 404);
    ctx.lineTo(cx, 414);
    ctx.lineTo(cx - 11, 404);
    ctx.closePath();
    ctx.fill();
  }
  paintCat(ctx, 120, 398, 1.05, "#3a2a4a");
  // side table with the librarian's teapot
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(428, 392, 64, 8);
  ctx.fillRect(436, 400, 8, 16);
  ctx.fillRect(476, 400, 8, 16);
  if (!changed.has("teapot")) {
    ctx.fillStyle = "#1f7a6d";
    ctx.beginPath();
    ctx.ellipse(458, 380, 17, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(472, 376);
    ctx.lineTo(488, 366);
    ctx.lineTo(474, 384);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#1f7a6d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(442, 380, 9, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    ctx.fillStyle = "#14524a";
    ctx.fillRect(450, 364, 16, 5);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(486, 362);
    ctx.quadraticCurveTo(480, 350, 488, 340);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- scene 5
function paintFish(ctx, x, y, scale, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-15, 0);
  ctx.lineTo(-27, -10);
  ctx.lineTo(-27, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillRect(-3, -8, 5, 16);
  ctx.fillStyle = "#10203a";
  ctx.beginPath();
  ctx.arc(10, -2, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintCoral(ctx, x, y, h, color, seed) {
  const rnd = seededRandom(seed);
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  const branch = (bx, by, angle, len, width, depth) => {
    if (depth === 0 || len < 7) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(bx, by, width * 0.85, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const nx = bx + Math.sin(angle) * len;
    const ny = by - Math.cos(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(nx, ny);
    ctx.stroke();
    branch(nx, ny, angle - 0.42 - rnd() * 0.2, len * 0.74, width * 0.72, depth - 1);
    branch(nx, ny, angle + 0.38 + rnd() * 0.2, len * 0.74, width * 0.72, depth - 1);
  };
  branch(x, y, 0, h * 0.42, 9, 4);
}

function paintCoralLighthouse(ctx, changed) {
  paintSky(ctx, "#7ec8e8", "#bfe8f4", "#ffe8c9");
  paintSun(ctx, 84, 70, 30);
  paintCloud(ctx, 220, 58, 0.85, "rgba(255,255,255,0.95)");
  paintCloud(ctx, 430, 44, 0.7, "rgba(255,255,255,0.92)");
  if (changed.has("cloud")) paintCloud(ctx, 128, 140, 0.52, "rgba(255,255,255,0.95)");
  paintBird(ctx, 300, 120, 0.95, "#2b4a6e");
  if (!changed.has("gull")) paintBird(ctx, 356, 96, 1.1, "#2b4a6e");
  paintBird(ctx, 404, 132, 0.8, "#2b4a6e");
  paintMountains(ctx, 236, "#7aa8c4", 151, "#ffffff");

  paintWater(ctx, 232, "#14607e", "#3fa8c9", 157);
  paintReflection(ctx, 84, 232, 70, "#ffd76e", 163);

  // distant sailboat with a sun emblem
  paintBoat(ctx, 452, 252, 0.78, "#8c3b2e", "#ffffff", "#e63b2e");
  ctx.fillStyle = changed.has("sail-emblem") ? "#2e5d9e" : "#f39c12";
  ctx.beginPath();
  ctx.arc(466, 224, 8, 0, Math.PI * 2);
  ctx.fill();

  // rocky island and the striped lighthouse
  ctx.fillStyle = "#5d6a72";
  ctx.beginPath();
  ctx.moveTo(96, 330);
  ctx.lineTo(140, 286);
  ctx.lineTo(216, 282);
  ctx.lineTo(262, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#75858e";
  ctx.beginPath();
  ctx.moveTo(140, 286);
  ctx.lineTo(216, 282);
  ctx.lineTo(238, 330);
  ctx.lineTo(128, 330);
  ctx.closePath();
  ctx.fill();
  const towerX = 156;
  const towerTop = 108;
  const towerBottom = 292;
  for (let i = 0; i < 5; i++) {
    const y0 = towerTop + (i * (towerBottom - towerTop)) / 5;
    const y1 = towerTop + ((i + 1) * (towerBottom - towerTop)) / 5;
    const w0 = 30 + i * 3.4;
    const w1 = 30 + (i + 1) * 3.4;
    ctx.fillStyle = i % 2 ? (changed.has("stripe") ? "#1f7a6d" : "#e63b2e") : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(towerX - w0 / 2 + 24, y0);
    ctx.lineTo(towerX + w0 / 2 + 24, y0);
    ctx.lineTo(towerX + w1 / 2 + 24, y1);
    ctx.lineTo(towerX - w1 / 2 + 24, y1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#2b3a4a";
  ctx.fillRect(towerX - 4, towerTop - 12, 56, 12);
  ctx.fillStyle = changed.has("lamp") ? "#8fa8b8" : "#ffe08a";
  ctx.fillRect(towerX + 6, towerTop - 38, 36, 27);
  ctx.strokeStyle = "#2b3a4a";
  ctx.lineWidth = 3;
  ctx.strokeRect(towerX + 6, towerTop - 38, 36, 27);
  ctx.beginPath();
  ctx.moveTo(towerX + 24, towerTop - 38);
  ctx.lineTo(towerX + 24, towerTop - 11);
  ctx.stroke();
  ctx.fillStyle = "#c0392b";
  ctx.beginPath();
  ctx.moveTo(towerX - 2, towerTop - 38);
  ctx.lineTo(towerX + 24, towerTop - 62);
  ctx.lineTo(towerX + 50, towerTop - 38);
  ctx.closePath();
  ctx.fill();
  if (!changed.has("lamp")) {
    const beam = ctx.createLinearGradient(towerX + 42, 0, PANEL_W, 0);
    beam.addColorStop(0, "rgba(255,224,138,0.42)");
    beam.addColorStop(1, "rgba(255,224,138,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(towerX + 42, towerTop - 30);
    ctx.lineTo(PANEL_W, towerTop - 74);
    ctx.lineTo(PANEL_W, towerTop + 26);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#33415e";
  ctx.fillRect(towerX + 15, 196, 18, 24);
  ctx.fillStyle = "#ffe08a";
  ctx.fillRect(towerX + 18, 199, 12, 18);
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(towerX + 14, 256, 20, 36);

  // striped buoy bobbing off the island
  if (!changed.has("buoy")) {
    ctx.fillStyle = "#e63b2e";
    ctx.beginPath();
    ctx.moveTo(318, 316);
    ctx.lineTo(332, 288);
    ctx.lineTo(346, 316);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(324, 302, 16, 7);
    ctx.fillStyle = "#ffd23e";
    ctx.beginPath();
    ctx.arc(332, 284, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(332, 318, 24, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // starfish on the rocks
  if (!changed.has("starfish")) {
    ctx.fillStyle = "#ff8a5c";
    ctx.save();
    ctx.translate(238, 318);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 6 : 14;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // under the surface: reef, fish and the turtle
  const sea = ctx.createLinearGradient(0, 330, 0, PANEL_H);
  sea.addColorStop(0, "rgba(20,96,126,0.25)");
  sea.addColorStop(1, "rgba(8,48,74,0.72)");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 330, PANEL_W, PANEL_H - 330);
  ctx.fillStyle = "#e8d9a8";
  ctx.beginPath();
  ctx.ellipse(280, 438, 340, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  paintCoral(ctx, 66, 420, 86, "#ff6b81", 167);
  paintCoral(ctx, 128, 424, 58, "#ff9e5c", 173);
  paintCoral(ctx, 492, 422, 92, changed.has("coral") ? "#b388ff" : "#ff6b81", 179);
  paintCoral(ctx, 432, 426, 54, "#ffd23e", 181);
  paintFish(ctx, 274, 364, 1, changed.has("fish") ? "#57d977" : "#ffb347", 1);
  paintFish(ctx, 306, 384, 0.8, "#7ee2ff", -1);
  paintFish(ctx, 356, 348, 0.66, "#ff9ecb", 1);
  paintFish(ctx, 196, 392, 0.72, "#ffd23e", 1);
  if (!changed.has("turtle")) {
    ctx.fillStyle = "#2e9e6b";
    ctx.beginPath();
    ctx.ellipse(404, 392, 30, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#57b87e";
    ctx.beginPath();
    ctx.ellipse(404, 388, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1e6b45";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(404, 388, 12, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#2e9e6b";
    ctx.beginPath();
    ctx.arc(438, 386, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(384, 406, 11, 5, 0.6, 0, Math.PI * 2);
    ctx.ellipse(424, 406, 11, 5, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#10203a";
    ctx.beginPath();
    ctx.arc(441, 384, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // bubbles
  const rnd = seededRandom(191);
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.arc(30 + rnd() * 500, 338 + rnd() * 70, 2 + rnd() * 3.6, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- scene 6
function paintBalloon(ctx, x, y, scale, colors) {
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.ellipse(x, y, (34 - Math.abs(i - 2) * 9) * scale, 40 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(40,24,8,0.7)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 20 * scale, y + 32 * scale);
  ctx.lineTo(x - 9 * scale, y + 56 * scale);
  ctx.moveTo(x + 20 * scale, y + 32 * scale);
  ctx.lineTo(x + 9 * scale, y + 56 * scale);
  ctx.stroke();
  ctx.fillStyle = "#8c5a2e";
  ctx.fillRect(x - 11 * scale, y + 56 * scale, 22 * scale, 16 * scale);
  ctx.strokeStyle = "#5d3a14";
  ctx.strokeRect(x - 11 * scale, y + 56 * scale, 22 * scale, 16 * scale);
}

function paintFirework(ctx, x, y, r, color, seed) {
  const rnd = seededRandom(seed);
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + rnd() * 0.12;
    const len = r * (0.72 + rnd() * 0.34);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * 0.24, y + Math.sin(a) * r * 0.24);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * len, y + Math.sin(a) * len, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
}

function paintFestivalObservatory(ctx, changed) {
  paintSky(ctx, "#101736", "#2c2a5e", "#5d3a6e");
  paintStars(ctx, 211, 150, 300);
  paintMoon(ctx, 516, 54, 24, changed.has("moon"));
  paintFirework(ctx, 96, 82, 46, "#ff6b81", 223);
  if (!changed.has("firework")) paintFirework(ctx, 300, 62, 38, "#7ee2ff", 227);
  paintFirework(ctx, 452, 118, 34, "#ffd23e", 229);
  paintBalloon(ctx, 196, 96, 0.82, changed.has("balloon") ? ["#57d977", "#fff3d6", "#2e9e4f"] : ["#e63b2e", "#fff3d6", "#f39c12"]);
  paintBalloon(ctx, 392, 140, 0.58, changed.has("balloon-two") ? ["#7a3b8c", "#fff3d6", "#ff9ecb"] : ["#2e5d9e", "#fff3d6", "#7ee2ff"]);
  paintBird(ctx, 262, 150, 0.8, "#0d1230");
  if (!changed.has("bird")) paintBird(ctx, 140, 168, 0.9, "#0d1230");
  paintMountains(ctx, 322, "#1f2150", 233, "#d9e6ff");

  // observatory on the hill
  ctx.fillStyle = "#2e5d43";
  ctx.beginPath();
  ctx.ellipse(92, 356, 170, 66, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d9c8e8";
  ctx.fillRect(46, 244, 92, 74);
  ctx.fillStyle = changed.has("dome") ? "#1f7a6d" : "#8c7bb8";
  ctx.beginPath();
  ctx.arc(92, 244, 50, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#241b3d";
  ctx.save();
  ctx.translate(92, 244);
  ctx.rotate(-0.7);
  ctx.fillRect(-9, -84, 18, 44);
  ctx.restore();
  ctx.fillStyle = changed.has("obs-window") ? "#33415e" : "#ffe08a";
  ctx.fillRect(80, 272, 24, 30);
  ctx.strokeStyle = "#4a3566";
  ctx.lineWidth = 2.2;
  ctx.strokeRect(80, 272, 24, 30);

  paintHouse(ctx, 238, 330, 78, 84, "#6d4a6e", "#3c2450", 239);
  paintHouse(ctx, 330, 330, 68, 66, "#7a5a44", changed.has("roof") ? "#1f7a6d" : "#5d2f3c", 241);
  paintHouse(ctx, 462, 330, 80, 92, "#5d4a7a", "#32224f", 251);
  paintPineTree(ctx, 214, 334, 96, "#123d28");
  paintRoundTree(ctx, 424, 336, 32, "#1e6b45", changed.has("fruit") ? null : "#ffd23e");
  paintPineTree(ctx, 160, 338, 72, "#17512f");

  paintLanternString(ctx, 150, 196, 330, 182, 26, 5,
    changed.has("string-lantern")
      ? ["#ff6b81", "#ffd23e", "#ff8a5c", "#57d977", "#ff8a5c"]
      : ["#ff6b81", "#ffd23e", "#7ee2ff", "#57d977", "#ff8a5c"], 11);
  paintLanternString(ctx, 330, 182, 540, 204, 26, 5,
    ["#ffd23e", "#57d977", "#7ee2ff", "#b388ff", "#7ee2ff"], 11);

  // festival ground, stalls and the river in front
  ctx.fillStyle = "#274d38";
  ctx.fillRect(0, 330, PANEL_W, 44);
  paintMarketStall(ctx, 252, 372, 118, "#c0392b", "#fff3d6", ["#ff8a5c", "#ffd23e", "#e63b2e"]);
  paintMarketStall(ctx, 392, 378, 124, changed.has("awning") ? "#2e5d9e" : "#7a3b8c", "#ffd98a",
    ["#b388ff", "#ff9ecb", "#7ee2ff"]);
  paintFlowerBed(ctx, 16, 372, 150, 257, ["#ff6b81", "#ffd23e", "#b388ff", "#ffffff"]);
  if (!changed.has("cat")) paintCat(ctx, 196, 362, 1, "#e8862e");
  paintLantern(ctx, 226, 352, 12, "#ffb347", 0.42);
  paintWater(ctx, 386, "#16265e", "#3b3a7e", 263);
  paintReflection(ctx, 516, 386, 56, "#fdf3c9", 269);
  paintReflection(ctx, 96, 386, 70, "#ff6b81", 271);
  paintBoat(ctx, 96, 398, 0.62, "#5d2f3c", "#f4e9ff", changed.has("flag") ? "#57d977" : "#e63b2e");
  if (changed.has("extra-lantern")) paintLantern(ctx, 520, 356, 13, "#7ee2ff", 0.45);
  else paintLantern(ctx, 520, 356, 13, "#ff8ac2", 0.45);
}

// ---------------------------------------------------------------- catalogue
export const SCENES = [
  {
    name: "Lantern Harbor",
    subtitle: "Dawn over the quay — five small lies in the twin map.",
    timeLimit: 120,
    paint: paintLanternHarbor,
    diffs: [
      diff("bird", 332, 74, 27, "A gull has vanished from the dawn sky"),
      diff("roof", 133, 240, 34, "One harbour roof changed colour"),
      diff("lantern", 78, 224, 26, "The first quay lantern burns violet"),
      diff("flag", 152, 288, 27, "The big boat flies a different flag"),
      diff("cat", 430, 374, 28, "The harbour cat slipped away"),
    ],
  },
  {
    name: "The Astronomer's Garden",
    subtitle: "Charts, telescopes and one owl on duty.",
    timeLimit: 150,
    paint: paintAstronomersGarden,
    diffs: [
      diff("constellation", 226, 92, 28, "A new star joined the constellation"),
      diff("moon", 486, 66, 36, "The moon is only a crescent in the twin"),
      diff("ring", 352, 88, 38, "The ringed planet lost its ring"),
      diff("owl", 196, 272, 26, "The owl left its branch"),
      diff("fruit", 158, 330, 30, "The round tree lost its red fruit"),
      diff("telescope", 344, 324, 40, "The telescope aims higher"),
      diff("dome-window", 459, 298, 28, "The observatory window went dark"),
    ],
  },
  {
    name: "Night Market of Bells",
    subtitle: "Lanterns, bunting and three busy stalls.",
    timeLimit: 165,
    paint: paintNightMarket,
    diffs: [
      diff("string-lantern", 395, 129, 27, "One lantern on the string changed colour"),
      diff("bunting", 277, 196, 27, "A bunting flag is missing"),
      diff("awning", 100, 242, 36, "The first stall's awning turned teal"),
      diff("fruit", 230, 282, 31, "The middle stall sells greens now"),
      diff("sign", 282, 266, 28, "The hanging sign changed shape"),
      diff("crate", 201, 364, 28, "A crate vanished from the stack"),
      diff("cat", 486, 390, 29, "The market cat turned white"),
      diff("moon", 72, 62, 32, "The crescent moon is full in the twin"),
    ],
  },
  {
    name: "The Clockwork Library",
    subtitle: "Gears, candles and a clock that lies about the hour.",
    timeLimit: 180,
    paint: paintClockworkLibrary,
    diffs: [
      diff("book", 72, 150, 30, "One book on the left shelf turned white"),
      diff("gear", 366, 58, 27, "A brass gear turned sky blue"),
      diff("window-star", 248, 150, 28, "A bright star appeared in the window"),
      diff("ladder", 176, 220, 30, "A ladder rung is missing"),
      diff("clock", 280, 292, 38, "The clock shows a different hour"),
      diff("candle", 244, 318, 27, "One candle went out"),
      diff("globe", 352, 308, 34, "A continent vanished from the globe"),
      diff("rug", 280, 404, 28, "The rug's centre diamond changed colour"),
      diff("teapot", 460, 378, 29, "The teapot is gone"),
    ],
  },
  {
    name: "Coral Lighthouse",
    subtitle: "Stripes above the waves, a reef below them.",
    timeLimit: 195,
    paint: paintCoralLighthouse,
    diffs: [
      diff("cloud", 128, 140, 34, "An extra cloud drifted in"),
      diff("gull", 356, 96, 27, "A gull is missing"),
      diff("lamp", 180, 84, 34, "The lighthouse lamp went dark"),
      diff("stripe", 180, 178, 34, "The lighthouse stripes changed colour"),
      diff("sail-emblem", 466, 224, 28, "The sail emblem changed colour"),
      diff("starfish", 238, 318, 26, "The starfish left the rocks"),
      diff("fish", 274, 364, 29, "One fish turned green"),
      diff("turtle", 408, 392, 36, "The turtle swam away"),
      diff("coral", 492, 384, 36, "The tall coral turned violet"),
      diff("buoy", 332, 302, 28, "The striped buoy sank without a trace"),
    ],
  },
  {
    name: "Festival of the Twin Observatory",
    subtitle: "Fireworks, balloons and every lantern lit — twelve lies.",
    timeLimit: 225,
    paint: paintFestivalObservatory,
    diffs: [
      diff("firework", 300, 62, 40, "A whole firework is missing"),
      diff("balloon", 196, 104, 42, "The big balloon changed colours"),
      diff("bird", 140, 168, 26, "A bird vanished under the fireworks"),
      diff("string-lantern", 240, 238, 27, "One festival lantern changed colour"),
      diff("obs-window", 92, 287, 28, "The observatory window went dark"),
      diff("dome", 92, 218, 34, "The observatory dome changed colour"),
      diff("balloon-two", 392, 146, 34, "The small balloon changed colours"),
      diff("awning", 454, 264, 36, "A stall awning changed colour"),
      diff("cat", 196, 356, 28, "The festival cat slipped away"),
      diff("flag", 102, 362, 26, "The river boat flies a different flag"),
      diff("extra-lantern", 520, 356, 26, "The last lantern changed colour"),
      diff("moon", 516, 54, 30, "The festival moon is a crescent in the twin"),
    ],
  },
];
