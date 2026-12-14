/* Ambient ASCII whale & ocean margin canvas for studio.html.
 *
 * Samples a multi-tone vector humpback silhouette onto an off-screen canvas once
 * per resize, maps pixel luminance to monospace ASCII glyphs, and animates two
 * counter-swimming whales along vertical ellipses in the left/right page gutters
 * outside the 960px reading column.
 */
(() => {
  'use strict';

  const canvas = document.getElementById('ascii-ocean');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const root = document.documentElement;

  const TAU = Math.PI * 2;
  const WIDE_MARGIN_EXTRA = 280;
  const MASK_WIDTH = 400;
  const MASK_HEIGHT = 210;
  const FRAME_INTERVAL_MS = 1000 / 25;
  const LIGHT_INK = '#216589';
  const DARK_INK = '#89D5FF';

  function activeContentWidth() {
    const col = document.getElementById('academic-content') || document.querySelector('.s-wrap');
    return col ? Math.min(1120, Math.max(780, col.offsetWidth)) : 800;
  }

  const ripples = [];
  let viewWidth = 0;
  let viewHeight = 0;
  let pods = [];
  let motes = [];
  let clock = 0;
  let rafId = 0;
  let lastFrameTime = 0;

  const clamp01 = (val) => Math.min(1, Math.max(0, val));

  // Rasterize 7 grayscale SVG whale contours once per resize into an ASCII point cloud.
  function createWhale(length, direction, phase) {
    const mask = document.createElement('canvas');
    mask.width = MASK_WIDTH;
    mask.height = MASK_HEIGHT;
    const g = mask.getContext('2d', { willReadFrequently: true });

    function fillPart(svgPath, gray) {
      g.fillStyle = `rgb(${gray},${gray},${gray})`;
      g.fill(new Path2D(svgPath));
    }

    // Far flipper, main body, tail flukes, ventral pleats, near flipper, jaw highlight, eye.
    fillPart('M294 108 Q292 151 250 175 Q260 149 254 113Z', 112);
    fillPart('M36 56 C89 94 126 74 174 70 Q188 69 191 50 Q206 54 217 66 C279 54 357 49 390 91 Q402 109 373 133 C311 177 209 141 162 121 Q99 101 39 81Z', 185);
    fillPart('M43 88 C21 85 6 64 3 39 Q24 40 45 62 Q55 26 96 19 Q79 59 53 81Z', 191);
    fillPart('M127 109 C215 118 270 158 389 107 Q344 177 211 139Z', 65);
    fillPart('M249 104 C246 135 196 181 151 181 Q176 162 196 124 Q211 103 249 104Z', 150);
    fillPart('M298 111 Q346 117 395 98 Q367 119 298 116Z', 236);
    fillPart('M278 98 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0', 255);

    const pixels = g.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT).data;
    const fontSize = Math.max(7, Math.min(10, length / 34));
    const scale = length / MASK_WIDTH;
    const glyphs = [];

    for (let y = 0; y < MASK_HEIGHT; y += (fontSize * 0.92) / scale) {
      for (let x = 0; x < MASK_WIDTH; x += (fontSize * 0.63) / scale) {
        const idx = 4 * (Math.floor(y) * MASK_WIDTH + Math.floor(x));
        if (pixels[idx + 3] < 115) continue;

        const tone = pixels[idx];
        const seed = Math.random();
        const palette =
          tone > 240 ? '●' :
          tone > 210 ? '##' :
          tone > 175 ? 'WM8#%&' :
          tone > 100 ? 'rxSxo+' :
                       '·:;~';

        glyphs.push({
          u: x / MASK_WIDTH,
          x: (x - 200) * scale,
          y: (y - 100) * scale,
          char: palette[Math.floor(seed * palette.length)],
          alpha: tone > 230 ? 1.55 : 0.56 + seed * 0.35
        });
      }
    }

    return { length, direction, phase, glyphs, fontSize };
  }

  // Keep full contrast in outer gutters and fade softly near the reading column.
  function marginOpacity(x, contentW) {
    const edgeDist = Math.min(x, viewWidth - x);
    if (viewWidth < contentW + WIDE_MARGIN_EXTRA) {
      return 0.06 + 0.14 * clamp01(1 - edgeDist / (viewWidth * 0.28));
    }
    const gutter = Math.max(85, (viewWidth - contentW) / 2);
    return 0.05 + 0.39 * clamp01((gutter + 45 - edgeDist) / 105);
  }

  function drawWhalePod(pod, contentW) {
    const { length: L, direction: dir, phase, glyphs, fontSize } = pod;
    const compact = viewWidth < contentW + WIDE_MARGIN_EXTRA;
    const angle = clock * (dir > 0 ? 0.24 : 0.28) + (dir > 0 ? -1.45 : 1.35);
    const margin = Math.max(110, (viewWidth - contentW) / 2);
    const dx = margin * 0.28;
    const dy = viewHeight * 0.29;
    const along = margin * 0.51 + dx * Math.cos(angle);

    const cx = compact
      ? ((clock * 28 + viewWidth * 0.24 + L * 0.5) % (viewWidth + L)) - L * 0.5
      : (dir > 0 ? along : viewWidth - along);
    const cy = compact
      ? viewHeight * (0.56 + 0.14 * Math.sin(clock * 0.52))
      : viewHeight * 0.51 - dy * Math.sin(angle);
    const tilt = compact
      ? 0.29 * Math.cos(clock * 0.52)
      : Math.atan2(-dy * 0.57 * Math.cos(angle), -dx * Math.sin(angle));

    const cos = Math.cos(tilt);
    const sin = Math.sin(tilt);
    ctx.font = `600 ${fontSize}px ui-monospace, 'JetBrains Mono', Menlo, monospace`;

    for (const q of glyphs) {
      const tailFlex = (1 - q.u) * (1 - q.u);
      const beat = clock * 2.38 + q.u * 5.1 + phase;
      const localY = q.y * dir + L * 0.078 * tailFlex * Math.sin(beat);
      const localX = q.x + L * 0.027 * tailFlex * Math.cos(beat);
      const px = cx + dir * (localX * cos - localY * sin);
      const py = cy + localX * sin + localY * cos;

      ctx.globalAlpha = marginOpacity(px, contentW) * q.alpha;
      ctx.fillText(q.char, px, py);
    }

    // Rising blowhole bubbles.
    for (let i = 0; i < 7; i++) {
      const age = (clock * 0.24 + i * 0.143 + phase) % 1;
      const bx = cx + dir * L * (0.23 * cos + 0.13 * sin * dir - age * 0.1) + 5 * Math.sin(age * 11 + i);
      const by = cy + L * (0.23 * sin - 0.13 * cos * dir - 0.38 * age);
      ctx.globalAlpha = marginOpacity(bx, contentW) * Math.sin(age * Math.PI) * 0.83;
      ctx.fillText(i % 3 ? '°' : 'o', bx, by);
    }
  }

  function drawScene() {
    const contentW = activeContentWidth();
    ctx.clearRect(0, 0, viewWidth, viewHeight);
    ctx.fillStyle = root.dataset.theme === 'dark' ? DARK_INK : LIGHT_INK;
    ctx.font = '12px ui-monospace, monospace';

    for (const m of motes) {
      ctx.globalAlpha = marginOpacity(m.x, contentW) * 0.54;
      const mx = m.x + 6 * Math.sin(clock * 0.4 + m.speed);
      const my = (((m.y - clock * m.speed) % viewHeight) + viewHeight) % viewHeight;
      ctx.fillText(m.char, mx, my);
    }

    for (const pod of pods) {
      drawWhalePod(pod, contentW);
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      const age = clock - r.time;
      if (age > 1.25) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = 0.34 * (1 - age / 1.25) * (1 - age / 1.25);
      const radius = 110 * Math.sqrt(age);
      for (let j = 0; j < 34; j++) {
        const theta = (TAU * j) / 34;
        ctx.fillText(
          j % 3 ? '·' : '°',
          r.x + radius * Math.cos(theta),
          r.y + 0.65 * radius * Math.sin(theta)
        );
      }
    }

    ctx.globalAlpha = 1;
  }

  function resizeCanvas() {
    viewWidth = canvas.clientWidth;
    viewHeight = canvas.clientHeight;
    if (!viewWidth || !viewHeight) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(viewWidth * dpr);
    canvas.height = Math.round(viewHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const contentW = activeContentWidth();
    const whaleLen = viewWidth < contentW + WIDE_MARGIN_EXTRA
      ? Math.min(215, viewWidth * 0.48)
      : Math.min(345, Math.max(205, (viewWidth - contentW) * 0.48));

    pods = [createWhale(whaleLen, 1, 0)];
    if (viewWidth >= contentW + WIDE_MARGIN_EXTRA) {
      pods.push(createWhale(whaleLen * 0.81, -1, 2.7));
    }

    const moteCount = Math.min(125, Math.floor((viewWidth * viewHeight) / 11500));
    motes = Array.from({ length: moteCount }, () => ({
      x: Math.random() * viewWidth,
      y: Math.random() * viewHeight,
      speed: 3 + Math.random() * 9,
      char: Math.random() < 0.8 ? '·' : '°'
    }));

    drawScene();
  }

  function stepAnimation(now) {
    if (now - lastFrameTime >= FRAME_INTERVAL_MS) {
      if (lastFrameTime) {
        clock += Math.min(0.1, (now - lastFrameTime) / 1000);
      }
      lastFrameTime = now;
      drawScene();
    }
    rafId = window.requestAnimationFrame(stepAnimation);
  }

  function syncPlayback() {
    window.cancelAnimationFrame(rafId);
    lastFrameTime = 0;
    drawScene();
    rafId = window.requestAnimationFrame(stepAnimation);
  }

  function addOceanRipple(e) {
    if (
      e.pointerType === 'touch' ||
      (typeof e.button === 'number' && e.button !== 0) ||
      !(e.target instanceof Element) ||
      e.target.closest('a, button, summary, details, input, select, textarea, pre, .module-box, .wrs-pub, .box-mode-dock')
    ) {
      return;
    }
    if (ripples.length >= 4) ripples.shift();
    ripples.push({ x: e.clientX, y: e.clientY, time: clock });
  }

  window.addEventListener('pointerdown', addOceanRipple, { passive: true });
  window.addEventListener('resize', resizeCanvas);
  document.addEventListener('visibilitychange', syncPlayback);

  const themeObserver = new MutationObserver(syncPlayback);
  themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  resizeCanvas();
  syncPlayback();
})();
