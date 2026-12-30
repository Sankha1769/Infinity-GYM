/**
 * Infinity Gym — Generalized N-Scene 2.5D Coordinated Column-Mask Walkthrough
 * Reads scenes & transitionRanges directly from Assets/06_Walkthrough/scene-manifest.json
 * (with exact inline fallback for offline file:// preview).
 *
 * Keeps the realistic 16vw foreground concrete/steel column synchronized with
 * simultaneous outgoing/incoming scene clip-path masks across ALL transitions —
 * zero seams, zero black flashes, zero ghosting, fully reversible.
 */
(function () {
  var DEFAULT_MANIFEST = {
    scenes: [
      { id: 'strength', focus: [0.74, 0.08], zoom: [1, 1.045], textSide: 'left', stable: [0, 0.155] },
      { id: 'boxing', focus: [0.36, 0.14], zoom: [1, 1.07], textSide: 'right', stable: [0.21, 0.355] },
      { id: 'conditioning', focus: [0.6, 0.04], zoom: [1, 1.055], textSide: 'left', stable: [0.41, 0.555] },
      { id: 'mobility', focus: [0.24, 0.08], zoom: [1, 1.055], textSide: 'right', stable: [0.61, 0.755] },
      { id: 'coaching', focus: [0.7, 0.08], zoom: [1, 1.045], textSide: 'left', stable: [0.81, 1] },
    ],
    transitionRanges: [
      [0.155, 0.21],
      [0.355, 0.41],
      [0.555, 0.61],
      [0.755, 0.81],
    ],
  };

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }

  function initWalkthrough() {
    var root = document.getElementById('walkthrough');
    var stage = document.getElementById('walkthrough-stage');
    var column = document.getElementById('wt-column');
    var stepBtns = Array.prototype.slice.call(document.querySelectorAll('.wt-step-btn'));
    var connectors = Array.prototype.slice.call(document.querySelectorAll('.wt-connector-fill'));
    var hintEl = document.getElementById('wt-scroll-hint');
    var mobilePills = Array.prototype.slice.call(document.querySelectorAll('.wt-mobile-pill'));

    if (!root || !stage) return;

    var manifest = DEFAULT_MANIFEST;
    var scenes = [];
    var sceneMap = {};

    function bindScenes() {
      scenes = manifest.scenes.map(function (cfg) {
        var el = document.getElementById('wt-scene-' + cfg.id);
        var entry = { cfg: cfg, el: el };
        sceneMap[cfg.id] = entry;
        return entry;
      }).filter(function (s) { return Boolean(s.el); });
    }
    bindScenes();
    if (!scenes.length) return;

    var saveData = navigator.connection && navigator.connection.saveData;
    var mobileMqInit = window.matchMedia('(max-width: 900px)');
    if (!saveData && !mobileMqInit.matches) {
      scenes.slice(1).forEach(function (s, idx) {
        var img = s.el.querySelector('img');
        if (!img) return;
        window.setTimeout(function () {
          img.loading = 'eager';
          if (img.decode) img.decode().catch(function () {});
        }, 120 + idx * 80);
      });
    }

    var reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    var desktopMq = window.matchMedia('(min-width: 901px) and (hover: hover)');
    var coarseMq = window.matchMedia('(pointer: coarse)');

    var pinned = false;
    var rafId = null;
    var inView = true;
    var targetP = 0;
    var currentP = 0;
    var staticSceneId = scenes[0].cfg.id;
    var lastClipOut = 'none';
    var lastClipIn = 'none';
    var lastActiveIdx = 0;

    function shouldPin() {
      return desktopMq.matches && !coarseMq.matches && !reducedMq.matches;
    }

    function applyCamera(entry, localT) {
      if (!entry || !entry.el) return;
      var c = entry.cfg;
      var t = clamp01(localT);
      var zoom = lerp(c.zoom[0], c.zoom[1], t);
      var tx = c.textSide === 'right' ? lerp(10, -10, t) : lerp(-10, 10, t);
      var ty = lerp(2, -4, t);
      entry.el.style.setProperty('--zoom', zoom.toFixed(4));
      entry.el.style.setProperty('--tx', tx.toFixed(2) + 'px');
      entry.el.style.setProperty('--ty', ty.toFixed(2) + 'px');

      var cx = c.textSide === 'right' ? lerp(14, -8, t) : lerp(-14, 8, t);
      var cy = lerp(5, -5, t);
      entry.el.style.setProperty('--copy-x', cx.toFixed(2) + 'px');
      entry.el.style.setProperty('--copy-y', cy.toFixed(2) + 'px');
    }

    function setNavActive(id) {
      stepBtns.forEach(function (btn) {
        if (btn.getAttribute('data-scene') === id) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
      });
      mobilePills.forEach(function (btn) {
        if (btn.getAttribute('data-scene') === id) {
          btn.setAttribute('aria-current', 'true');
          if (!pinned && btn.scrollIntoView) {
            try { btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
          }
        } else {
          btn.removeAttribute('aria-current');
        }
      });
    }

    function resetAll() {
      scenes.forEach(function (s) {
        s.el.classList.remove('is-visible', 'is-base', 'is-incoming');
        s.el.style.clipPath = 'none';
      });
      lastClipOut = 'none';
      lastClipIn = 'none';
    }

    function showOnly(idx) {
      var clamped = Math.max(0, Math.min(scenes.length - 1, idx));
      resetAll();
      scenes[clamped].el.classList.add('is-visible', 'is-base');
      if (column) column.style.visibility = 'hidden';
      lastActiveIdx = clamped;
      setNavActive(scenes[clamped].cfg.id);
    }

    function renderWipe(outIdx, inIdx, u) {
      var outS = scenes[outIdx];
      var inS = scenes[inIdx];
      var colW = column ? column.offsetWidth || window.innerWidth * 0.16 : 200;
      var vw = window.innerWidth || 1440;
      var eased = smoothstep(clamp01(u));

      var colLeftPx = lerp(vw, -colW, eased);
      var centerPct = Math.max(0, Math.min(100, ((colLeftPx + colW * 0.5) / vw) * 100));

      resetAll();
      outS.el.classList.add('is-visible', 'is-base');
      inS.el.classList.add('is-visible', 'is-incoming');

      lastClipOut = 'inset(0 ' + (100 - centerPct).toFixed(3) + '% 0 0)';
      lastClipIn = 'inset(0 0 0 ' + centerPct.toFixed(3) + '%)';
      outS.el.style.clipPath = lastClipOut;
      inS.el.style.clipPath = lastClipIn;

      if (column) {
        column.style.visibility = 'visible';
        column.style.transform = 'translate3d(' + colLeftPx.toFixed(2) + 'px, 0, 0)';
      }

      lastActiveIdx = eased >= 0.5 ? inIdx : outIdx;
      setNavActive(scenes[lastActiveIdx].cfg.id);
    }

    function render(p) {
      var ranges = manifest.transitionRanges;
      var count = scenes.length;

      // Update gentle camera dolly across every scene relative to its own window
      for (var i = 0; i < count; i++) {
        var start = i === 0 ? 0 : ranges[i - 1][0];
        var end = i === count - 1 ? 1 : ranges[i][1];
        applyCamera(scenes[i], (p - start) / Math.max(0.01, end - start));
      }

      // Generalized transition resolver across all N scenes & N-1 transitions
      var handled = false;
      for (var t = 0; t < ranges.length; t++) {
        var r = ranges[t];
        if (p < r[0]) {
          showOnly(t);
          handled = true;
          break;
        }
        if (p >= r[0] && p <= r[1]) {
          renderWipe(t, t + 1, (p - r[0]) / Math.max(0.001, r[1] - r[0]));
          handled = true;
          break;
        }
      }
      if (!handled) showOnly(count - 1);

      // Update all 4 progress connectors smoothly between scene midpoints
      var mids = ranges.map(function (r) { return (r[0] + r[1]) * 0.5; });
      for (var c = 0; c < connectors.length && c < mids.length; c++) {
        var prevMid = c === 0 ? 0 : mids[c - 1];
        connectors[c].style.transform =
          'scaleX(' + clamp01((p - prevMid) / Math.max(0.001, mids[c] - prevMid)).toFixed(4) + ')';
      }

      if (hintEl) {
        hintEl.textContent =
          p > 0.88 ? 'Continue to training' : 'Scroll to walk through the gym';
      }
    }

    function readScrollProgress() {
      var rect = root.getBoundingClientRect();
      var scrollable = Math.max(1, root.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    }

    function tick() {
      rafId = null;
      if (!pinned || !inView || document.hidden) return;
      var diff = targetP - currentP;
      if (Math.abs(diff) > 0.0005) {
        currentP += diff * (Math.abs(diff) > 0.12 ? 0.36 : 0.24);
      } else {
        currentP = targetP;
      }
      render(currentP);
      if (Math.abs(targetP - currentP) > 0.0005) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (!pinned || !inView || document.hidden) return;
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    }

    function onScroll() {
      if (!pinned) return;
      targetP = readScrollProgress();
      schedule();
    }

    function enablePinned() {
      if (pinned) return;
      pinned = true;
      root.classList.add('is-pinned');
      targetP = readScrollProgress();
      currentP = targetP;
      render(currentP);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }

    function disablePinned() {
      pinned = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root.classList.remove('is-pinned');
      if (column) column.style.visibility = 'hidden';
      var idx = scenes.findIndex(function (s) { return s.cfg.id === staticSceneId; });
      showOnly(idx >= 0 ? idx : 0);
    }

    function evaluateMode() {
      if (shouldPin()) enablePinned();
      else disablePinned();
    }

    function jumpToScene(id) {
      var idx = scenes.findIndex(function (s) { return s.cfg.id === id; });
      if (idx < 0) return;
      if (!pinned) {
        staticSceneId = id;
        showOnly(idx);
        return;
      }
      var st = scenes[idx].cfg.stable || [0, 0.1];
      var target = idx === 0 ? 0.04 : idx === scenes.length - 1 ? 0.9 : (st[0] + st[1]) * 0.5;
      var scrollable = Math.max(1, root.offsetHeight - window.innerHeight);
      window.scrollTo({ top: root.offsetTop + Math.round(scrollable * target), behavior: 'smooth' });
    }

    stepBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        jumpToScene(btn.getAttribute('data-scene'));
      });
    });

    mobilePills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        jumpToScene(btn.getAttribute('data-scene'));
      });
    });

    // Touch swipe left/right between all 5 hero scenes on mobile/tablet
    var touchStartX = null;
    var scenesWrap = stage.querySelector('.wt-scenes');
    if (scenesWrap) {
      scenesWrap.addEventListener('touchstart', function (e) {
        if (pinned || !e.changedTouches || !e.changedTouches.length) return;
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      scenesWrap.addEventListener('touchend', function (e) {
        if (pinned || touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) < 42) return;
        var curIdx = scenes.findIndex(function (s) { return s.cfg.id === staticSceneId; });
        if (curIdx < 0) curIdx = 0;
        var nextIdx = dx < 0
          ? (curIdx + 1) % scenes.length
          : (curIdx - 1 + scenes.length) % scenes.length;
        jumpToScene(scenes[nextIdx].cfg.id);
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        function (entries) {
          inView = entries.some(function (e) { return e.isIntersecting; });
          if (!inView && rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          } else if (inView && pinned) {
            targetP = readScrollProgress();
            schedule();
          }
        },
        { rootMargin: '120px 0px' }
      ).observe(root);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && pinned) {
        schedule();
      }
    });

    [reducedMq, desktopMq, coarseMq].forEach(function (mq) {
      if (mq.addEventListener) mq.addEventListener('change', evaluateMode);
    });

    // Optional live manifest sync on HTTP(S)
    if (location.protocol !== 'file:') {
      fetch('Assets/06_Walkthrough/scene-manifest.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.scenes) && Array.isArray(json.transitionRanges)) {
            manifest = json;
            bindScenes();
            if (pinned) render(currentP);
          }
        })
        .catch(function () {});
    }

    evaluateMode();

    // Direct scene URL parameter support (e.g. ?scene=mobility)
    try {
      var params = new URLSearchParams(window.location.search);
      var reqScene = params.get('scene');
      if (reqScene && sceneMap[reqScene]) {
        window.setTimeout(function () { jumpToScene(reqScene); }, 60);
      }
    } catch (e) {}

    window.__INFINITY_WALKTHROUGH_STATE = function () {
      var colStyle = column ? getComputedStyle(column) : null;
      return {
        pinned: pinned,
        sceneCount: scenes.length,
        progress: Number(currentP.toFixed(4)),
        activeScene: scenes[lastActiveIdx] ? scenes[lastActiveIdx].cfg.id : 'strength',
        columnVisible: colStyle ? colStyle.visibility === 'visible' : false,
        columnWidthPx: column ? Math.round(column.offsetWidth) : 0,
        viewportWidth: window.innerWidth,
        columnWidthPct: column ? Number(((column.offsetWidth / window.innerWidth) * 100).toFixed(1)) : 0,
        outClip: lastClipOut,
        inClip: lastClipIn,
        stagePosition: getComputedStyle(stage).position,
        heroHeight: root.offsetHeight,
      };
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWalkthrough, { once: true });
  } else {
    initWalkthrough();
  }
})();
