(function(window) {
  'use strict';

  function gradRect(ctx, x, y, w, h, stopsOrColor1, verticalOrColor2, maybeVertical) {
    let stops, vertical;
    if (Array.isArray(stopsOrColor1)) {
      stops = stopsOrColor1;
      vertical = verticalOrColor2 !== false;
    } else {
      stops = [[0, stopsOrColor1], [1, verticalOrColor2]];
      vertical = maybeVertical !== false;
    }
    const grad = vertical ? ctx.createLinearGradient(x, y, x, y + h) : ctx.createLinearGradient(x, y, x + w, y);
    for (let i = 0; i < stops.length; i++) {
      grad.addColorStop(stops[i][0], stops[i][1]);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
  }

  function glow(ctx, x, y, r, colorInner, colorOuter) {
    colorOuter = colorOuter || 'rgba(0,0,0,0)';
    if (r <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, colorInner);
    g.addColorStop(1, colorOuter);
    ctx.save();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function shadow(ctx, x, y, rx, ry, alpha) {
    alpha = alpha !== undefined ? alpha : 0.32;
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, ' + alpha + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function rrect(ctx, x, y, w, h, rad, fill, stroke, lw) {
    lw = lw !== undefined ? lw : 2;
    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, rad);
    } else {
      ctx.rect(x, y, w, h);
    }
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
    ctx.restore();
  }

  function planks(ctx, y0, y1, w, step, c1, c2, vertical) {
    vertical = vertical || false;
    ctx.save();
    if (vertical) {
      for (let x = 0; x < w; x += step) {
        ctx.fillStyle = (x / step) % 2 === 0 ? c1 : c2;
        ctx.fillRect(x, y0, step, y1 - y0);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + step, y0);
        ctx.lineTo(x + step, y1);
        ctx.stroke();
      }
    } else {
      for (let y = y0; y < y1; y += step) {
        ctx.fillStyle = Math.floor((y - y0) / step) % 2 === 0 ? c1 : c2;
        ctx.fillRect(0, y, w, step);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y + step);
        ctx.lineTo(w, y + step);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function gear(ctx, x, y, r, teeth, fill, stroke, holeR) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke || '#222';
    ctx.lineWidth = 2;

    ctx.beginPath();
    const angleStep = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a = i * angleStep;
      const a1 = a + angleStep * 0.25;
      const a2 = a + angleStep * 0.75;
      const a3 = a + angleStep;
      if (i === 0) {
        ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.lineTo(Math.cos(a1) * (r * 1.2), Math.sin(a1) * (r * 1.2));
      ctx.lineTo(Math.cos(a2) * (r * 1.2), Math.sin(a2) * (r * 1.2));
      ctx.lineTo(Math.cos(a3) * r, Math.sin(a3) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Spokes / inner hub
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = stroke;
    ctx.fill();

    if (holeR) {
      ctx.beginPath();
      ctx.arc(0, 0, holeR, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function cloud(ctx, x, y, scale, color) {
    ctx.save();
    ctx.fillStyle = color || 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(x, y, 20 * scale, 0, Math.PI * 2);
    ctx.arc(x + 18 * scale, y - 8 * scale, 15 * scale, 0, Math.PI * 2);
    ctx.arc(x + 35 * scale, y + 2 * scale, 16 * scale, 0, Math.PI * 2);
    ctx.arc(x + 15 * scale, y + 8 * scale, 14 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function lantern(ctx, x, y, rx, ry, bodyColor, glowColor, tassel) {
    ctx.save();
    // Hanging cord
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y - ry - 25);
    ctx.lineTo(x, y - ry);
    ctx.stroke();

    if (glowColor) {
      glow(ctx, x, y, rx * 2.2, glowColor);
    }

    // Body
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Ribs
    ctx.beginPath();
    ctx.arc(x, y, rx * 0.5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, rx * 0.5, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.stroke();

    // Caps
    ctx.fillStyle = '#442211';
    ctx.fillRect(x - rx * 0.4, y - ry - 4, rx * 0.8, 6);
    ctx.fillRect(x - rx * 0.4, y + ry - 2, rx * 0.8, 6);

    // Tassel
    if (tassel !== false) {
      ctx.strokeStyle = '#8b5a2b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y + ry + 4);
      ctx.lineTo(x, y + ry + 20);
      ctx.stroke();
    }
    ctx.restore();
  }

  function pottedPlant(ctx, x, y, scale, potColor, leafColor, bloomColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Pot
    ctx.fillStyle = potColor || '#c86432';
    ctx.beginPath();
    ctx.moveTo(-15, 0);
    ctx.lineTo(15, 0);
    ctx.lineTo(10, 25);
    ctx.lineTo(-10, 25);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#96411e';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rim
    ctx.fillStyle = potColor;
    ctx.fillRect(-18, -4, 36, 6);
    ctx.strokeRect(-18, -4, 36, 6);

    // Leaves
    ctx.fillStyle = leafColor || '#2e7d32';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 6, -10 - Math.abs(i) * 3, 5, 12, (i * 0.25), 0, Math.PI * 2);
      ctx.fill();
    }

    // Blossoms
    if (bloomColor) {
      ctx.fillStyle = bloomColor;
      [-10, 0, 10].forEach(bx => {
        ctx.beginPath();
        ctx.arc(bx, -22, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }

  function vignetteFrame(ctx, w, h) {
    ctx.save();
    // Warm vignette gradient
    const grad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.7);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, 'rgba(40, 20, 5, 0.55)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Gilded inner matte border
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(120, 95, 20, 0.6)';
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.restore();
  }

  function getDiff(diffs, id) {
    return (diffs && diffs[id]) || null;
  }

  window.SpotArtCommon = {
    gradRect: gradRect,
    glow: glow,
    drawGlow: glow,
    shadow: shadow,
    rrect: rrect,
    planks: planks,
    gear: gear,
    cloud: cloud,
    lantern: lantern,
    pottedPlant: pottedPlant,
    getDiff: getDiff,
    vignetteFrame: vignetteFrame
  };

})(window);
