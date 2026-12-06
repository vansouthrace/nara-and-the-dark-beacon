// scene.js — paints the dusk headland: sky, moon, sea, rocks and the lighthouse.
// Everything is drawn with canvas gradients and shapes, no image files.
export function drawSky(ctx, W, H, lit) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, '#1b1440');
  sky.addColorStop(0.55, '#4b2a63');
  sky.addColorStop(0.85, '#c96a3b');
  sky.addColorStop(1, '#e89a4e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 520);

  // Early stars, fading in as the sky darkens toward the top.
  ctx.fillStyle = '#fff8e0';
  const stars = [[90, 70], [210, 40], [330, 95], [470, 55], [620, 80], [760, 45], [900, 90], [1040, 55], [1160, 100], [150, 150], [540, 130], [830, 140], [1180, 180], [60, 220], [980, 190]];
  for (const [x, y] of stars) {
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // A low, sleepy moon, half-hidden by dusk haze.
  const moon = ctx.createRadialGradient(1060, 110, 8, 1060, 110, 70);
  moon.addColorStop(0, 'rgba(255, 244, 200, 0.95)');
  moon.addColorStop(0.4, 'rgba(255, 240, 190, 0.55)');
  moon.addColorStop(1, 'rgba(255, 240, 190, 0)');
  ctx.fillStyle = moon;
  ctx.fillRect(980, 30, 160, 160);
  ctx.fillStyle = '#ffefb0';
  ctx.beginPath();
  ctx.arc(1060, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(210, 190, 140, 0.6)';
  ctx.beginPath();
  ctx.arc(1048, 100, 6, 0, Math.PI * 2);
  ctx.arc(1072, 120, 4, 0, Math.PI * 2);
  ctx.fill();

  // The sea, dark with a last band of sunset light.
  const sea = ctx.createLinearGradient(0, 520, 0, 640);
  sea.addColorStop(0, '#e89a4e');
  sea.addColorStop(0.25, '#7a4a5e');
  sea.addColorStop(1, '#1d2b4a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 520, W, 120);
  ctx.strokeStyle = 'rgba(255, 220, 160, 0.35)';
  ctx.lineWidth = 2;
  for (const y of [545, 575, 605]) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 40) {
      const yy = y + Math.sin((x + y * 3) * 0.02) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  if (lit) {
    // The lit beacon throws a gold road across the water.
    const road = ctx.createLinearGradient(0, 520, 0, 640);
    road.addColorStop(0, 'rgba(255, 210, 110, 0.55)');
    road.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = road;
    ctx.beginPath();
    ctx.moveTo(560, 520);
    ctx.lineTo(760, 520);
    ctx.lineTo(880, 640);
    ctx.lineTo(440, 640);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawHeadland(ctx, W, H) {
  // Rocky headland the lighthouse stands on.
  ctx.fillStyle = '#2c2340';
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 660);
  ctx.bezierCurveTo(220, 620, 380, 640, 520, 655);
  ctx.bezierCurveTo(700, 672, 900, 640, 1080, 660);
  ctx.bezierCurveTo(1180, 670, 1240, 690, 1280, 700);
  ctx.lineTo(1280, 800);
  ctx.closePath();
  ctx.fill();

  // Grass tufts and pale rock edges catching the sunset.
  ctx.strokeStyle = '#4a3a68';
  ctx.lineWidth = 3;
  for (const [x, y] of [[120, 690], [300, 672], [880, 668], [1150, 682], [60, 730], [1010, 700]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8, y - 16);
    ctx.moveTo(x + 6, y);
    ctx.lineTo(x + 12, y - 14);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(233, 154, 78, 0.25)';
  ctx.beginPath();
  ctx.ellipse(640, 668, 420, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLighthouse(ctx, lit, doorOpen, time) {
  // Striped tower with a gallery and lamp room.
  const x = 590;
  ctx.fillStyle = '#3a2f52';
  ctx.beginPath();
  ctx.moveTo(x, 180);
  ctx.lineTo(x + 140, 180);
  ctx.lineTo(x + 118, 660);
  ctx.lineTo(x + 22, 660);
  ctx.closePath();
  ctx.fill();

  // Painted red bands, slightly narrower as the tower rises.
  ctx.fillStyle = '#a63d2f';
  for (const [top, bottom, inset] of [[250, 310, 6], [380, 440, 12], [510, 570, 18]]) {
    ctx.beginPath();
    ctx.moveTo(x + inset, top);
    ctx.lineTo(x + 140 - inset, top);
    ctx.lineTo(x + 140 - inset - 4, bottom);
    ctx.lineTo(x + inset + 4, bottom);
    ctx.closePath();
    ctx.fill();
  }

  // Gallery railing and lamp room.
  ctx.fillStyle = '#241c38';
  ctx.fillRect(x - 12, 168, 164, 14);
  ctx.fillStyle = lit ? '#ffd76a' : '#3d3358';
  ctx.fillRect(x + 18, 118, 104, 52);
  ctx.strokeStyle = '#241c38';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 18, 118, 104, 52);
  ctx.beginPath();
  ctx.moveTo(x + 52, 118);
  ctx.lineTo(x + 52, 170);
  ctx.moveTo(x + 88, 118);
  ctx.lineTo(x + 88, 170);
  ctx.stroke();
  ctx.fillStyle = '#241c38';
  ctx.beginPath();
  ctx.moveTo(x + 8, 118);
  ctx.lineTo(x + 132, 118);
  ctx.lineTo(x + 118, 96);
  ctx.lineTo(x + 22, 96);
  ctx.closePath();
  ctx.fill();

  if (lit) {
    // Sweeping beam, slowly turning.
    const angle = Math.sin(time * 0.0004) * 0.5;
    ctx.save();
    ctx.translate(x + 70, 144);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 620, 0);
    beam.addColorStop(0, 'rgba(255, 215, 106, 0.85)');
    beam.addColorStop(1, 'rgba(255, 215, 106, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(620, -70);
    ctx.lineTo(620, 70);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const glow = ctx.createRadialGradient(x + 70, 144, 4, x + 70, 144, 90);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.8)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 20, 54, 180, 180);
  }

  // The wooden door at the tower's foot.
  const dx = x + 48;
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.moveTo(dx, 660);
  ctx.lineTo(dx, 566);
  ctx.quadraticCurveTo(dx + 22, 548, dx + 44, 566);
  ctx.lineTo(dx + 44, 660);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2e1d10';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (doorOpen) {
    ctx.fillStyle = '#120c22';
    ctx.beginPath();
    ctx.moveTo(dx + 4, 660);
    ctx.lineTo(dx + 4, 568);
    ctx.quadraticCurveTo(dx + 22, 552, dx + 40, 568);
    ctx.lineTo(dx + 40, 660);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 200, 100, 0.35)';
    ctx.beginPath();
    ctx.moveTo(dx + 40, 660);
    ctx.lineTo(dx + 40, 568);
    ctx.lineTo(dx + 66, 576);
    ctx.lineTo(dx + 66, 660);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(dx + 36, 618, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}
