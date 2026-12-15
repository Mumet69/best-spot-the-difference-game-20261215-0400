// input.js — pointer and keyboard handling for the two panels.
// A click on either picture is reported in panel space (560 x 420);
// the brass keyboard lens moves with the arrow keys and marks with
// Enter, so the whole game is playable without a mouse.

import { PANEL_W, PANEL_H } from "./render.js";

export function panelPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * PANEL_W;
  const y = ((event.clientY - rect.top) / rect.height) * PANEL_H;
  return { x, y };
}

export function attachPanelPointer(canvas, side, onMark) {
  canvas.addEventListener("pointerdown", (event) => {
    const point = panelPointFromEvent(canvas, event);
    onMark(side, point.x, point.y);
  });
}

export class KeyboardLens {
  constructor() {
    this.x = PANEL_W / 2;
    this.y = PANEL_H / 2;
    this.visible = false;
    this.side = "left";
  }

  move(dx, dy) {
    this.visible = true;
    this.x = Math.min(PANEL_W - 12, Math.max(12, this.x + dx));
    this.y = Math.min(PANEL_H - 12, Math.max(12, this.y + dy));
  }

  switchSide() {
    this.visible = true;
    this.side = this.side === "left" ? "right" : "left";
  }
}

export function attachKeyboard(handlers) {
  window.addEventListener("keydown", (event) => {
    const key = event.key;
    const step = event.shiftKey ? 34 : 15;
    if (key === "ArrowLeft") { handlers.moveLens(-step, 0); event.preventDefault(); }
    else if (key === "ArrowRight") { handlers.moveLens(step, 0); event.preventDefault(); }
    else if (key === "ArrowUp") { handlers.moveLens(0, -step); event.preventDefault(); }
    else if (key === "ArrowDown") { handlers.moveLens(0, step); event.preventDefault(); }
    else if (key === "Tab") { handlers.switchLensSide(); event.preventDefault(); }
    else if (key === "Enter" || key === " ") { handlers.markWithLens(); event.preventDefault(); }
    else if (key === "h" || key === "H") handlers.useHint();
    else if (key === "p" || key === "P") handlers.togglePause();
    else if (key === "r" || key === "R") handlers.restartScene();
    else if (key === "m" || key === "M") handlers.toggleMode();
  });
}
