// main.js — boots Nara and the Dark Beacon: the render loop, mouse and keyboard
// input, and the game state. The canvas is 1280x800; all art is drawn in code.
import { drawSky, drawHeadland, drawLighthouse } from './scene.js';
import { drawNara, drawGull, drawRock } from './character.js';
import { drawDialogueBar, drawInventory } from './dialogue.js';
import { HOTSPOTS, hotspotAt, drawHotspotGlows, drawCursorLabel, useHotspot } from './hotspots.js';
import { stateForShot, readShotParam } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = 1280;
const H = 800;

const state = stateForShot(readShotParam());
let hovered = null;
let mouse = { x: -1, y: -1 };
let inventorySlots = [];
let winAt = 0;

function draw(time) {
  ctx.clearRect(0, 0, W, H);
  drawSky(ctx, W, H, state.lit);
  drawHeadland(ctx, W, H);
  drawLighthouse(ctx, state.lit, state.doorOpen, time);
  drawRock(ctx, 1055, 640);
  const bob = Math.sin(time * 0.002) * 2;
  drawGull(ctx, 1055, 632, state.gullAwake);
  drawHotspotGlows(ctx, hovered ? hovered.id : null, time);
  const naraBob = state.lit ? 0 : bob;
  // Nara always faces the lighthouse (to the right of the path).
  drawNara(ctx, state.naraX, 700, 1, naraBob);
  drawDialogueBar(ctx, W, state.text, state.speaker);
  inventorySlots = drawInventory(ctx, W, state.selectedItem, mouse);
  if (hovered) drawCursorLabel(ctx, hovered.label, mouse.x, mouse.y);
  if (state.lit) drawWinBanner(ctx, time);
}

function drawWinBanner(ctx, time) {
  const alpha = Math.min(1, (time - winAt) / 1200);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(13, 10, 30, 0.72)';
  ctx.fillRect(0, 250, W, 110);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('The beacon burns again!', W / 2, 292);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Nara lit the lamp — the ships can come home. Press R to play again.', W / 2, 332);
  ctx.restore();
}

function toCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('mousemove', (event) => {
  mouse = toCanvasCoords(event);
  const hit = hotspotAt(mouse.x, mouse.y);
  hovered = hit;
  canvas.style.cursor = hit ? 'pointer' : 'default';
  if (!hit && inventorySlots.some((s) => mouse.x >= s.x && mouse.x <= s.x + s.w && mouse.y >= s.y && mouse.y <= s.y + s.h)) {
    canvas.style.cursor = 'pointer';
  }
});

canvas.addEventListener('click', (event) => {
  const point = toCanvasCoords(event);
  const slot = inventorySlots.find((s) => point.x >= s.x && point.x <= s.x + s.w && point.y >= s.y && point.y <= s.y + s.h);
  if (slot) {
    state.selectedItem = state.selectedItem === slot.id ? null : slot.id;
    const item = slot.id === 'key' ? 'Brass key' : 'Pocket lantern';
    state.speaker = 'Nara';
    state.text = state.selectedItem ? `I hold up the ${item.toLowerCase()} — now click the door or the lamp.` : 'I put it away.';
    return;
  }
  const hit = hotspotAt(point.x, point.y);
  if (!hit) return;
  const result = useHotspot(state, hit.id, state.selectedItem);
  Object.assign(state, result.changes);
  state.speaker = result.speaker;
  state.text = result.text;
  if (result.changes.lit) winAt = performance.now();
  state.selectedItem = null;
});

window.addEventListener('keydown', (event) => {
  if (event.key === '1') state.selectedItem = state.selectedItem === 'key' ? null : 'key';
  if (event.key === '2') state.selectedItem = state.selectedItem === 'lantern' ? null : 'lantern';
  if (event.key === 'Escape') state.selectedItem = null;
  if (event.key === 'r' || event.key === 'R') {
    const fresh = stateForShot('start');
    Object.assign(state, fresh);
    winAt = 0;
  }
});

function frame(time) {
  draw(time);
  requestAnimationFrame(frame);
}
if (state.lit) winAt = 0;
requestAnimationFrame(frame);
