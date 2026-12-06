// character.js — Nara, the lighthouse keeper's apprentice, and Brine the sleepy gull.
// Both are drawn as simple silhouettes with a few warm highlights so they read at a glance.
export function drawNara(ctx, x, y, facing, bob) {
  const s = 1;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);

  // Cloak: deep teal, flaring at the hem.
  ctx.fillStyle = '#1f6f6b';
  ctx.beginPath();
  ctx.moveTo(0, -78);
  ctx.quadraticCurveTo(16, -74, 18, -52);
  ctx.lineTo(24, 0);
  ctx.lineTo(-24, 0);
  ctx.lineTo(-18, -52);
  ctx.quadraticCurveTo(-16, -74, 0, -78);
  ctx.closePath();
  ctx.fill();
  // Cloak hem trim, brass thread catching the last light.
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -4);
  ctx.lineTo(22, -4);
  ctx.stroke();

  // Head and hair: dark bob with a brass hairpin.
  ctx.fillStyle = '#2b1d33';
  ctx.beginPath();
  ctx.arc(0, -92, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(4, -90, 11, -Math.PI * 0.4, Math.PI * 0.75);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(-2, -106, 3, 12);

  // Her pocket lantern, glowing softly in her hand.
  ctx.fillStyle = '#3a2f52';
  ctx.fillRect(18, -46, 10, 16);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(20, -43, 6, 10);
  const glow = ctx.createRadialGradient(23, -38, 1, 23, -38, 26);
  glow.addColorStop(0, 'rgba(255, 215, 106, 0.5)');
  glow.addColorStop(1, 'rgba(255, 215, 106, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-3, -64, 52, 52);

  // Boots.
  ctx.fillStyle = '#241c38';
  ctx.fillRect(-14, -4, 11, 6);
  ctx.fillRect(4, -4, 11, 6);
  ctx.restore();
}

export function drawGull(ctx, x, y, awake) {
  ctx.save();
  ctx.translate(x, y);
  // Perched body: white-grey, hunched and round.
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 18, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9c4b8';
  ctx.beginPath();
  ctx.ellipse(-8, -12, 14, 8, -0.5, 0, Math.PI * 2);
  ctx.fill();
  // Head, beak and a very sleepy eye.
  ctx.fillStyle = '#f4f0e6';
  ctx.beginPath();
  ctx.arc(18, -20, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(27, -22);
  ctx.lineTo(40, -18);
  ctx.lineTo(27, -15);
  ctx.closePath();
  ctx.fill();
  if (awake) {
    ctx.fillStyle = '#1d1a24';
    ctx.beginPath();
    ctx.arc(21, -22, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#1d1a24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(17, -22);
    ctx.lineTo(25, -22);
    ctx.stroke();
  }
  // Thin legs on the rock.
  ctx.strokeStyle = '#e8a13c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, 16);
  ctx.lineTo(-6, 26);
  ctx.moveTo(8, 16);
  ctx.lineTo(8, 26);
  ctx.stroke();
  ctx.restore();
}

export function drawRock(ctx, x, y) {
  ctx.fillStyle = '#3d3454';
  ctx.beginPath();
  ctx.moveTo(x - 55, y + 30);
  ctx.quadraticCurveTo(x - 50, y - 12, x - 10, y - 18);
  ctx.quadraticCurveTo(x + 30, y - 22, x + 52, y + 6);
  ctx.quadraticCurveTo(x + 58, y + 30, x + 40, y + 30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(233, 154, 78, 0.3)';
  ctx.beginPath();
  ctx.moveTo(x - 50, y - 8);
  ctx.quadraticCurveTo(x - 10, y - 18, x + 30, y - 20);
  ctx.lineTo(x + 20, y - 8);
  ctx.lineTo(x - 30, y - 2);
  ctx.closePath();
  ctx.fill();
}
