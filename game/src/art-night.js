/* game/src/art-night.js */
(function() {
  const C = window.SpotArtCommon;

  function drawMarket(ctx, w, h, isAlt, diffs, timeMs) {
    // 1. Twilight sky & background alley (fixed shared base backdrop)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 110);
    skyGrad.addColorStop(0, '#0a050f');
    skyGrad.addColorStop(1, '#2b161e');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Starry indigo night sky snippet at top + glowing twinkling stars
    ctx.fillStyle = '#e2f0d9';
    [[45, 25], [120, 15], [210, 20], [310, 30], [390, 18], [480, 40], [80, 55], [260, 45], [430, 60], [530, 25]].forEach(([sx, sy], idx) => {
      const alpha = 0.5 + 0.5 * Math.sin((timeMs * 0.003) + idx);
      ctx.fillStyle = idx % 2 === 0 ? `rgba(226, 240, 217, ${alpha})` : `rgba(241, 196, 15, ${alpha})`;
      ctx.fillRect(sx, sy, 2, 2);
    });

    // Crescent moon with soft glow
    C.drawGlow(ctx, 380, 45, 30, 'rgba(241, 196, 15, 0.4)', 'rgba(0,0,0,0)');
    ctx.fillStyle = '#f1c40f';
    ctx.beginPath();
    ctx.arc(380, 45, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0a050f';
    ctx.beginPath();
    ctx.arc(385, 42, 12, 0, Math.PI * 2);
    ctx.fill();

    // Alley architecture - buildings left & right with warm shoji windows
    ctx.fillStyle = '#1c0d12';
    ctx.fillRect(0, 80, 130, h - 80);
    ctx.fillRect(370, 80, w - 370, h - 80);

    // Shoji lattice windows / panels on alley walls
    ctx.fillStyle = '#f39c12';
    ctx.fillRect(25, 160, 40, 60);
    ctx.fillRect(490, 160, 40, 60);
    ctx.strokeStyle = '#2b161e';
    ctx.lineWidth = 2;
    // Left shoji lattice
    ctx.beginPath();
    ctx.moveTo(45, 160); ctx.lineTo(45, 220);
    ctx.moveTo(25, 180); ctx.lineTo(65, 180);
    ctx.moveTo(25, 200); ctx.lineTo(65, 200);
    // Right shoji lattice
    ctx.moveTo(510, 160); ctx.lineTo(510, 220);
    ctx.moveTo(490, 180); ctx.lineTo(530, 180);
    ctx.moveTo(490, 200); ctx.lineTo(530, 200);
    ctx.stroke();

    // Curved tiled pagoda eaves & roof ridge details on both left & right alley walls
    ctx.fillStyle = '#3a1b24';
    ctx.beginPath();
    ctx.moveTo(0, 110); ctx.lineTo(150, 130); ctx.lineTo(140, 155); ctx.lineTo(0, 140); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w, 110); ctx.lineTo(350, 130); ctx.lineTo(360, 155); ctx.lineTo(w, 140); ctx.fill();

    // Roof tile ridge highlights
    ctx.strokeStyle = '#5a2b38';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(10, 120); ctx.lineTo(140, 138);
    ctx.moveTo(w - 10, 120); ctx.lineTo(360, 138);
    ctx.stroke();

    // Wet cobblestone street floor perspective grid
    ctx.fillStyle = '#150b0f';
    ctx.fillRect(0, 360, w, h - 360);
    ctx.strokeStyle = '#27171d';
    ctx.lineWidth = 1.5;
    for (let y = 370; y < h; y += 18) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    // Vertical perspective joints for cobblestones
    for (let x = 0; x <= w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 360);
      ctx.lineTo(x + (x - w/2) * 0.4, h);
      ctx.stroke();
    }

    // Wet pavement glossy warm lantern color reflections
    const gradReflect = ctx.createLinearGradient(w/2, 360, w/2, h);
    gradReflect.addColorStop(0, 'rgba(231, 76, 60, 0.35)');
    gradReflect.addColorStop(0.5, 'rgba(243, 156, 18, 0.25)');
    gradReflect.addColorStop(1, 'rgba(52, 152, 219, 0.1)');
    ctx.fillStyle = gradReflect;
    ctx.fillRect(0, 360, w, h - 360);

    // Overhead string of festival lantern cables (curved catenary)
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 100);
    ctx.quadraticCurveTo(w/2, 180, w - 20, 100);
    ctx.stroke();

    // 3 extra ambient glowing paper lanterns strung along the overhead festoon cable (identical on both sides)
    const ambientLanternXs = [110, 240, 460];
    ambientLanternXs.forEach((ax, idx) => {
      const ay = 100 + Math.sin((ax / w) * Math.PI) * 55;
      C.drawGlow(ctx, ax, ay, 28, 'rgba(243, 156, 18, 0.4)', 'rgba(0,0,0,0)');
      ctx.fillStyle = idx === 1 ? '#e74c3c' : '#f39c12';
      ctx.beginPath();
      ctx.arc(ax, ay, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a2b38';
      ctx.fillRect(ax - 2, ay - 16, 4, 4);
    });

    // mkt_1 (182, 148): Glowing paper lantern crimson vs jade-emerald
    const d1 = diffs['mkt_1'];
    if (d1) {
      const isAlt1 = isAlt('mkt_1');
      C.drawGlow(ctx, d1.x, d1.y, 45, isAlt1 ? 'rgba(46, 204, 113, 0.4)' : 'rgba(231, 76, 60, 0.4)', 'rgba(0,0,0,0)');
      ctx.fillStyle = isAlt1 ? '#2ecc71' : '#e74c3c';
      ctx.beginPath();
      ctx.arc(d1.x, d1.y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78281f';
      ctx.fillRect(d1.x - 3, d1.y - 24, 6, 6);
    }

    // mkt_7 (318, 128): Extra amber festival lantern overhead
    const d7 = diffs['mkt_7'];
    if (d7) {
      if (isAlt('mkt_7')) {
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(d7.x - 15, d7.y); ctx.lineTo(d7.x + 15, d7.y); ctx.stroke();
      } else {
        C.drawGlow(ctx, d7.x, d7.y, 35, 'rgba(243, 156, 18, 0.4)', 'rgba(0,0,0,0)');
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.arc(d7.x, d7.y, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // mkt_4 (88, 224): Hanging wooden calligraphy signboard
    const d4 = diffs['mkt_4'];
    if (d4) {
      const isAlt4 = isAlt('mkt_4');
      ctx.fillStyle = isAlt4 ? '#d35400' : '#4a1525';
      ctx.fillRect(d4.x - 22, d4.y - 14, 44, 28);
      ctx.strokeStyle = '#b7950b';
      ctx.strokeRect(d4.x - 22, d4.y - 14, 44, 28);
      ctx.fillStyle = isAlt4 ? '#fdfefe' : '#f4d03f';
      ctx.fillRect(d4.x - 12, d4.y - 6, 24, 4);
    }

    // mkt_6 (472, 168): Upstairs lattice window shutters
    const d6 = diffs['mkt_6'];
    if (d6) {
      const isAlt6 = isAlt('mkt_6');
      C.drawGlow(ctx, d6.x, d6.y, 30, isAlt6 ? 'rgba(0, 206, 201, 0.4)' : 'rgba(243, 156, 18, 0.4)', 'rgba(0,0,0,0)');
      ctx.fillStyle = isAlt6 ? '#00cec9' : '#f39c12';
      ctx.fillRect(d6.x - 16, d6.y - 20, 32, 40);
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.strokeRect(d6.x - 16, d6.y - 20, 32, 40);
      ctx.beginPath(); ctx.moveTo(d6.x, d6.y - 20); ctx.lineTo(d6.x, d6.y + 20); ctx.stroke();
    }

    // Detailed wooden ramen stall structure center
    ctx.fillStyle = '#4a2511';
    ctx.fillRect(200, 200, 160, 160);
    ctx.fillStyle = '#2c1207';
    ctx.fillRect(210, 260, 140, 100);

    // Ramen stall tiled overhang roof & wooden corner posts
    ctx.fillStyle = '#3a1b10';
    ctx.beginPath();
    ctx.moveTo(185, 200); ctx.lineTo(375, 200); ctx.lineTo(360, 185); ctx.lineTo(200, 185); ctx.fill();
    ctx.strokeStyle = '#5a3018';
    ctx.lineWidth = 2;
    ctx.strokeRect(200, 200, 8, 160);
    ctx.strokeRect(352, 200, 8, 160);
    ctx.fillStyle = '#6e381e';
    ctx.fillRect(195, 255, 170, 12);

    // 2 ceramic ramen bowls with chopsticks & rising steam wisps on counter
    ctx.fillStyle = '#fdfefe';
    ctx.beginPath(); ctx.arc(250, 250, 10, 0, Math.PI, true); ctx.fill();
    ctx.strokeStyle = '#d35400'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(246, 236); ctx.lineTo(256, 244); ctx.stroke();
    ctx.beginPath(); ctx.arc(310, 250, 10, 0, Math.PI, true); ctx.fill();
    ctx.beginPath(); ctx.moveTo(306, 236); ctx.lineTo(316, 244); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(250, 236); ctx.quadraticCurveTo(245, 220, 252, 205);
    ctx.moveTo(310, 236); ctx.quadraticCurveTo(315, 220, 308, 205);
    ctx.stroke();

    // mkt_2 (286, 232): Ramen stall noren curtains & steam
    const d2 = diffs['mkt_2'];
    if (d2) {
      const isAlt2 = isAlt('mkt_2');
      ctx.fillStyle = isAlt2 ? '#900c3f' : '#1b4f72';
      ctx.fillRect(d2.x - 30, d2.y - 20, 60, 45);
      ctx.fillStyle = isAlt2 ? '#fcf3cf' : '#f1c40f';
      ctx.beginPath();
      ctx.arc(d2.x, d2.y, 10, 0, Math.PI * 2);
      ctx.fill();
      if (!isAlt2) {
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(d2.x - 10, d2.y - 30); ctx.quadraticCurveTo(d2.x - 15, d2.y - 45, d2.x - 5, d2.y - 60);
        ctx.moveTo(d2.x + 10, d2.y - 30); ctx.quadraticCurveTo(d2.x + 15, d2.y - 45, d2.x + 5, d2.y - 60);
        ctx.stroke();
      }
    }

    // mkt_3 (355, 312): Maneki-neko lucky cat on counter
    const d3 = diffs['mkt_3'];
    if (d3) {
      ctx.fillStyle = '#f5f5f5';
      ctx.beginPath();
      ctx.arc(d3.x, d3.y, 12, 0, Math.PI * 2);
      ctx.fill();
      if (isAlt('mkt_3')) {
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(d3.x, d3.y + 4, 8, 0, Math.PI);
        ctx.fill();
      } else {
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.arc(d3.x + 8, d3.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // mkt_5 (458, 354): Courtyard planter with bamboo
    const d5 = diffs['mkt_5'];
    if (d5) {
      ctx.fillStyle = '#5d4037';
      ctx.fillRect(d5.x - 18, d5.y, 36, 30);
      ctx.fillStyle = '#27ae60';
      const stalks = isAlt('mkt_5') ? 2 : 4;
      for (let i = 0; i < stalks; i++) {
        const bx = d5.x - 10 + i * 8;
        ctx.fillRect(bx, d5.y - 35, 3, 35);
        ctx.beginPath();
        ctx.arc(bx + 1, d5.y - 35, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // mkt_8 (212, 434): Wooden street stool vs golden puddle reflection
    const d8 = diffs['mkt_8'];
    if (d8) {
      if (isAlt('mkt_8')) {
        C.drawGlow(ctx, d8.x, d8.y, 30, 'rgba(243, 156, 18, 0.4)', 'rgba(0,0,0,0)');
        ctx.fillStyle = 'rgba(243, 156, 18, 0.5)';
        ctx.beginPath();
        ctx.ellipse(d8.x, d8.y, 22, 12, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#5a3825';
        ctx.fillRect(d8.x - 10, d8.y - 18, 20, 24);
        ctx.fillStyle = '#331a0e';
        ctx.fillRect(d8.x - 14, d8.y - 22, 28, 6);
      }
    }
  }

  function drawClockmaker(ctx, w, h, isAlt, diffs, timeMs) {
    // 1. Mahogany & walnut workshop background (fixed shared base backdrop)
    ctx.fillStyle = '#1d1916';
    ctx.fillRect(0, 0, w, h);

    // Warm mahogany wall wainscoting & vertical wood panel grooves
    ctx.strokeStyle = '#2d241e';
    ctx.lineWidth = 3;
    for (let x = 0; x < w; x += 100) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }

    // Glowing brass wall sconces on the sides
    [80, 500].forEach(sx => {
      C.drawGlow(ctx, sx, 180, 40, 'rgba(243, 156, 18, 0.4)', 'rgba(0,0,0,0)');
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(sx - 4, 160, 8, 30);
      ctx.beginPath();
      ctx.arc(sx, 175, 8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Wood floor planks
    ctx.fillStyle = '#110e0b';
    ctx.fillRect(0, 390, w, h - 390);
    ctx.strokeStyle = '#251c15';
    ctx.lineWidth = 2;
    for (let y = 400; y < h; y += 22) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Stained-glass arched transom window top center
    ctx.fillStyle = '#3a2d24';
    ctx.beginPath();
    ctx.arc(290, 80, 55, Math.PI, 0, false);
    ctx.fill();

    // clk_1 (290, 84): Stained-glass center jewel
    const d1 = diffs['clk_1'];
    if (d1) {
      const isAlt1 = isAlt('clk_1');
      C.drawGlow(ctx, d1.x, d1.y, 35, isAlt1 ? 'rgba(52, 152, 219, 0.4)' : 'rgba(155, 89, 182, 0.4)', 'rgba(0,0,0,0)');
      ctx.fillStyle = isAlt1 ? '#3498db' : '#9b59b6';
      ctx.beginPath();
      ctx.arc(d1.x, d1.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // clk_7 (192, 158): Framed mechanical blueprint schematic
    const d7 = diffs['clk_7'];
    if (d7) {
      ctx.fillStyle = '#223843';
      ctx.fillRect(d7.x - 22, d7.y - 28, 44, 56);
      ctx.strokeStyle = '#d4af37';
      ctx.strokeRect(d7.x - 22, d7.y - 28, 44, 56);
      ctx.strokeStyle = '#a2d2ff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (isAlt('clk_7')) {
        ctx.arc(d7.x, d7.y, 14, 0, Math.PI * 2);
      } else {
        ctx.rect(d7.x - 12, d7.y - 16, 24, 32);
      }
      ctx.stroke();
    }

    // clk_2 (104, 212): Grandfather clock with ornate Roman dial & swinging pendulum
    const d2 = diffs['clk_2'];
    if (d2) {
      const isAlt2 = isAlt('clk_2');
      ctx.fillStyle = '#291b12';
      ctx.fillRect(d2.x - 25, d2.y - 90, 50, 180);
      ctx.strokeStyle = '#d4af37';
      ctx.strokeRect(d2.x - 25, d2.y - 90, 50, 180);
      ctx.fillStyle = isAlt2 ? '#fcf3cf' : '#f4d03f';
      ctx.beginPath();
      ctx.arc(d2.x, d2.y - 45, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#291b12';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(d2.x, d2.y - 45); ctx.lineTo(d2.x + 6, d2.y - 50);
      ctx.moveTo(d2.x, d2.y - 45); ctx.lineTo(d2.x - 8, d2.y - 40);
      ctx.stroke();

      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.beginPath();
      const pAngle = isAlt2 ? 0.35 : -0.35;
      const px = d2.x + Math.sin(pAngle) * 50;
      const py = d2.y + 20 + Math.cos(pAngle) * 20;
      ctx.moveTo(d2.x, d2.y - 20);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.fillStyle = '#d4af37';
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
    }

    // clk_3 (446, 142): Wall-mounted interlocking brass gears via C.gear(...)
    const d3 = diffs['clk_3'];
    if (d3) {
      const isAlt3 = isAlt('clk_3');
      const gearColor = isAlt3 ? '#bdc3c7' : '#d4af37';
      C.gear(ctx, d3.x, d3.y, isAlt3 ? 24 : 18, isAlt3 ? 12 : 8, gearColor);
      C.gear(ctx, d3.x + (isAlt3 ? 35 : 28), d3.y + 12, 12, 6, '#c0392b');
    }

    // Detailed oak workbench desk with brass calipers and pocket watches
    ctx.fillStyle = '#3e2723';
    ctx.fillRect(150, 340, 260, 60);
    ctx.fillStyle = '#2c1810';
    ctx.fillRect(160, 390, 240, 20);

    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(190, 350); ctx.lineTo(210, 350);
    ctx.moveTo(200, 350); ctx.lineTo(205, 365);
    ctx.stroke();
    ctx.fillStyle = '#d4af37';
    ctx.beginPath(); ctx.arc(280, 352, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d1916';
    ctx.beginPath(); ctx.arc(280, 352, 5, 0, Math.PI * 2); ctx.fill();

    // clk_4 (248, 308): Articulated magnifying desk lamp
    const d4 = diffs['clk_4'];
    if (d4) {
      const isAlt4 = isAlt('clk_4');
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(d4.x, d4.y + 35);
      ctx.lineTo(d4.x + (isAlt4 ? 20 : -20), d4.y);
      ctx.stroke();
      ctx.fillStyle = isAlt4 ? '#c0392b' : '#27ae60';
      ctx.beginPath();
      ctx.arc(d4.x + (isAlt4 ? 20 : -20), d4.y, 16, Math.PI, 0);
      ctx.fill();
    }

    // clk_5 (368, 336): Brass terrestrial globe
    const d5 = diffs['clk_5'];
    if (d5) {
      const isAlt5 = isAlt('clk_5');
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(d5.x, d5.y, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = isAlt5 ? '#e59866' : '#2980b9';
      ctx.beginPath(); ctx.arc(d5.x, d5.y, 14, 0, Math.PI * 2); ctx.fill();
    }

    // clk_9 (312, 424): Brass workbench candlestick & flame
    const d9 = diffs['clk_9'];
    if (d9) {
      if (isAlt('clk_9')) {
        C.drawGlow(ctx, d9.x, d9.y - 25, 30, 'rgba(241, 196, 15, 0.4)', 'rgba(0,0,0,0)');
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.ellipse(d9.x, d9.y - 25, 5, 12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(d9.x - 4, d9.y - 15, 8, 25);
      ctx.fillRect(d9.x - 10, d9.y + 10, 20, 6);
    }

    // clk_8 (182, 432): Stacked gilt leather ledgers
    const d8 = diffs['clk_8'];
    if (d8) {
      ctx.fillStyle = '#78281f';
      ctx.fillRect(d8.x - 22, d8.y - 10, 36, 12);
      ctx.fillStyle = '#b7950b';
      ctx.fillRect(d8.x - 20, d8.y - 15, 32, 7);
      if (isAlt('clk_8')) {
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(d8.x - 10, d8.y - 16, 4, 15);
      } else {
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(d8.x - 10, d8.y - 11, 4, 15);
      }
    }

    // clk_6 (486, 368): Velvet reading armchair
    const d6 = diffs['clk_6'];
    if (d6) {
      ctx.fillStyle = '#4a1525';
      ctx.fillRect(d6.x - 22, d6.y - 25, 44, 50);
      ctx.fillStyle = '#641e16';
      ctx.fillRect(d6.x - 26, d6.y - 10, 52, 35);
      if (isAlt('clk_6')) {
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(d6.x - 14, d6.y - 2, 28, 12);
      }
    }
  }

  window.SpotArtNight = {
    drawMarket,
    drawClockmaker
  };
})();
