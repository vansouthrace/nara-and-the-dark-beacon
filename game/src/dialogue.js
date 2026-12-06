// dialogue.js — the dialogue line and the inventory strip (two objects).
// The strip and the dialogue bar are drawn on the canvas so the screenshots
// always show them, whatever browser the game is opened in.
export const INVENTORY = [
  { id: 'key', name: 'Brass key', hint: 'The old keeper’s key — it fits the lighthouse door.' },
  { id: 'lantern', name: 'Pocket lantern', hint: 'A small lantern, still warm. It can wake the beacon lamp.' },
];

export function drawDialogueBar(ctx, W, text, speaker) {
  const x = 40;
  const y = 668;
  const w = W - 80;
  const h = 62;
  ctx.fillStyle = 'rgba(13, 10, 30, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(speaker, x + 20, y + 15);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, text, w - 40).slice(0, 2);
  lines.forEach((line, i) => ctx.fillText(line, x + 20, y + 38 + i * 18));
}

export function drawInventory(ctx, W, selectedId, mouse) {
  const slotW = 150;
  const slotH = 44;
  const gap = 12;
  const totalW = slotW * 2 + gap;
  const x0 = (W - totalW) / 2;
  const y = 742;
  const slots = [];
  INVENTORY.forEach((item, i) => {
    const x = x0 + i * (slotW + gap);
    const selected = item.id === selectedId;
    const hovered = mouse.x >= x && mouse.x <= x + slotW && mouse.y >= y && mouse.y <= y + slotH;
    ctx.fillStyle = selected ? 'rgba(217, 164, 65, 0.35)' : 'rgba(13, 10, 30, 0.85)';
    ctx.beginPath();
    ctx.roundRect(x, y, slotW, slotH, 9);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd76a' : hovered ? '#cfc9e8' : '#5a4f7d';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    // A tiny drawn icon for each object.
    if (item.id === 'key') drawKeyIcon(ctx, x + 22, y + 22);
    else drawLanternIcon(ctx, x + 22, y + 22);
    ctx.fillStyle = '#f2ead8';
    ctx.font = '15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.name, x + 42, y + 23);
    slots.push({ id: item.id, x, y, w: slotW, h: slotH });
  });
  // (The label lives in the page's hint line under the canvas, not on it,
  // so it never collides with the dialogue bar above the strip.)
  return slots;
}

function drawKeyIcon(ctx, cx, cy) {
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx - 6, cy, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 1, cy);
  ctx.lineTo(cx + 14, cy);
  ctx.moveTo(cx + 10, cy);
  ctx.lineTo(cx + 10, cy + 5);
  ctx.moveTo(cx + 14, cy);
  ctx.lineTo(cx + 14, cy + 5);
  ctx.stroke();
}

function drawLanternIcon(ctx, cx, cy) {
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - 7, cy - 9, 14, 18);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(cx - 4, cy - 6, 8, 12);
  ctx.beginPath();
  ctx.moveTo(cx - 4, cy - 9);
  ctx.quadraticCurveTo(cx, cy - 15, cx + 4, cy - 9);
  ctx.stroke();
}

// Wraps a long dialogue line to fit the bar, so no line is ever cut off.
export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}
