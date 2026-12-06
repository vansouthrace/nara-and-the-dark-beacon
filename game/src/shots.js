// shots.js — deterministic states for the screenshots (?shot=start|play|end).
// Each shot is a real game state, set before the first frame is drawn, so the
// screenshots are reproducible renders of the game's own code.
export function stateForShot(shot) {
  const base = {
    doorOpen: false,
    lit: false,
    gullAwake: false,
    naraX: 420,
    selectedItem: null,
    speaker: 'Nara',
    text: 'The beacon’s been dark three nights. Tonight, I light it — before the ships give up on us.',
  };
  if (shot === 'play') {
    return {
      ...base,
      doorOpen: true,
      gullAwake: true,
      naraX: 640,
      selectedItem: 'lantern',
      speaker: 'Brine the gull',
      text: 'Squawk! Door’s open, keeper-girl. Now wake the lamp — your little lantern knows how.',
    };
  }
  if (shot === 'end') {
    return {
      ...base,
      doorOpen: true,
      lit: true,
      gullAwake: true,
      naraX: 640,
      selectedItem: null,
      speaker: 'Nara',
      text: 'The beacon burns again — the ships can come home tonight.',
    };
  }
  return base;
}

export function readShotParam() {
  // Reads ?shot= from the URL; anything unknown falls back to the opening scene.
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  return shot === 'play' || shot === 'end' ? shot : 'start';
}
