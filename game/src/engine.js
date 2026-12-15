(function() {
  function createCampaign(seed, remixMode) {
    return {
      seed: seed || Date.now(),
      remixMode: !!remixMode,
      totalScore: 0,
      cleared: {},
      starsByScene: {}
    };
  }

  function startScene(campaign, sceneIndex) {
    const scene = window.SpotScenes.SCENES[sceneIndex] || window.SpotScenes.SCENES[0];
    const polarity = {};
    if (campaign.remixMode) {
      const rng = window.SpotRng.mulberry32(campaign.seed + sceneIndex * 997);
      scene.diffs.forEach(d => {
        polarity[d.id] = rng() > 0.5;
      });
    } else {
      scene.diffs.forEach(d => {
        polarity[d.id] = false;
      });
    }

    return {
      campaign: campaign,
      scene: scene,
      sceneIndex: sceneIndex,
      foundMap: {},
      foundCount: 0,
      foundOrder: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
      mistakes: 0,
      maxMistakes: 5,
      hintsLeft: 3,
      maxHints: 3,
      timeLimit: scene.timeLimit,
      timeLeft: scene.timeLimit,
      status: 'playing',
      stars: 0,
      activeHint: null,
      lastFindMs: 0,
      totalClicks: 0,
      hits: 0,
      polarity: polarity,
      summary: null
    };
  }

  function buildVariantMask(state, side) {
    const mask = {};
    state.scene.diffs.forEach(d => {
      const p = !!state.polarity[d.id];
      mask[d.id] = (side === 'right') ? !p : p;
    });
    return mask;
  }

  function remainingCount(state) {
    return state.scene.diffs.length - state.foundCount;
  }

  function inspectPoint(state, x, y, side, nowMs) {
    if (state.status !== 'playing') return { kind: 'inactive' };
    state.totalClicks++;

    // Check already found first
    for (let i = 0; i < state.scene.diffs.length; i++) {
      const d = state.scene.diffs[i];
      if (state.foundMap[d.id]) {
        const dx = x - d.x;
        const dy = y - d.y;
        if (Math.sqrt(dx * dx + dy * dy) <= (d.r + 6)) {
          state.totalClicks--; // don't penalize accuracy for clicking found items
          return { kind: 'already', diff: d };
        }
      }
    }

    // Check unfound diffs
    let closestDiff = null;
    let minDist = 999;
    for (let i = 0; i < state.scene.diffs.length; i++) {
      const d = state.scene.diffs[i];
      if (!state.foundMap[d.id]) {
        const dx = x - d.x;
        const dy = y - d.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= (d.r + 6) && dist < minDist) {
          minDist = dist;
          closestDiff = d;
        }
      }
    }

    if (closestDiff) {
      const d = closestDiff;
      state.foundMap[d.id] = true;
      state.foundCount++;
      state.foundOrder.push(d.id);
      state.hits++;
      state.streak++;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      const timeDelta = nowMs - state.lastFindMs;
      const speedBonus = (timeDelta < 6000 && state.lastFindMs > 0) ? 40 : 0;
      const streakBonusAmt = Math.min(state.streak - 1, 5) * 30;
      const points = 100 + streakBonusAmt + speedBonus;
      state.score += points;
      state.lastFindMs = nowMs;

      if (state.activeHint && state.activeHint.diffId === d.id) {
        state.activeHint = null;
      }

      const rem = remainingCount(state);
      let cleared = false;
      if (rem === 0) {
        cleared = true;
        state.status = 'cleared';
        const timeBonus = Math.round(state.timeLeft * 6);
        const streakBonusTotal = state.bestStreak * 35;
        const accuracyPct = Math.round((state.hits / Math.max(1, state.totalClicks)) * 100);
        state.score += timeBonus + streakBonusTotal;
        state.stars = (state.mistakes === 0 && state.timeLeft >= state.timeLimit * 0.35) ? 3 : (state.mistakes <= 2 ? 2 : 1);

        state.summary = {
          timeBonus: timeBonus,
          accuracyPct: accuracyPct,
          streakBonus: streakBonusTotal,
          totalScore: state.score
        };

        state.campaign.cleared[state.sceneIndex] = true;
        state.campaign.starsByScene[state.sceneIndex] = Math.max(state.campaign.starsByScene[state.sceneIndex] || 0, state.stars);
        state.campaign.totalScore += state.score;
      }

      return { kind: 'found', diff: d, points: points, streak: state.streak, cleared: cleared };
    } else {
      // Miss
      state.mistakes++;
      state.streak = 0;
      const penalty = 5;
      state.timeLeft = Math.max(0, state.timeLeft - penalty);

      if (state.mistakes >= state.maxMistakes) {
        state.status = 'failed';
      } else if (state.timeLeft <= 0) {
        state.status = 'timeout';
      }

      return { kind: 'miss', penalty: penalty, mistakes: state.mistakes };
    }
  }

  function useHint(state, nowMs) {
    if (state.status !== 'playing' || state.hintsLeft <= 0) return { ok: false };

    let target = null;
    for (let i = 0; i < state.scene.diffs.length; i++) {
      const d = state.scene.diffs[i];
      if (!state.foundMap[d.id] && (!state.activeHint || state.activeHint.diffId !== d.id)) {
        target = d;
        break;
      }
    }
    if (!target) {
      for (let i = 0; i < state.scene.diffs.length; i++) {
        const d = state.scene.diffs[i];
        if (!state.foundMap[d.id]) { target = d; break; }
      }
    }
    if (!target) return { ok: false };

    state.hintsLeft--;
    state.score = Math.max(0, state.score - 50);
    state.activeHint = {
      diffId: target.id,
      x: target.x,
      y: target.y,
      clue: target.clue,
      untilMs: nowMs + 6000
    };

    return { ok: true, diff: target };
  }

  function tick(state, dtSec) {
    if (state.status !== 'playing') return { changed: false, ended: false };
    state.timeLeft -= dtSec;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.status = 'timeout';
      return { changed: true, ended: true };
    }
    return { changed: true, ended: false };
  }

  window.SpotEngine = {
    createCampaign: createCampaign,
    startScene: startScene,
    buildVariantMask: buildVariantMask,
    remainingCount: remainingCount,
    inspectPoint: inspectPoint,
    useHint: useHint,
    tick: tick
  };
})();
