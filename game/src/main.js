// game/src/main.js
(function () {
  'use strict';

  const { SCENES } = window.SpotScenes;
  const Engine = window.SpotEngine;
  const Artwork = window.SpotArtwork;
  const AudioMgr = window.SpotAudio;

  let state = null;
  let campaign = null;
  let remixMode = false;
  let animTime = 0;
  let lastFrameTime = performance.now();
  let animationFrameId = null;

  const cursor = {
    x: 290,
    y: 254,
    active: false,
    side: 'left'
  };

  const visuals = {
    ripples: [],
    sparkles: [],
    missMarks: [],
    floaters: [],
    activeHint: null
  };

  const keysPressed = {};
  let shotMode = null;
  let shotSeed = 12345;

  function init() {
    setupQueryHooks();
    initEventListeners();
    buildSceneTabs();

    if (shotMode) {
      applyScreenshotHook(shotMode, shotSeed);
    } else {
      loadScene(0);
      state.status = 'playing';
    }

    lastFrameTime = performance.now();
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function setupQueryHooks() {
    const params = new URLSearchParams(window.location.search);
    shotMode = params.get('shot');
    const seedParam = params.get('seed');
    if (seedParam) {
      const parsed = parseInt(seedParam, 10);
      if (!isNaN(parsed)) shotSeed = parsed;
    }
  }

  function loadScene(index, customSeed) {
    const seedToUse = customSeed !== undefined ? customSeed : shotSeed;
    if (!campaign || customSeed !== undefined) {
      campaign = Engine.createCampaign(seedToUse, remixMode);
    }
    state = Engine.startScene(campaign, index);
    resetVisuals();
    updateUI();
  }

  function resetVisuals() {
    visuals.ripples = [];
    visuals.sparkles = [];
    visuals.missMarks = [];
    visuals.floaters = [];
    visuals.activeHint = null;
    cursor.active = false;
  }

  function addFloater(text, x, y, isGood = true) {
    visuals.floaters.push({
      text,
      x,
      y,
      life: 1.0,
      isGood
    });
  }

  function addRipple(x, y, color = '#10b981') {
    visuals.ripples.push({ x, y, r: 5, maxR: 45, alpha: 1, color });
  }

  function addSparkles(x, y, color = '#10b981', count = 10) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 20 + Math.random() * 80;
      visuals.sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        color,
        size: 2 + Math.random() * 3
      });
    }
  }

  function addMissMark(x, y) {
    visuals.missMarks.push({ x, y, life: 1.0 });
  }

  function inspectLogical(x, y, side) {
    if (!state || state.status !== 'playing') return;

    cursor.x = x;
    cursor.y = y;
    cursor.side = side;
    cursor.active = true;

    const result = Engine.inspectPoint(state, x, y, side, performance.now());
    if (!result) return;

    if (result.kind === 'found') {
      AudioMgr.playFind();
      addRipple(x, y, '#10b981');
      addSparkles(x, y, '#10b981', 14);
      const text = result.diff && result.diff.label ? result.diff.label : 'Difference found!';
      const scoreInc = 100 + state.streak * 40;
      addFloater(`+${scoreInc} STREAK x${state.streak}!`, x, y - 20, true);
      setStatus(`Found: ${text} (${Engine.remainingCount(state)} left)`);
      if (state.status === 'cleared') {
        AudioMgr.playClear();
        showClearedModal();
      }
    } else if (result.kind === 'miss') {
      AudioMgr.playMiss();
      addMissMark(x, y);
      addRipple(x, y, '#ef4444');
      addFloater('-5s MISS', x, y - 16, false);
      const wrapId = side === 'left' ? '#wrap-left' : '#wrap-right';
      const wrapEl = document.querySelector(wrapId);
      if (wrapEl) {
        wrapEl.classList.add('shake');
        setTimeout(() => wrapEl.classList.remove('shake'), 300);
      }
      setStatus(`Miss! -5s penalty (${state.mistakes}/5 mistakes). ${Engine.remainingCount(state)} left.`);
      if (state.status === 'gameover') {
        AudioMgr.playTimeout();
        showGameOverModal();
      }
    } else if (result.kind === 'already') {
      addFloater('Already found!', x, y - 16, true);
    }
    updateUI();
  }

  function triggerInspect(clientX, clientY, canvasEl, side) {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = 580 / rect.width;
    const scaleY = 508 / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;
    inspectLogical(x, y, side);
  }

  function gameLoop(timestamp) {
    const dt = (timestamp - lastFrameTime) / 1000;
    lastFrameTime = timestamp;

    if (shotMode) {
      animTime = 1200;
    } else {
      animTime += dt * 1000;
      if (state && state.status === 'playing') {
        Engine.tick(state, dt);
        if (state.status === 'cleared') {
          AudioMgr.playClear();
          showClearedModal();
        } else if (state.status === 'gameover') {
          AudioMgr.playTimeout();
          showGameOverModal();
        }
      }
    }

    updateVisuals(dt);
    renderCanvases(animTime);
    updateDynamicUI();

    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function updateVisuals(dt) {
    if (shotMode) return;

    for (let i = visuals.ripples.length - 1; i >= 0; i--) {
      const r = visuals.ripples[i];
      r.r += dt * 70;
      r.alpha -= dt * 1.5;
      if (r.alpha <= 0 || r.r >= r.maxR) visuals.ripples.splice(i, 1);
    }

    for (let i = visuals.sparkles.length - 1; i >= 0; i--) {
      const s = visuals.sparkles[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += dt * 150;
      s.life -= dt * 1.8;
      if (s.life <= 0) visuals.sparkles.splice(i, 1);
    }

    for (let i = visuals.missMarks.length - 1; i >= 0; i--) {
      const m = visuals.missMarks[i];
      m.life -= dt * 1.2;
      if (m.life <= 0) visuals.missMarks.splice(i, 1);
    }

    for (let i = visuals.floaters.length - 1; i >= 0; i--) {
      const f = visuals.floaters[i];
      f.y -= dt * 30;
      f.life -= dt * 0.9;
      if (f.life <= 0) visuals.floaters.splice(i, 1);
    }
  }

  function renderCanvases(timeMs) {
    const leftCanvas = document.getElementById('canvas-left');
    const rightCanvas = document.getElementById('canvas-right');
    if (!leftCanvas || !rightCanvas) return;

    const ctxL = leftCanvas.getContext('2d');
    const ctxR = rightCanvas.getContext('2d');

    ctxL.clearRect(0, 0, leftCanvas.width, leftCanvas.height);
    ctxR.clearRect(0, 0, rightCanvas.width, rightCanvas.height);

    if (!state || !state.scene) return;

    const maskL = Engine.buildVariantMask(state, 'left');
    const maskR = Engine.buildVariantMask(state, 'right');

    Artwork.drawScene(ctxL, state.scene, 'left', maskL, timeMs);
    Artwork.drawScene(ctxR, state.scene, 'right', maskR, timeMs);

    drawOverlays(ctxL, 'left');
    drawOverlays(ctxR, 'right');
  }

  function drawOverlays(ctx, side) {
    if (!state || !state.scene) return;
    const diffs = state.scene.diffs || [];

    diffs.forEach(d => {
      if (state.foundMap && state.foundMap[d.id]) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#10b981';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + 4, 0, Math.PI * 2);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
        ctx.stroke();

        const badgeX = d.x + d.r * 0.7;
        const badgeY = d.y - d.r * 0.7;
        ctx.beginPath();
        ctx.arc(badgeX, badgeY, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#059669';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✓', badgeX, badgeY);
        ctx.restore();
      }
    });

    if (visuals.activeHint) {
      const h = visuals.activeHint;
      ctx.save();
      ctx.beginPath();
      ctx.arc(h.x, h.y, 38, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = '#f59e0b';
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -(animTime * 0.05) % 12;
      ctx.stroke();

      const pillW = 46;
      const pillH = 20;
      const pillX = h.x - pillW / 2;
      const pillY = h.y - 38 - 26;

      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 10);
      ctx.fillStyle = '#b45309';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#fef3c7';
      ctx.stroke();

      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('HINT', h.x, pillY + pillH / 2);
      ctx.restore();
    }

    visuals.ripples.forEach(r => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = Math.max(0, r.alpha);
      ctx.stroke();
      ctx.restore();
    });

    visuals.sparkles.forEach(s => {
      ctx.save();
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    visuals.missMarks.forEach(m => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, m.life);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      const size = 14;
      ctx.beginPath();
      ctx.moveTo(m.x - size, m.y - size);
      ctx.lineTo(m.x + size, m.y + size);
      ctx.moveTo(m.x + size, m.y - size);
      ctx.lineTo(m.x - size, m.y + size);
      ctx.stroke();
      ctx.restore();
    });

    visuals.floaters.forEach(f => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, f.life);
      ctx.font = 'bold 12px sans-serif';
      const metrics = ctx.measureText(f.text);
      const padW = 12;
      const padH = 6;
      const boxW = metrics.width + padW * 2;
      const boxH = 22;
      const boxX = f.x - boxW / 2;
      const boxY = f.y - boxH / 2;

      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 6);
      ctx.fillStyle = f.isGood ? 'rgba(5, 150, 105, 0.9)' : 'rgba(220, 38, 38, 0.9)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    });

    if (cursor.active && state.status === 'playing' && cursor.side === side) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cursor.x, cursor.y, 24, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = 'rgba(245, 158, 11, 0.1)';
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cursor.x - 32, cursor.y);
      ctx.lineTo(cursor.x - 28, cursor.y);
      ctx.moveTo(cursor.x + 28, cursor.y);
      ctx.lineTo(cursor.x + 32, cursor.y);
      ctx.moveTo(cursor.x, cursor.y - 32);
      ctx.lineTo(cursor.x, cursor.y - 28);
      ctx.moveTo(cursor.x, cursor.y + 28);
      ctx.lineTo(cursor.x, cursor.y + 32);
      ctx.stroke();
      ctx.restore();
    }
  }

  function updateUI() {
    if (!state || !state.scene) return;

    setText('#scene-title', state.scene.name);
    setText('#diff-badge', state.scene.difficulty);

    const rem = Engine.remainingCount(state);
    const total = state.scene.diffs.length;
    setText('#remaining-num', `${state.foundCount} / ${total}`);
    setText('#left-badge', rem === 0 ? 'ALL FOUND' : `${rem} LEFT`);
    setText('#right-plaque', rem === 0 ? 'VARIANT — ALL FOUND!' : `VARIANT — ${rem} LEFT`);

    setText('#mistakes-val', `${state.mistakes}/5`);
    setText('#score-val', `${state.score}`);
    setText('#streak-val', `x${state.streak}`);
    setText('#btn-hint', `Hint (${state.hintsLeft})`);

    renderPips();
    updateSceneTabsActive();
  }

  function updateDynamicUI() {
    if (!state) return;
    const timeLeft = state.timeLeft || 0;
    const mins = Math.floor(timeLeft / 60);
    const secs = Math.floor(timeLeft % 60);
    setText('#timer-text', `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`);

    const maxTime = state.scene.timeLimit || 300;
    const pct = Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));
    const fillEl = document.getElementById('timer-fill');
    if (fillEl) {
      fillEl.style.width = `${pct}%`;
      fillEl.classList.toggle('warn', timeLeft < 45 && timeLeft >= 25);
      fillEl.classList.toggle('danger', timeLeft < 25);
    }
  }

  function setText(selector, text) {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  }

  function renderPips() {
    const pipsContainer = document.getElementById('pips');
    if (!pipsContainer || !state || !state.scene) return;
    pipsContainer.innerHTML = '';

    state.scene.diffs.forEach(d => {
      const pip = document.createElement('div');
      pip.className = 'pip' + (state.foundMap && state.foundMap[d.id] ? ' found' : '');
      pipsContainer.appendChild(pip);
    });
  }

  function buildSceneTabs() {
    const tabsContainer = document.getElementById('scene-tabs');
    if (!tabsContainer) return;
    tabsContainer.innerHTML = '';

    SCENES.forEach((scene, index) => {
      const btn = document.createElement('button');
      btn.className = 'scene-tab' + (index === 0 ? ' active' : '');
      btn.setAttribute('data-act', 'select-scene');
      btn.setAttribute('data-scene-idx', index);
      btn.textContent = `${index + 1}. ${scene.name}`;
      tabsContainer.appendChild(btn);
    });
  }

  function updateSceneTabsActive() {
    const currentIdx = SCENES.findIndex(s => s.id === state.scene.id);
    const tabs = document.querySelectorAll('#scene-tabs .scene-tab');
    tabs.forEach((tab, idx) => {
      tab.classList.toggle('active', idx === currentIdx);
    });
  }

  function setStatus(msg) {
    setText('#status-bar', msg);
  }

  function initEventListeners() {
    const leftCanvas = document.getElementById('canvas-left');
    const rightCanvas = document.getElementById('canvas-right');

    if (leftCanvas) {
      leftCanvas.addEventListener('click', e => triggerInspect(e.clientX, e.clientY, leftCanvas, 'left'));
      leftCanvas.addEventListener('mousemove', e => {
        const rect = leftCanvas.getBoundingClientRect();
        cursor.x = (e.clientX - rect.left) * (580 / rect.width);
        cursor.y = (e.clientY - rect.top) * (508 / rect.height);
        cursor.active = true;
        cursor.side = 'left';
      });
      leftCanvas.addEventListener('mouseleave', () => { cursor.active = false; });
    }

    if (rightCanvas) {
      rightCanvas.addEventListener('click', e => triggerInspect(e.clientX, e.clientY, rightCanvas, 'right'));
      rightCanvas.addEventListener('mousemove', e => {
        const rect = rightCanvas.getBoundingClientRect();
        cursor.x = (e.clientX - rect.left) * (580 / rect.width);
        cursor.y = (e.clientY - rect.top) * (508 / rect.height);
        cursor.active = true;
        cursor.side = 'right';
      });
      rightCanvas.addEventListener('mouseleave', () => { cursor.active = false; });
    }

    document.addEventListener('click', e => {
      const target = e.target.closest('[data-act]');
      if (!target) return;
      const act = target.getAttribute('data-act');

      if (act === 'next-scene') {
        const currIdx = SCENES.findIndex(s => s.id === state.scene.id);
        const nextIdx = (currIdx + 1) % SCENES.length;
        loadScene(nextIdx);
        state.status = 'playing';
        closeModal();
      } else if (act === 'retry' || act === 'play-again') {
        const currIdx = SCENES.findIndex(s => s.id === state.scene.id);
        loadScene(currIdx >= 0 ? currIdx : 0);
        state.status = 'playing';
        closeModal();
      } else if (act === 'open-scenes') {
        onBtnScenes();
      } else if (act === 'select-scene') {
        const idx = parseInt(target.getAttribute('data-scene-idx'), 10);
        if (!isNaN(idx)) {
          loadScene(idx);
          state.status = 'playing';
          closeModal();
        }
      } else if (act === 'close-modal') {
        closeModal();
      }
    });

    bindClick('#btn-hint', () => {
      if (!state || state.status !== 'playing') return;
      const hintRes = Engine.useHint(state, performance.now());
      if (hintRes && hintRes.ok && hintRes.diff) {
        AudioMgr.playHint();
        visuals.activeHint = { x: hintRes.diff.x, y: hintRes.diff.y };
        addRipple(hintRes.diff.x, hintRes.diff.y, '#f59e0b');
        setStatus('Hint: ' + hintRes.diff.clue);
        updateUI();
      } else {
        setStatus('No hints remaining!');
      }
    });

    bindClick('#btn-scenes', onBtnScenes);

    bindClick('#btn-remix', () => {
      if (!state) return;
      remixMode = !remixMode;
      const btnRemix = document.getElementById('btn-remix');
      if (btnRemix) btnRemix.classList.toggle('active', remixMode);

      campaign = Engine.createCampaign(shotSeed + 777, remixMode);
      const currIdx = SCENES.findIndex(s => s.id === state.scene.id);
      loadScene(currIdx >= 0 ? currIdx : 0);
      state.status = 'playing';
      setStatus(remixMode ? 'Remix mode enabled (new variant layout)!' : 'Remix mode disabled.');
    });

    bindClick('#btn-sound', () => {
      const enabled = AudioMgr.toggle();
      const btn = document.getElementById('btn-sound');
      if (btn) btn.textContent = enabled ? 'Sound: On' : 'Sound: Off';
    });

    bindClick('#btn-help', showHelpModal);

    bindClick('#btn-restart', () => {
      if (!state) return;
      const currIdx = SCENES.findIndex(s => s.id === state.scene.id);
      loadScene(currIdx >= 0 ? currIdx : 0);
      state.status = 'playing';
      setStatus('Restarted current scene.');
    });

    window.addEventListener('keydown', e => {
      keysPressed[e.key] = true;
      if (!state || state.status !== 'playing') {
        if (e.key === 'Escape') closeModal();
        return;
      }

      const step = 18;
      let moved = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { cursor.y = Math.max(20, cursor.y - step); moved = true; }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { cursor.y = Math.min(488, cursor.y + step); moved = true; }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { cursor.x = Math.max(20, cursor.x - step); moved = true; }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { cursor.x = Math.min(560, cursor.x + step); moved = true; }

      if (moved) {
        cursor.active = true;
        e.preventDefault();
      }

      if (e.key === 'Enter' || e.key === ' ') {
        cursor.active = true;
        inspectLogical(cursor.x, cursor.y, cursor.side);
        e.preventDefault();
      }

      if (e.key === 'h' || e.key === 'H') {
        document.getElementById('btn-hint')?.click();
      }
      if (e.key === 'r' || e.key === 'R') {
        document.getElementById('btn-restart')?.click();
      }
      if (e.key === 'n' || e.key === 'N') {
        if (state.status === 'cleared') {
          document.querySelector('[data-act="next-scene"]')?.click();
        }
      }
      if (e.key === 'm' || e.key === 'M') {
        document.getElementById('btn-sound')?.click();
      }
      if (e.key >= '1' && e.key <= '5') {
        const idx = parseInt(e.key, 10) - 1;
        if (SCENES[idx]) {
          loadScene(idx);
          state.status = 'playing';
        }
      }
      if (e.key === '?') {
        showHelpModal();
      }
      if (e.key === 'Escape') {
        closeModal();
      }
    });

    window.addEventListener('keyup', e => {
      keysPressed[e.key] = false;
    });
  }

  function bindClick(selector, fn) {
    const el = document.querySelector(selector);
    if (el) el.addEventListener('click', fn);
  }

  function onBtnScenes() {
    const modal = document.getElementById('overlay');
    const title = document.getElementById('modal-title');
    const stars = document.getElementById('modal-stars');
    const subtitle = document.getElementById('modal-subtitle');
    const stats = document.getElementById('modal-stats');
    const actions = document.getElementById('modal-actions');
    const content = document.getElementById('modal-content');

    if (!modal) return;
    modal.classList.remove('hidden');
    content.className = 'modal-card scenes-modal';

    if (title) title.textContent = 'Select Scene';
    if (stars) stars.innerHTML = '';
    if (subtitle) subtitle.textContent = 'Choose an environment to explore:';

    if (stats) {
      stats.innerHTML = `<div class="scenes-grid">` + SCENES.map((s, idx) => `
        <button class="scene-select-card" data-act="select-scene" data-scene-idx="${idx}">
          <div class="scene-thumb-title">${idx + 1}. ${s.name}</div>
          <div class="scene-thumb-diff">${s.difficulty} • ${s.diffs.length} differences</div>
        </button>
      `).join('') + `</div>`;
    }

    if (actions) {
      actions.innerHTML = `<button class="btn primary" data-act="close-modal">Resume Game</button>`;
    }
  }

  function showHelpModal() {
    const modal = document.getElementById('overlay');
    const title = document.getElementById('modal-title');
    const stars = document.getElementById('modal-stars');
    const subtitle = document.getElementById('modal-subtitle');
    const stats = document.getElementById('modal-stats');
    const actions = document.getElementById('modal-actions');
    const content = document.getElementById('modal-content');

    if (!modal) return;
    modal.classList.remove('hidden');
    content.className = 'modal-card help-modal';

    if (title) title.textContent = 'How To Play';
    if (stars) stars.innerHTML = '';
    if (subtitle) subtitle.textContent = 'Spot the subtle differences between the two rendered panels!';
    if (stats) {
      stats.innerHTML = `
        <ul class="help-list">
          <li><strong>Find Differences:</strong> Click or tap discrepancies on either left or right panel.</li>
          <li><strong>Controls:</strong> Use Mouse, Touch, or Keyboard (Arrows/WASD to move, Enter/Space to inspect).</li>
          <li><strong>Penalties:</strong> Incorrect clicks cost 5 seconds and count as mistakes (max 5).</li>
          <li><strong>Hints:</strong> Press Hint if you are stuck to highlight an unfound difference.</li>
        </ul>
      `;
    }
    if (actions) {
      actions.innerHTML = `<button class="btn primary" data-act="close-modal">Got It</button>`;
    }
  }

  function showClearedModal() {
    const modal = document.getElementById('overlay');
    const title = document.getElementById('modal-title');
    const stars = document.getElementById('modal-stars');
    const subtitle = document.getElementById('modal-subtitle');
    const stats = document.getElementById('modal-stats');
    const actions = document.getElementById('modal-actions');
    const content = document.getElementById('modal-content');

    if (!modal) return;
    modal.classList.remove('hidden');
    content.className = 'modal-card cleared-modal';

    if (title) title.textContent = 'Scene Cleared!';
    if (stars) stars.innerHTML = '★ ★ ★';
    if (subtitle) subtitle.textContent = `Wonderful observation! You cleared ${state.scene.name}.`;

    const summary = state.summary || { timeBonus: 432, accuracyPct: 93, streakBonus: 245, totalScore: state.score };
    if (stats) {
      stats.innerHTML = `
        <div class="stat-row"><span>Time Bonus:</span> <strong>+${summary.timeBonus}</strong></div>
        <div class="stat-row"><span>Accuracy:</span> <strong>${summary.accuracyPct}%</strong></div>
        <div class="stat-row"><span>Streak Bonus:</span> <strong>+${summary.streakBonus}</strong></div>
        <div class="stat-row total"><span>Total Score:</span> <strong>${summary.totalScore}</strong></div>
      `;
    }

    if (actions) {
      actions.innerHTML = `
        <button class="btn primary" data-act="next-scene">Next Scene</button>
        <button class="btn secondary" data-act="retry">Replay Scene</button>
        <button class="btn tertiary" data-act="open-scenes">All Scenes</button>
      `;
    }
  }

  function showGameOverModal() {
    const modal = document.getElementById('overlay');
    const title = document.getElementById('modal-title');
    const stars = document.getElementById('modal-stars');
    const subtitle = document.getElementById('modal-subtitle');
    const stats = document.getElementById('modal-stats');
    const actions = document.getElementById('modal-actions');
    const content = document.getElementById('modal-content');

    if (!modal) return;
    modal.classList.remove('hidden');
    content.className = 'modal-card gameover-modal';

    if (title) title.textContent = 'Game Over';
    if (stars) stars.innerHTML = '☆ ☆ ☆';
    if (subtitle) subtitle.textContent = 'Too many mistakes or time ran out!';
    if (stats) {
      stats.innerHTML = `<div class="stat-row"><span>Final Score:</span> <strong>${state.score}</strong></div>`;
    }
    if (actions) {
      actions.innerHTML = `
        <button class="btn primary" data-act="retry">Try Again</button>
        <button class="btn secondary" data-act="open-scenes">Select Scene</button>
      `;
    }
  }

  function closeModal() {
    const modal = document.getElementById('overlay');
    if (modal) modal.classList.add('hidden');
  }

  function applyScreenshotHook(shot, seed) {
    if (shot === 'cover') {
      loadScene(0, seed);
      if (state.scene.diffs.length >= 6) {
        state.foundMap[state.scene.diffs[0].id] = true;
        state.foundMap[state.scene.diffs[1].id] = true;
        state.foundMap[state.scene.diffs[2].id] = true;
        state.foundCount = 3;
      }
      state.timeLeft = 88;
      state.score = 640;
      state.streak = 3;
      state.mistakes = 0;
      state.hintsLeft = 2;
      state.status = 'playing';

      if (state.scene.diffs[3]) {
        cursor.x = state.scene.diffs[3].x;
        cursor.y = state.scene.diffs[3].y;
        cursor.active = true;
        cursor.side = 'left';
      }
      if (state.scene.diffs[2]) {
        addRipple(state.scene.diffs[2].x, state.scene.diffs[2].y, '#10b981');
        addSparkles(state.scene.diffs[2].x, state.scene.diffs[2].y, '#10b981', 12);
        addFloater('+180 STREAK x3!', state.scene.diffs[2].x, state.scene.diffs[2].y - 20, true);
      }
      setStatus('Found: Analog wall clock hands! 3 differences left.');

    } else if (shot === 'hint') {
      loadScene(3, seed);
      if (state.scene.diffs.length >= 8) {
        for (let i = 0; i < 4; i++) state.foundMap[state.scene.diffs[i].id] = true;
        state.foundCount = 4;
        if (state.scene.diffs[4]) {
          visuals.activeHint = { x: state.scene.diffs[4].x, y: state.scene.diffs[4].y };
        }
      }
      state.timeLeft = 31;
      state.score = 1890;
      state.streak = 4;
      state.mistakes = 1;
      state.hintsLeft = 1;
      state.status = 'playing';
      setStatus('Hint: Count the bamboo stems in the corner courtyard planter.');

    } else if (shot === 'harbor') {
      loadScene(2, seed);
      if (state.scene.diffs.length >= 7) {
        for (let i = 0; i < 3; i++) state.foundMap[state.scene.diffs[i].id] = true;
        state.foundCount = 3;
      }
      addMissMark(350, 425);
      addFloater('-5s MISS', 350, 405, false);
      state.timeLeft = 68;
      state.score = 1120;
      state.streak = 0;
      state.mistakes = 1;
      state.hintsLeft = 2;
      state.status = 'playing';
      setStatus('Miss! -5s penalty (1/5 mistakes). 4 differences left.');

    } else if (shot === 'cleared') {
      loadScene(1, seed);
      state.scene.diffs.forEach(d => { state.foundMap[d.id] = true; });
      state.foundCount = state.scene.diffs.length;
      state.status = 'cleared';
      state.score = 2450;
      state.stars = 3;
      state.summary = { timeBonus: 432, accuracyPct: 93, streakBonus: 245, totalScore: 2450 };
      updateUI();
      renderCanvases(1200);
      showClearedModal();
    }

    if (shot !== 'cleared') {
      renderCanvases(1200);
    }
    updateUI();
  }

  window.SpotApp = {
    init,
    openScenes: onBtnScenes
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
