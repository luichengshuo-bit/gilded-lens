(function() {
  let ctx = null;
  let enabled = true;

  function getAudioContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function toggle() {
    enabled = !enabled;
    return enabled;
  }

  function playTone(freq, type, duration, gainVal = 0.1) {
    if (!enabled) return;
    try {
      const ac = getAudioContext();
      if (!ac) return;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(gainVal, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + duration);
    } catch(e) {}
  }

  function playFind(streak) {
    if (!enabled) return;
    const base = 440 + Math.min(streak, 8) * 55;
    playTone(base, 'triangle', 0.18, 0.12);
    setTimeout(() => playTone(base * 1.25, 'sine', 0.2, 0.1), 80);
  }

  function playMiss() {
    if (!enabled) return;
    playTone(130, 'sawtooth', 0.22, 0.15);
  }

  function playHint() {
    if (!enabled) return;
    playTone(587.33, 'sine', 0.15, 0.1);
    setTimeout(() => playTone(880, 'sine', 0.25, 0.1), 100);
  }

  function playClear() {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => playTone(n, 'triangle', 0.3, 0.12), i * 110);
    });
  }

  function playTimeout() {
    if (!enabled) return;
    playTone(220, 'sawtooth', 0.3, 0.15);
    setTimeout(() => playTone(164.81, 'sawtooth', 0.4, 0.15), 180);
  }

  window.SpotAudio = {
    get enabled() { return enabled; },
    toggle: toggle,
    playFind: playFind,
    playMiss: playMiss,
    playHint: playHint,
    playClear: playClear,
    playTimeout: playTimeout
  };
})();
