// hotspots.js — the three usable hotspots and what clicking them does.
// The puzzle is solved from the story, not by combining everything with
// everything: the key opens the door, the lantern wakes the lamp, and the
// gull remembers what you have already done.
export const HOTSPOTS = [
  {
    id: 'door',
    label: 'Lighthouse door',
    // Door at the lighthouse foot (drawn in scene.js).
    x: 638, y: 566, w: 48, h: 100,
    glow: { x: 662, y: 616, r: 52 },
  },
  {
    id: 'lamp',
    label: 'Beacon lamp',
    // Lamp room at the top of the tower.
    x: 608, y: 96, w: 104, h: 74,
    glow: { x: 660, y: 133, r: 62 },
  },
  {
    id: 'gull',
    label: 'Sleepy gull',
    // Brine, perched on the rock at the right of the path, half-asleep until spoken to.
    x: 1010, y: 600, w: 90, h: 80,
    glow: { x: 1055, y: 640, r: 58 },
  },
];

export function hotspotAt(x, y) {
  return HOTSPOTS.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) ?? null;
}

export function drawHotspotGlows(ctx, hoveredId, time) {
  for (const h of HOTSPOTS) {
    const pulse = 0.28 + 0.12 * Math.sin(time * 0.002 + h.x);
    const alpha = h.id === hoveredId ? 0.55 : pulse;
    const g = ctx.createRadialGradient(h.glow.x, h.glow.y, 4, h.glow.x, h.glow.y, h.glow.r);
    g.addColorStop(0, `rgba(255, 215, 106, ${alpha})`);
    g.addColorStop(1, 'rgba(255, 215, 106, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(h.glow.x - h.glow.r, h.glow.y - h.glow.r, h.glow.r * 2, h.glow.r * 2);
    // A small pulsing sparkle above each hotspot, so it reads as clickable at a glance.
    const sparkle = 0.55 + 0.35 * Math.sin(time * 0.003 + h.x * 2);
    ctx.fillStyle = `rgba(255, 215, 106, ${sparkle})`;
    ctx.beginPath();
    ctx.arc(h.glow.x, h.glow.y - h.glow.r - 6, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawCursorLabel(ctx, label, mx, my) {
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(label).width + 20;
  const x = Math.min(mx + 16, 1280 - w - 8);
  const y = Math.max(my - 34, 8);
  ctx.fillStyle = 'rgba(13, 10, 30, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 26, 7);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 10, y + 14);
}

// The heart of the puzzle: what a click on a hotspot says and does.
// Returns the new dialogue { speaker, text } and the state changes to apply.
export function useHotspot(state, hotspotId, selectedItem) {
  if (hotspotId === 'door') {
    if (state.doorOpen) {
      return { speaker: 'Nara', text: 'The door stands open — the stairs wind up to the lamp room.', changes: {} };
    }
    if (selectedItem === 'key') {
      return {
        speaker: 'Nara',
        text: 'The brass key turns with a rusty click. The door swings open — up the stairs, to the lamp!',
        changes: { doorOpen: true, naraX: 640 },
      };
    }
    return {
      speaker: 'Nara',
      text: 'Locked tight. The old keeper’s brass key should fit — it’s in my satchel, in the inventory below.',
      changes: {},
    };
  }
  if (hotspotId === 'lamp') {
    if (state.lit) {
      return { speaker: 'Nara', text: 'The beacon burns again — the ships can come home tonight.', changes: {} };
    }
    if (!state.doorOpen) {
      return {
        speaker: 'Nara',
        text: 'The lamp room is high above me, behind that locked door. I can’t reach it from the path.',
        changes: {},
      };
    }
    if (selectedItem === 'lantern') {
      return {
        speaker: 'Nara',
        text: 'I hold my pocket lantern to the great lamp — and the beacon catches, gold and roaring, across the sea!',
        changes: { lit: true },
      };
    }
    return {
      speaker: 'Nara',
      text: 'The great lamp is dry and dark. My pocket lantern could wake it — if I hold it up first.',
      changes: {},
    };
  }
  // The gull: an NPC who remembers what you did.
  if (state.lit) {
    return { speaker: 'Brine the gull', text: 'Squawk! Light at last — even a gull can sleep easy now.', changes: { gullAwake: true } };
  }
  if (state.doorOpen) {
    return { speaker: 'Brine the gull', text: 'Squawk! Door’s open, keeper-girl. Now wake the lamp — your little lantern knows how.', changes: { gullAwake: true } };
  }
  return {
    speaker: 'Brine the gull',
    text: 'Squawk! Three nights dark, and the ships keep circling. The key opens the door, the lantern wakes the lamp — even a gull knows that.',
    changes: { gullAwake: true },
  };
}
