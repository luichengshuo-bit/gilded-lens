/**
 * art-day.js - Complete day-time art scene renderers for Spot Art Game
 * Classic IIFE assigning window.SpotArtDay = { drawAttic, drawGlasshouse, drawHarbor }
 */
(function() {
  const C = window.SpotArtCommon;

  function drawAttic(ctx, w, h, isAlt, diffs, timeMs) {
    // 1. Room Background & Walls
    C.gradRect(ctx, 0, 0, w, h, '#2b2118', '#3d2e22', true);
    
    // Wainscoted wall paneling & baseboard molding
    ctx.fillStyle = '#241a13';
    ctx.fillRect(0, 305, w, 55);
    ctx.strokeStyle = '#18110b'; ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 116) {
      ctx.strokeRect(x + 10, 315, 96, 40);
    }
    ctx.fillStyle = '#17100b';
    ctx.fillRect(0, 355, w, 8);

    // Timber rafters & structural beams
    ctx.fillStyle = '#1c1510';
    ctx.fillRect(0, 0, w, 35);
    for (let x = 60; x < w; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x - 20, 180); ctx.lineTo(x + 10, 180); ctx.lineTo(x + 30, 0);
      ctx.fillStyle = '#221912'; ctx.fill();
    }

    // Hanging terracotta potted ivy vines dangling from ceiling rafters (2 vines)
    [90, 420].forEach(vx => {
      ctx.fillStyle = '#b55239'; // terracotta pot
      ctx.beginPath(); ctx.moveTo(vx - 8, 35); ctx.lineTo(vx + 8, 35); ctx.lineTo(vx + 6, 50); ctx.lineTo(vx - 6, 50); ctx.fill();
      ctx.strokeStyle = '#272018'; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = '#27ae60'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vx, 50); ctx.quadraticCurveTo(vx + 12, 75, vx - 4, 100); ctx.quadraticCurveTo(vx - 15, 125, vx + 5, 145);
      ctx.stroke();
      // tiny leaves
      ctx.fillStyle = '#2ecc71';
      [[vx + 4, 65], [vx - 8, 85], [vx - 10, 115], [vx + 3, 135]].forEach(([lx, ly]) => {
        ctx.beginPath(); ctx.arc(lx, ly, 3.5, 0, Math.PI * 2); ctx.fill();
      });
    });

    // 2 framed landscape sketches on the wall
    [[180, 85], [400, 95]].forEach(([fx, fy], idx) => {
      ctx.fillStyle = '#211812'; ctx.fillRect(fx - 24, fy - 18, 48, 36);
      ctx.fillStyle = '#fdfbf7'; ctx.fillRect(fx - 21, fy - 15, 42, 30);
      ctx.strokeStyle = '#5a738e'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (idx === 0) {
        ctx.moveTo(fx - 18, fy + 10); ctx.lineTo(fx - 5, fy - 5); ctx.lineTo(fx + 8, fy + 8); ctx.lineTo(fx + 18, fy + 10);
      } else {
        ctx.moveTo(fx - 18, fy + 8); ctx.lineTo(fx, fy - 8); ctx.lineTo(fx + 18, fy + 8);
      }
      ctx.stroke();
    });

    // Wooden Floorboards
    C.gradRect(ctx, 0, 360, w, h - 360, '#4a3828', '#36281c', false);
    ctx.strokeStyle = '#271d14'; ctx.lineWidth = 1;
    for (let y = 390; y < h; y += 30) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    for (let x = 120; x < w; x += 150) {
      ctx.beginPath(); ctx.moveTo(x, 360); ctx.lineTo(x - 40, h); ctx.stroke();
    }

    // Warm diagonal sunbeam from skylight + soft floating golden dust motes
    const sunGrad = ctx.createLinearGradient(115, 108, 250, 400);
    sunGrad.addColorStop(0, 'rgba(255, 230, 150, 0.28)');
    sunGrad.addColorStop(1, 'rgba(255, 230, 150, 0.0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.moveTo(70, 70); ctx.lineTo(160, 70); ctx.lineTo(340, h); ctx.lineTo(120, h); ctx.fill();

    ctx.fillStyle = 'rgba(255, 245, 180, 0.65)';
    [[145, 150], [175, 210], [210, 260], [255, 310], [190, 340], [280, 380]].forEach(([mx, my]) => {
      ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, Math.PI * 2); ctx.fill();
    });

    // Arched Window (att_1) with wooden mullion cross-bars
    ctx.fillStyle = '#1a1410';
    ctx.beginPath(); ctx.arc(115, 108, 42, Math.PI, 0, false); ctx.fill();
    ctx.fillRect(73, 108, 84, 50);
    // Sky inside window
    const skyGrad = ctx.createLinearGradient(73, 66, 157, 158);
    if (!isAlt('att_1')) {
      skyGrad.addColorStop(0, '#4aa3df'); skyGrad.addColorStop(1, '#aed6f1');
    } else {
      skyGrad.addColorStop(0, '#e67e22'); skyGrad.addColorStop(1, '#f1c40f');
    }
    ctx.fillStyle = skyGrad;
    ctx.beginPath(); ctx.arc(115, 108, 38, Math.PI, 0, false); ctx.fillRect(77, 108, 76, 46); ctx.fill();
    
    // att_1 diff: clouds / sun
    if (!isAlt('att_1')) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(100, 95, 12, 0, Math.PI * 2); ctx.arc(122, 92, 15, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#f39c12';
      ctx.beginPath(); ctx.arc(125, 95, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(95, 102, 8, 0, Math.PI * 2); ctx.fill();
    }

    // Wooden mullion cross-bars inside arched window
    ctx.strokeStyle = '#2b1f16'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(115, 70); ctx.lineTo(115, 158);
    ctx.moveTo(76, 120); ctx.lineTo(154, 120);
    ctx.stroke();

    // Bookshelf & Owl (att_2)
    ctx.fillStyle = '#3a281c';
    ctx.fillRect(230, 130, 90, 120);
    ctx.fillStyle = '#2b1e14';
    ctx.fillRect(225, 175, 100, 12);
    ctx.fillRect(225, 230, 100, 12);
    // Books
    ['#8b0000', '#2e8b57', '#d2b48c', '#4682b4', '#daa520'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(240 + i * 15, 145, 12, 30);
    });
    // att_2 owl
    const d2 = C.getDiff(diffs, 'att_2');
    if (d2) {
      ctx.fillStyle = !isAlt('att_2') ? '#d4ac0d' : '#16a085';
      ctx.beginPath(); ctx.arc(d2.x, d2.y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = !isAlt('att_2') ? '#b7950b' : '#117a65';
      ctx.fillRect(d2.x - 6, d2.y + 2, 12, 10);
      if (isAlt('att_2')) {
        ctx.fillStyle = '#e74c3c'; // bow tie
        ctx.fillRect(d2.x - 4, d2.y + 4, 8, 4);
      }
    }

    // Analog Wall Clock (att_3)
    const d3 = C.getDiff(diffs, 'att_3');
    if (d3) {
      ctx.fillStyle = '#1e1610';
      ctx.beginPath(); ctx.arc(d3.x, d3.y, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#fffdfa';
      ctx.beginPath(); ctx.arc(d3.x, d3.y, 18, 0, Math.PI * 2); ctx.fill();
      // hands
      ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(d3.x, d3.y);
      if (!isAlt('att_3')) {
        ctx.lineTo(d3.x - 8, d3.y - 8); // 10:10
        ctx.moveTo(d3.x, d3.y); ctx.lineTo(d3.x + 8, d3.y - 6);
      } else {
        ctx.lineTo(d3.x + 6, d3.y + 10); // 4:35
        ctx.moveTo(d3.x, d3.y); ctx.lineTo(d3.x - 10, d3.y + 4);
        ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1; // red second hand
        ctx.moveTo(d3.x, d3.y); ctx.lineTo(d3.x + 12, d3.y - 8);
      }
      ctx.stroke();
    }

    // Proper 3-legged wooden A-frame easel with shelf & paint palette (canvas centered at att_4)
    const d4 = C.getDiff(diffs, 'att_4');
    if (d4) {
      // 3 easel legs
      ctx.strokeStyle = '#4a3222'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(d4.x, d4.y - 55); ctx.lineTo(d4.x - 28, d4.y + 75); // left leg
      ctx.moveTo(d4.x, d4.y - 55); ctx.lineTo(d4.x + 28, d4.y + 75); // right leg
      ctx.moveTo(d4.x, d4.y - 55); ctx.lineTo(d4.x + 12, d4.y + 75); // back support leg
      ctx.stroke();

      // easel shelf / crossbar
      ctx.fillStyle = '#5c4033';
      ctx.fillRect(d4.x - 26, d4.y + 22, 52, 6);

      // canvas frame centered at att_4
      ctx.fillStyle = '#3a271c';
      ctx.fillRect(d4.x - 24, d4.y - 32, 48, 58);
      ctx.fillStyle = !isAlt('att_4') ? '#f39c12' : '#2c3e50';
      ctx.fillRect(d4.x - 21, d4.y - 29, 42, 52);

      if (!isAlt('att_4')) {
        ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(d4.x, d4.y, 12, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#3498db'; ctx.beginPath(); ctx.arc(d4.x - 8, d4.y + 10, 8, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#f1c40f'; ctx.fillRect(d4.x - 6, d4.y - 15, 8, 8); // moon & stars
        ctx.fillStyle = '#ffffff'; ctx.fillRect(d4.x + 8, d4.y - 5, 3, 3);
        ctx.fillStyle = '#9b59b6'; ctx.beginPath(); ctx.arc(d4.x + 10, d4.y + 8, 7, 0, Math.PI * 2); ctx.fill();
      }

      // paint palette resting on easel shelf
      ctx.fillStyle = '#d2b48c';
      ctx.beginPath(); ctx.ellipse(d4.x - 12, d4.y + 36, 12, 8, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8b6914'; ctx.lineWidth = 1; ctx.stroke();
      // paint blobs on palette
      ['#e74c3c', '#f1c40f', '#3498db', '#2ecc71'].forEach((col, pi) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(d4.x - 16 + pi * 4.5, d4.y + 35 + (pi % 2) * 2, 2.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Oval Rug with concentric geometric rings & tassels
    ctx.fillStyle = '#7a3b1a';
    ctx.beginPath(); ctx.ellipse(335, 410, 85, 45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.stroke();
    // Concentric inner ring
    ctx.beginPath(); ctx.ellipse(335, 410, 65, 33, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2; ctx.stroke();
    // Rug tassels around perimeter
    ctx.fillStyle = '#d4af37';
    for (let ang = 0; ang < Math.PI * 2; ang += 0.4) {
      const tx = 335 + Math.cos(ang) * 88;
      const ty = 410 + Math.sin(ang) * 48;
      ctx.fillRect(tx - 2, ty - 2, 4, 4);
    }

    // Detailed sleeping calico cat with pointed ears, stripes & whiskers at att_5
    const d5 = C.getDiff(diffs, 'att_5');
    if (d5) {
      ctx.fillStyle = '#e67e22'; // cat body
      ctx.beginPath(); ctx.ellipse(d5.x, d5.y, 22, 14, 0.2, 0, Math.PI * 2); ctx.fill();
      // white patch & dark stripes on body
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(d5.x - 4, d5.y + 4, 10, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2c1d0c';
      ctx.fillRect(d5.x - 2, d5.y - 8, 4, 10);
      ctx.fillRect(d5.x + 8, d5.y - 6, 3, 12);

      // head & pointed ears
      ctx.fillStyle = '#e67e22';
      ctx.beginPath(); ctx.arc(d5.x - 12, d5.y - 6, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(d5.x - 18, d5.y - 12); ctx.lineTo(d5.x - 22, d5.y - 20); ctx.lineTo(d5.x - 12, d5.y - 14); ctx.fill(); // left ear
      ctx.beginPath(); ctx.moveTo(d5.x - 8, d5.y - 13); ctx.lineTo(d5.x - 4, d5.y - 21); ctx.lineTo(d5.x - 2, d5.y - 14); ctx.fill(); // right ear
      
      // whiskers
      ctx.strokeStyle = '#2c1d0c'; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(d5.x - 16, d5.y - 4); ctx.lineTo(d5.x - 25, d5.y - 6);
      ctx.moveTo(d5.x - 16, d5.y - 2); ctx.lineTo(d5.x - 24, d5.y + 1);
      ctx.stroke();

      if (!isAlt('att_5')) {
        ctx.strokeStyle = '#e67e22'; ctx.lineWidth = 4; // tail down
        ctx.beginPath(); ctx.moveTo(d5.x + 18, d5.y + 6); ctx.quadraticCurveTo(d5.x + 24, d5.y + 18, d5.x + 15, d5.y + 22); ctx.stroke();
      } else {
        ctx.strokeStyle = '#d35400'; ctx.lineWidth = 4; // tail up
        ctx.beginPath(); ctx.moveTo(d5.x + 18, d5.y + 6); ctx.quadraticCurveTo(d5.x + 28, d5.y - 12, d5.x + 20, d5.y - 18); ctx.stroke();
        ctx.fillStyle = '#2ecc71'; ctx.beginPath(); ctx.arc(d5.x - 14, d5.y, 3, 0, Math.PI * 2); ctx.fill(); // collar bell
      }
    }

    // Wooden side table with cloth runner + spouted brass teapot & teacup at att_6
    ctx.fillStyle = '#4a3525';
    ctx.fillRect(445, 350, 70, 8);
    ctx.fillRect(470, 358, 8, 45);
    // Cloth runner draped over table
    ctx.fillStyle = '#ecf0f1';
    ctx.fillRect(460, 350, 30, 52);
    ctx.fillStyle = '#bdc3c7';
    ctx.fillRect(460, 398, 30, 6);

    // Spouted brass teapot on table
    ctx.fillStyle = '#b8860b';
    ctx.beginPath(); ctx.arc(458, 332, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(452, 322, 12, 4); // lid
    // Spout & handle
    ctx.beginPath(); ctx.moveTo(446, 332); ctx.lineTo(438, 326); ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(470, 334, 6, Math.PI * 0.5, Math.PI * 1.5, true); ctx.stroke();

    // att_6 cup
    const d6 = C.getDiff(diffs, 'att_6');
    if (d6) {
      ctx.fillStyle = !isAlt('att_6') ? '#ecf0f1' : '#2980b9';
      const cx = !isAlt('att_6') ? 485 : 495;
      ctx.fillRect(cx, d6.y, 10, 12);
      if (isAlt('att_6')) {
        ctx.strokeStyle = '#bdc3c7'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx + 5, d6.y); ctx.quadraticCurveTo(cx + 10, d6.y - 8, cx + 5, d6.y - 14); ctx.stroke();
      }
    }
  }

  function drawGlasshouse(ctx, w, h, isAlt, diffs, timeMs) {
    // Conservatory structural arch bg & glass roof ribs / transom panes
    C.gradRect(ctx, 0, 0, w, h, '#1c2822', '#273731', true);
    
    // Arched Victorian glass roof ribs & transom panes
    ctx.strokeStyle = '#1e2b25'; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w / 2, 10); ctx.lineTo(w / 2, h);
    ctx.stroke();

    ctx.strokeStyle = '#2c3e50'; ctx.lineWidth = 3;
    ctx.strokeRect(40, 30, w - 80, h - 60);
    for (let x = 120; x < w - 40; x += 100) {
      ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, h - 30); ctx.stroke();
    }
    for (let y = 130; y < h - 30; y += 100) {
      ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(w - 40, y); ctx.stroke();
    }

    // Layered misty hills outside glass
    const hillGrad = ctx.createLinearGradient(0, 80, 0, 180);
    hillGrad.addColorStop(0, 'rgba(100, 140, 120, 0.4)');
    hillGrad.addColorStop(1, 'rgba(40, 80, 60, 0.2)');
    ctx.fillStyle = hillGrad;
    ctx.beginPath();
    ctx.moveTo(40, 170);
    ctx.quadraticCurveTo(160, 110, 280, 150);
    ctx.quadraticCurveTo(400, 100, 540, 160);
    ctx.lineTo(540, 180); ctx.lineTo(40, 180);
    ctx.fill();

    // Hanging ferns & extra potted flora along conservatory walls
    [70, 510].forEach(fx => {
      ctx.fillStyle = '#5d4037';
      ctx.fillRect(fx - 12, 30, 24, 18);
      ctx.fillStyle = '#27ae60';
      ctx.beginPath(); ctx.arc(fx, 50, 18, 0, Math.PI * 2); ctx.fill();
    });

    // Stone Mosaic Floor tiles
    C.gradRect(ctx, 0, 350, w, h - 350, '#2d3732', '#1a2420', false);
    ctx.strokeStyle = '#1f2b25'; ctx.lineWidth = 1.5;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 350); ctx.lineTo(x - 20, h); ctx.stroke();
    }

    // Hanging Brass Lantern (gls_1)
    const d1 = C.getDiff(diffs, 'gls_1');
    if (d1) {
      ctx.strokeStyle = '#34495e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(d1.x, 30); ctx.lineTo(d1.x, d1.y - 12); ctx.stroke();
      if (!isAlt('gls_1')) {
        ctx.fillStyle = '#d4af37';
        ctx.beginPath(); ctx.moveTo(d1.x - 10, d1.y - 12); ctx.lineTo(d1.x + 10, d1.y - 12); ctx.lineTo(d1.x + 14, d1.y + 12); ctx.lineTo(d1.x - 14, d1.y + 12); ctx.fill();
        ctx.fillStyle = '#f1c40f'; ctx.beginPath(); ctx.arc(d1.x, d1.y + 2, 6, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Upper Plant Shelf & Cactus (gls_2)
    ctx.fillStyle = '#3e2723';
    ctx.fillRect(200, 170, 100, 10);
    const d2 = C.getDiff(diffs, 'gls_2');
    if (d2 && !isAlt('gls_2')) {
      ctx.fillStyle = '#a0522d'; ctx.fillRect(d2.x - 10, d2.y, 20, 18);
      ctx.fillStyle = '#27ae60'; ctx.beginPath(); ctx.arc(d2.x, d2.y - 10, 12, 0, Math.PI * 2); ctx.fill();
    }

    // Misty Hillside thru glass (gls_3)
    const d3 = C.getDiff(diffs, 'gls_3');
    if (d3) {
      ctx.fillStyle = '#27ae60';
      ctx.beginPath(); ctx.moveTo(d3.x - 30, 150); ctx.lineTo(d3.x, 80); ctx.lineTo(d3.x + 30, 150); ctx.fill();
      if (isAlt('gls_3')) {
        ctx.beginPath(); ctx.moveTo(d3.x + 20, 150); ctx.lineTo(d3.x + 45, 95); ctx.lineTo(d3.x + 70, 150); ctx.fill();
      }
    }

    // Ornate carved stone fountain rim with water ripples & Koi (gls_4)
    ctx.fillStyle = '#7f8c8d';
    ctx.beginPath(); ctx.ellipse(308, 300, 95, 48, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#566573';
    ctx.beginPath(); ctx.ellipse(308, 300, 90, 44, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3498db';
    ctx.beginPath(); ctx.ellipse(308, 300, 80, 36, 0, 0, Math.PI * 2); ctx.fill();
    // Water ripples
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(308, 300, 55, 24, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(308, 300, 30, 13, 0, 0, Math.PI * 2); ctx.stroke();
    
    const d4 = C.getDiff(diffs, 'gls_4');
    if (d4) {
      ctx.fillStyle = !isAlt('gls_4') ? '#e67e22' : '#c0392b';
      ctx.beginPath(); ctx.ellipse(d4.x, d4.y, 12, 6, !isAlt('gls_4') ? -0.2 : 0.2, 0, Math.PI * 2); ctx.fill();
    }

    // Cedar Bench & Watering Can (gls_5)
    ctx.fillStyle = '#5c4033';
    ctx.fillRect(90, 370, 80, 8);
    ctx.fillRect(100, 378, 8, 25); ctx.fillRect(150, 378, 8, 25);
    const d5 = C.getDiff(diffs, 'gls_5');
    if (d5) {
      ctx.fillStyle = !isAlt('gls_5') ? '#d35400' : '#2980b9';
      const cx = !isAlt('gls_5') ? d5.x : d5.x + 25;
      ctx.fillRect(cx, d5.y, 18, 14);
      ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx + 18, d5.y + 4); ctx.lineTo(cx + 26, d5.y - 4); ctx.stroke();
    }

    // Large Hibiscus Planter (gls_6)
    ctx.fillStyle = '#8d6e63';
    ctx.fillRect(435, 330, 65, 55);
    const d6 = C.getDiff(diffs, 'gls_6');
    if (d6) {
      ctx.fillStyle = !isAlt('gls_6') ? '#e84393' : '#f39c12';
      ctx.beginPath(); ctx.arc(d6.x, d6.y, 14, 0, Math.PI * 2); ctx.fill();
      if (isAlt('gls_6')) {
        ctx.beginPath(); ctx.arc(d6.x - 18, d6.y + 10, 12, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Lily pad & lotus (gls_7)
    const d7 = C.getDiff(diffs, 'gls_7');
    if (d7) {
      ctx.fillStyle = '#27ae60';
      ctx.beginPath(); ctx.arc(d7.x, d7.y, 14, 0.5, Math.PI * 1.8); ctx.fill();
      if (isAlt('gls_7')) {
        ctx.fillStyle = '#ff6b81';
        ctx.beginPath(); ctx.arc(d7.x, d7.y - 4, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f1c40f'; // butterfly
        ctx.fillRect(d7.x - 12, d7.y - 18, 6, 4);
      }
    }
  }

  function drawHarbor(ctx, w, h, isAlt, diffs, timeMs) {
    // Soft layered golden-peach sunset sky
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
    sky.addColorStop(0, '#e67e22'); sky.addColorStop(0.4, '#f39c12'); sky.addColorStop(0.8, '#f1c40f'); sky.addColorStop(1, '#fad7a0');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    // Soft layered golden-peach clouds across sunset sky
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    [[110, 65, 35, 12], [260, 45, 50, 15], [470, 80, 40, 10], [180, 110, 45, 12]].forEach(([cx, cy, cw, ch]) => {
      ctx.beginPath(); ctx.ellipse(cx, cy, cw, ch, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Glowing Sun
    ctx.fillStyle = 'rgba(255, 255, 200, 0.7)';
    ctx.beginPath(); ctx.arc(420, 120, 45, 0, Math.PI * 2); ctx.fill();

    // Dark rocky coastal headland cliff beneath lighthouse
    ctx.fillStyle = '#2c221e';
    ctx.beginPath();
    ctx.moveTo(370, 270);
    ctx.lineTo(390, 210);
    ctx.lineTo(440, 190);
    ctx.lineTo(510, 270);
    ctx.fill();
    ctx.strokeStyle = '#1a1411'; ctx.lineWidth = 2; ctx.stroke();

    // Shimmering Ocean with glinting golden sun reflections
    C.gradRect(ctx, 0, 270, w, h - 270, '#1b4f72', '#2980b9', false);
    ctx.strokeStyle = 'rgba(255, 240, 150, 0.55)'; ctx.lineWidth = 2;
    for (let y = 295; y < h; y += 22) {
      ctx.beginPath(); ctx.moveTo(60 + (y % 40), y); ctx.lineTo(240 + (y % 40), y); ctx.stroke();
    }
    // Glinting golden sun reflections on water path
    ctx.fillStyle = 'rgba(255, 255, 180, 0.75)';
    for (let ry = 280; ry < h; ry += 18) {
      const rxw = 20 + ((ry * 7) % 45);
      ctx.fillRect(380 + ((ry * 13) % 60) - rxw/2, ry, rxw, 3);
    }

    // Full timber seaside cafe shack wall + glowing warm window + wooden support posts beneath striped awning (hrb_5)
    const d5 = C.getDiff(diffs, 'hrb_5');
    if (d5) {
      // Cafe shack timber wall backing
      ctx.fillStyle = '#4a3222';
      ctx.fillRect(d5.x - 70, d5.y - 15, 120, 60);
      // Glowing warm window
      ctx.fillStyle = '#f39c12';
      ctx.fillRect(d5.x - 55, d5.y, 30, 35);
      ctx.strokeStyle = '#2b1c12'; ctx.lineWidth = 2;
      ctx.strokeRect(d5.x - 55, d5.y, 30, 35);
      ctx.beginPath(); ctx.moveTo(d5.x - 40, d5.y); ctx.lineTo(d5.x - 40, d5.y + 35); ctx.stroke();

      // Wooden support posts beneath striped awning
      ctx.strokeStyle = '#2b1c12'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(d5.x - 28, d5.y + 20); ctx.lineTo(d5.x - 28, 340);
      ctx.moveTo(d5.x + 22, d5.y + 20); ctx.lineTo(d5.x + 22, 340);
      ctx.stroke();

      // Striped awning
      ctx.fillStyle = !isAlt('hrb_5') ? '#2980b9' : '#c0392b';
      ctx.fillRect(d5.x - 35, d5.y, 70, 20);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(d5.x - 20, d5.y, 12, 20); ctx.fillRect(d5.x + 8, d5.y, 12, 20);
    }

    // Boardwalk Pier & railing posts/rail along y=335
    C.gradRect(ctx, 0, 340, w, h - 340, '#5d4037', '#3e2723', false);
    ctx.strokeStyle = '#2b1d17'; ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 50) {
      ctx.beginPath(); ctx.moveTo(x, 340); ctx.lineTo(x, h); ctx.stroke();
    }
    // Wooden railing along y=335
    ctx.strokeStyle = '#4a3222'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 335); ctx.lineTo(w, 335); ctx.stroke();
    for (let rx = 20; rx < w; rx += 70) {
      ctx.beginPath(); ctx.moveTo(rx, 335); ctx.lineTo(rx, 360); ctx.stroke();
    }

    // Life preserver (hrb_6) mounted on railing at exact d6
    const d6 = C.getDiff(diffs, 'hrb_6');
    if (d6) {
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath(); ctx.arc(d6.x, d6.y, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5d4037';
      ctx.beginPath(); ctx.arc(d6.x, d6.y, 6, 0, Math.PI * 2); ctx.fill();
    }

    // Lighthouse (hrb_1) + glass lantern dome & gallery railing on top
    const d1 = C.getDiff(diffs, 'hrb_1');
    if (d1) {
      ctx.fillStyle = '#7f8c8d';
      ctx.beginPath(); ctx.moveTo(d1.x - 18, 270); ctx.lineTo(d1.x - 10, 100); ctx.lineTo(d1.x + 10, 100); ctx.lineTo(d1.x + 18, 270); ctx.fill();
      ctx.fillStyle = !isAlt('hrb_1') ? '#c0392b' : '#2980b9';
      ctx.fillRect(d1.x - 13, 130, 26, 25);
      ctx.fillRect(d1.x - 11, 180, 22, 25);

      // Glass lantern dome & gallery railing on top of lighthouse tower
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(d1.x - 14, 95, 28, 8); // gallery platform
      ctx.fillStyle = '#f1c40f'; // glass light room
      ctx.fillRect(d1.x - 10, 75, 20, 20);
      ctx.fillStyle = '#2c3e50'; // dome roof
      ctx.beginPath(); ctx.arc(d1.x, 75, 10, Math.PI, 0, false); ctx.fill();

      // Beacon beam
      ctx.fillStyle = !isAlt('hrb_1') ? 'rgba(241, 196, 15, 0.3)' : 'rgba(26, 188, 156, 0.3)';
      ctx.beginPath(); ctx.moveTo(d1.x, 85); ctx.lineTo(d1.x - 120, 200); ctx.lineTo(d1.x + 20, 200); ctx.fill();
    }

    // Sky Gulls (hrb_2)
    const d2 = C.getDiff(diffs, 'hrb_2');
    if (d2) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      [[d2.x, d2.y], [d2.x + 35, d2.y - 15]].forEach(([gx, gy]) => {
        ctx.beginPath(); ctx.moveTo(gx - 8, gy + 5); ctx.quadraticCurveTo(gx, gy - 5, gx + 8, gy + 5); ctx.stroke();
      });
      if (isAlt('hrb_2')) {
        [[d2.x - 50, d2.y + 10], [d2.x + 60, d2.y + 20]].forEach(([gx, gy]) => {
          ctx.beginPath(); ctx.moveTo(gx - 8, gy + 5); ctx.quadraticCurveTo(gx, gy - 5, gx + 8, gy + 5); ctx.stroke();
        });
      }
    }

    // Sailboat (hrb_3) centered directly at (d3.x, d3.y)
    const d3 = C.getDiff(diffs, 'hrb_3');
    if (d3) {
      ctx.fillStyle = '#ffffff';
      // Hull centered at d3
      ctx.beginPath(); ctx.moveTo(d3.x - 16, d3.y + 10); ctx.lineTo(d3.x + 18, d3.y + 10); ctx.lineTo(d3.x + 10, d3.y + 22); ctx.lineTo(d3.x - 10, d3.y + 22); ctx.fill();
      // Mast & sails
      ctx.strokeStyle = '#3e2723'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(d3.x, d3.y + 10); ctx.lineTo(d3.x, d3.y - 18); ctx.stroke();
      ctx.fillStyle = !isAlt('hrb_3') ? '#ecf0f1' : '#e74c3c';
      ctx.beginPath(); ctx.moveTo(d3.x, d3.y - 16); ctx.lineTo(d3.x - 14, d3.y + 8); ctx.lineTo(d3.x, d3.y + 8); ctx.fill();
    }

    // Pier Bollard / Lantern (hrb_4)
    const d4 = C.getDiff(diffs, 'hrb_4');
    if (d4) {
      if (!isAlt('hrb_4')) {
        ctx.fillStyle = '#2c3e50'; ctx.fillRect(d4.x - 6, d4.y - 15, 12, 30);
        ctx.strokeStyle = '#bdc3c7'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(d4.x, d4.y, 8, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath(); ctx.arc(d4.x, d4.y - 10, 12, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Dock Crates (hrb_7)
    const d7 = C.getDiff(diffs, 'hrb_7');
    if (d7) {
      ctx.fillStyle = '#8b5a2b';
      ctx.fillRect(d7.x - 18, d7.y, 35, 30);
      ctx.strokeStyle = '#4a2f13'; ctx.lineWidth = 2; ctx.strokeRect(d7.x - 18, d7.y, 35, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(!isAlt('hrb_7') ? '⚓' : '★', d7.x - 6, d7.y + 20);
      if (isAlt('hrb_7')) {
        ctx.fillStyle = '#a0522d'; ctx.fillRect(d7.x + 5, d7.y - 15, 20, 18);
      }
    }
  }

  window.SpotArtDay = { drawAttic, drawGlasshouse, drawHarbor };
})();
