(function() {
  function mulberry32(seed) {
    let t = seed >>> 0;
    return function() {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), t | 1);
      r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hash2d(x, y, seed) {
    let h = seed ^ Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function pick(rng, arr) {
    if (!arr || arr.length === 0) return null;
    return arr[Math.floor(rng() * arr.length)];
  }

  window.SpotRng = { mulberry32: mulberry32, hash2d: hash2d, pick: pick };
})();
