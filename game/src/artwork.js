(function(window) {
  'use strict';

  function drawScene(ctx, scene, side, variantMask, timeMs) {
    const w = 580, h = 508;
    ctx.save();
    ctx.clearRect(0, 0, w, h);

    const diffs = {};
    if (scene && scene.diffs) {
      for (let i = 0; i < scene.diffs.length; i++) {
        const d = scene.diffs[i];
        diffs[d.id] = d;
      }
    }

    const isAlt = (id) => !!(variantMask && variantMask[id]);

    switch (scene.id) {
      case 'attic':
        if (window.SpotArtDay && window.SpotArtDay.drawAttic) {
          window.SpotArtDay.drawAttic(ctx, w, h, isAlt, diffs, timeMs);
        }
        break;
      case 'glasshouse':
        if (window.SpotArtDay && window.SpotArtDay.drawGlasshouse) {
          window.SpotArtDay.drawGlasshouse(ctx, w, h, isAlt, diffs, timeMs);
        }
        break;
      case 'harbor':
        if (window.SpotArtDay && window.SpotArtDay.drawHarbor) {
          window.SpotArtDay.drawHarbor(ctx, w, h, isAlt, diffs, timeMs);
        }
        break;
      case 'market':
        if (window.SpotArtNight && window.SpotArtNight.drawMarket) {
          window.SpotArtNight.drawMarket(ctx, w, h, isAlt, diffs, timeMs);
        }
        break;
      case 'clockmaker':
        if (window.SpotArtNight && window.SpotArtNight.drawClockmaker) {
          window.SpotArtNight.drawClockmaker(ctx, w, h, isAlt, diffs, timeMs);
        }
        break;
    }

    window.SpotArtCommon.vignetteFrame(ctx, w, h);
    ctx.restore();
  }

  window.SpotArtwork = {
    drawScene: drawScene
  };

})(window);
