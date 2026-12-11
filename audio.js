(() => {
  'use strict';
  let ac = null;
  window.beep = function beep(f, d = 0.08, type = 'square', v = 0.025) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.value = f;
      g.gain.value = v;
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
      o.stop(ac.currentTime + d);
    } catch (e) {}
  };
})();
