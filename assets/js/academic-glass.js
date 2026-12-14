/* Interactive translucent frosted-glass navigation, live 3D autonomous-driving world emblem,
 * custom cursor orbit/wave, top-right News & Publications collapse/show-all controls,
 * Spotlight search, email copy toast, rotating horizon footer, and scroll progress.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const navLinks = Array.from(document.querySelectorAll('.glass-nav a[href^="#"]'));
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-glass-menu');
  const mobileNavLinks = Array.from(document.querySelectorAll('#mobile-glass-menu a'));
  const indicator = document.querySelector('.glass-nav-indicator');
  const progress = document.querySelector('.reading-progress');
  const backToTop = document.getElementById('backToTop');

  // Platform-aware shortcut badge (⌘K on macOS, Ctrl K on Linux/Windows)
  const searchKbd = document.querySelector('.glass-search-kbd');
  if (searchKbd && !/Mac|iPhone|iPad|iPod/i.test(navigator.platform || '')) {
    searchKbd.textContent = 'Ctrl K';
  }

  // 1. Pointer-driven specular rim reflection on glass controls
  document.querySelectorAll('.glass-monogram, .glass-nav, .theme-toggle, #backToTop').forEach((el) => {
    const updateShine = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--shine-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--shine-y', `${e.clientY - rect.top}px`);
    };
    el.addEventListener('pointermove', updateShine, { passive: true });
    el.addEventListener('mousemove', updateShine, { passive: true });
  });

  // 2. Pointer-driven radial light sheen on interactive rows
  function updateRowSheen(e) {
    if (e.pointerType === 'touch') return;
    const target = e.target instanceof Element ? e.target : null;
    const row = target ? target.closest('.news-entry, .wrs-pub, .project-row, .edu-row, .service-row') : null;
    if (!row) return;
    const rect = row.getBoundingClientRect();
    row.style.setProperty('--light', `${e.clientX - rect.left + 12}px`);
    row.style.setProperty('--light-y', `${e.clientY - rect.top}px`);
  }
  document.addEventListener('pointermove', updateRowSheen, { passive: true });
  document.addEventListener('mousemove', updateRowSheen, { passive: true });

  // 2b. Subtle precision cursor orbit ring + click ripple wave (works in desktop & embedded IDE webviews)
  (() => {
    const orbit = document.createElement('div');
    orbit.className = 'pointer-orbit';
    orbit.hidden = true;
    orbit.setAttribute('aria-hidden', 'true');
    document.body.appendChild(orbit);

    const interactiveSel = 'a[href], button:enabled, summary, [role="button"]';
    const proseSel = 'p, blockquote, input, textarea, code, pre, [contenteditable="true"], .publication-authors, .wrs-pub__summary';

    function onMove(e) {
      if (e.pointerType === 'touch' || e.buttons) {
        orbit.hidden = true;
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      const overInteractive = Boolean(target && target.closest(interactiveSel));
      const overProse = !overInteractive && Boolean(target && target.closest(proseSel));
      if (overProse) {
        orbit.hidden = true;
        return;
      }
      orbit.hidden = false;
      orbit.style.translate = `${e.clientX}px ${e.clientY}px`;
      orbit.classList.toggle('over-link', overInteractive);
    }

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mousemove', onMove, { passive: true });
    root.addEventListener('mouseleave', () => { orbit.hidden = true; });
    window.addEventListener('blur', () => { orbit.hidden = true; });
    window.addEventListener('scroll', () => { orbit.hidden = true; }, { passive: true });

    let lastWaveTs = 0;
    function spawnWave(e) {
      if (e.pointerType === 'touch' || (typeof e.button === 'number' && e.button !== 0)) return;
      const now = performance.now();
      if (now - lastWaveTs < 80) return;
      lastWaveTs = now;
      const wave = document.createElement('div');
      wave.className = 'pointer-wave';
      wave.setAttribute('aria-hidden', 'true');
      wave.style.translate = `${e.clientX}px ${e.clientY}px`;
      document.body.appendChild(wave);
      window.setTimeout(() => wave.remove(), 500);
    }
    document.addEventListener('pointerdown', spawnWave, { passive: true });
    document.addEventListener('mousedown', spawnWave, { passive: true });
  })();

  // 3. Theme toggle
  function syncThemeButton() {
    if (!toggle) return;
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.setAttribute('aria-pressed', String(dark));
  }
  syncThemeButton();
  if (toggle) {
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('yl-theme', root.dataset.theme);
      } catch (e) {}
      syncThemeButton();
    });
  }

  // 4. Sliding pill indicator + mobile frosted-glass menu sync + scroll progress + back-to-top
  function closeMobileMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const opening = mobileMenu.hidden;
      mobileMenu.hidden = !opening;
      mobileMenuBtn.setAttribute('aria-expanded', String(opening));
    });
    mobileNavLinks.forEach((mLink) => {
      mLink.addEventListener('click', () => closeMobileMenu());
    });
    document.addEventListener('click', (e) => {
      if (!mobileMenu.hidden && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) closeMobileMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 679 && !mobileMenu.hidden) closeMobileMenu();
    });
  }

  function selectNavLink(link) {
    if (!link) return;
    const activeHref = link.getAttribute('href');
    navLinks.forEach((item) => {
      if (item === link) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
    mobileNavLinks.forEach((mItem) => {
      const mHref = mItem.getAttribute('href');
      if (activeHref && mHref && mHref.endsWith(activeHref)) mItem.setAttribute('aria-current', 'location');
      else mItem.removeAttribute('aria-current');
    });
    if (indicator && link.offsetWidth > 0) {
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    }
  }

  let scrollQueued = false;
  function updateScrollState() {
    scrollQueued = false;
    if (navLinks.length) {
      let active = navLinks[0];
      navLinks.forEach((link) => {
        const id = link.getAttribute('href');
        if (!id || id.length < 2) return;
        const target = document.querySelector(id);
        if (target && target.getBoundingClientRect().top <= 185) active = link;
      });
      selectNavLink(active);
    }
    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const frac = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      progress.style.transform = `scaleX(${frac})`;
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 320);
    }
  }

  function scheduleScrollUpdate() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate);
  navLinks.forEach((link) => link.addEventListener('click', () => selectNavLink(link)));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateScrollState);
  }
  updateScrollState();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Copy email helper + toast notification
  const emailBtn = document.getElementById('email-copy');
  const toast = document.getElementById('copy-toast');
  let toastTimer = 0;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 1800);
  }

  function triggerEmailCopy(addr) {
    if (!addr || !navigator.clipboard) return;
    navigator.clipboard.writeText(addr).then(() => showToast(`Copied ${addr}`));
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', (e) => {
      const addr = emailBtn.getAttribute('data-email');
      if (!addr || !navigator.clipboard) return;
      e.preventDefault();
      triggerEmailCopy(addr);
    });
  }

  // 6. Live 3D Autonomous-Driving Perception & Safe-Reachability World Viewport
  const monoLink = document.querySelector('.glass-monogram');
  const polyCanvas = document.getElementById('star-polytope-canvas');
  if (monoLink && polyCanvas) {
    const pCtx = polyCanvas.getContext('2d');
    const TAU = Math.PI * 2;

    let phase = 0.90;
    let rafId = 0;
    let lastTs = 0;

    function drawPoly(pts, fillStyle, strokeStyle, lineWidth) {
      if (!pts.length) return;
      pCtx.beginPath();
      pCtx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) pCtx.lineTo(pts[i].x, pts[i].y);
      pCtx.closePath();
      if (fillStyle) {
        pCtx.fillStyle = fillStyle;
        pCtx.fill();
      }
      if (strokeStyle) {
        pCtx.strokeStyle = strokeStyle;
        pCtx.lineWidth = lineWidth || 0.8;
        pCtx.lineJoin = 'round';
        pCtx.stroke();
      }
    }

    // Seamless Infinite 3D Autonomous Driving World (84 x 44 logical viewport):
    // 3 marked lanes (centers at -1.60, 0.00, +1.60; dividers at -0.80, +0.80).
    // Ego completes a full C^2 quintic lane change into an adjacent lane center well
    // before reaching each slower vehicle (by ds = 4.4) and passes straight in-lane.
    function drawAvWorld(inkRgb, accentRgb, warmRgb, safeRgb, dark) {
      const W = 84, H = 44;
      const sEgo = phase * 4.2;
      const clamp01 = (v) => Math.max(0, Math.min(1, v));
      const mod = (n, m) => ((n % m) + m) % m;

      function roadCurve(s) {
        return 0.78 * Math.sin(s * 0.13) + 0.26 * Math.cos(s * 0.08);
      }

      // 4-step full-lane cycle: Center (0.00) -> Left (-1.60) -> Center (0.00) -> Right (+1.60)
      const LANE_SEQ = [0.0, -1.60, 0.0, 1.60];
      const REL_SPEED = 0.42;
      const LEAD_SPACING = 20.5;
      const INIT_OFFSET = 11.8;
      const LC_START_DS = 10.0;
      const LC_END_DS = 4.4;
      const LC_SPAN = LC_START_DS - LC_END_DS;
      const sRelLead = sEgo * REL_SPEED;

      function lanePlanAt(r) {
        const u = (r - (INIT_OFFSET - LC_START_DS)) / LEAD_SPACING;
        const k = Math.floor(u);
        const t = clamp01(((u - k) * LEAD_SPACING) / LC_SPAN);
        const s5 = t * t * t * (t * (t * 6 - 15) + 10);
        const fromLane = LANE_SEQ[mod(k, 4)];
        const toLane = LANE_SEQ[mod(k + 1, 4)];
        return fromLane + (toLane - fromLane) * s5;
      }

      // Infinite world-coordinate traffic streams, every car centered in its marked lane
      const kLeadBase = Math.floor((sRelLead - INIT_OFFSET) / LEAD_SPACING);
      const activeLeadCars = [];
      const activeFarCars = [];
      for (let k = kLeadBase - 1; k <= kLeadBase + 3; k++) {
        const ds = k * LEAD_SPACING - sRelLead + INIT_OFFSET;
        const m4 = mod(k, 4);
        activeLeadCars.push({ k, ds, lat: LANE_SEQ[m4] });
        activeFarCars.push({ ds: ds - 6.5, lat: m4 < 2 ? 1.60 : -1.60 });
      }

      const egoLat = lanePlanAt(sRelLead);
      const corridorSlope = (lanePlanAt(sRelLead + 0.6) - egoLat) / 0.6;
      const c0 = roadCurve(sEgo);
      const dc0 = (roadCurve(sEgo + 0.3) - roadCurve(sEgo - 0.3)) / 0.6;
      const camLat = egoLat * 0.78;
      const bank = -corridorSlope * 0.022;
      const cosB = Math.cos(bank), sinB = Math.sin(bank);
      const horizonY = 13.0;
      const camZ = 1.72;
      const focal = 41.5;

      function proj(ds, lat, z) {
        const zCam = ds + 2.55;
        if (zCam < 0.34) return null;
        const dx = (roadCurve(sEgo + ds) - c0 - dc0 * ds) + (lat - camLat);
        const dy = camZ - z;
        const rx = dx * cosB - dy * sinB;
        const ry = dx * sinB + dy * cosB;
        return {
          x: 42.0 + (rx * focal) / zCam,
          y: horizonY + (ry * focal * 0.78) / zCam,
          zCam
        };
      }

      // 1. Subtle atmospheric sky-to-horizon depth wash
      const skyGrad = pCtx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, `rgba(${accentRgb}, ${dark ? 0.16 : 0.09})`);
      skyGrad.addColorStop(0.30, `rgba(${accentRgb}, ${dark ? 0.04 : 0.02})`);
      skyGrad.addColorStop(1, `rgba(${inkRgb}, ${dark ? 0.08 : 0.035})`);
      pCtx.fillStyle = skyGrad;
      pCtx.fillRect(0, 0, W, H);

      pCtx.strokeStyle = `rgba(${accentRgb}, ${dark ? 0.24 : 0.16})`;
      pCtx.lineWidth = 0.6;
      pCtx.beginPath();
      pCtx.moveTo(0, horizonY + 0.6);
      pCtx.lineTo(W, horizonY + 0.6);
      pCtx.stroke();

      // 2. Scrolling 3D perspective ground grid (smooth horizon fade from 0 at ds = 20.5)
      pCtx.lineWidth = 0.55;
      const firstGridS = Math.floor(sEgo) - 2;
      for (let k = 0; k <= 22; k++) {
        const ds = firstGridS + k - sEgo;
        if (ds < -1.8 || ds > 20.5) continue;
        const gFade = clamp01((20.5 - ds) / 5.5);
        const pL = proj(ds, -7.2, 0);
        const pR = proj(ds, 7.2, 0);
        if (pL && pR) {
          pCtx.strokeStyle = `rgba(${inkRgb}, ${((dark ? 0.11 : 0.065) * gFade).toFixed(3)})`;
          pCtx.beginPath();
          pCtx.moveTo(pL.x, pL.y);
          pCtx.lineTo(pR.x, pR.y);
          pCtx.stroke();
        }
      }
      pCtx.strokeStyle = `rgba(${inkRgb}, ${dark ? 0.10 : 0.06})`;
      for (const gLat of [-6.4, -4.4, 4.4, 6.4]) {
        pCtx.beginPath();
        let started = false;
        for (let ds = -1.8; ds <= 20.0; ds += 1.4) {
          const pt = proj(ds, gLat, 0);
          if (!pt) continue;
          if (!started) { pCtx.moveTo(pt.x, pt.y); started = true; }
          else pCtx.lineTo(pt.x, pt.y);
        }
        pCtx.stroke();
      }

      // 3. Curving 3-Lane 3D Boulevard surface, curbs, and scrolling lane dashes
      const roadHalf = 2.40;
      const roadLeft = [], roadRight = [];
      for (let ds = -1.9; ds <= 20.5; ds += 0.85) {
        const pl = proj(ds, -roadHalf, 0);
        const pr = proj(ds, roadHalf, 0);
        if (pl && pr) {
          roadLeft.push(pl);
          roadRight.push(pr);
        }
      }
      drawPoly(
        roadLeft.concat(roadRight.slice().reverse()),
        `rgba(${inkRgb}, ${dark ? 0.17 : 0.085})`,
        null,
        0
      );

      pCtx.strokeStyle = `rgba(${inkRgb}, ${dark ? 0.42 : 0.28})`;
      pCtx.lineWidth = 0.9;
      for (const edge of [roadLeft, roadRight]) {
        pCtx.beginPath();
        edge.forEach((pt, idx) => (idx === 0 ? pCtx.moveTo(pt.x, pt.y) : pCtx.lineTo(pt.x, pt.y)));
        pCtx.stroke();
      }

      const dashStep = 1.6;
      const baseDashS = Math.floor(sEgo / dashStep) * dashStep - dashStep * 2;
      pCtx.lineWidth = 0.75;
      for (const dividerLat of [-0.80, 0.80]) {
        for (let m = 0; m < 16; m++) {
          const ds0 = baseDashS + m * dashStep - sEgo;
          const ds1 = ds0 + 0.78;
          if (ds1 < -1.8 || ds0 > 20.2) continue;
          const dFade = clamp01((20.2 - ds0) / 5.0);
          const p0 = proj(Math.max(-1.8, ds0), dividerLat, 0);
          const p1 = proj(Math.min(20.2, ds1), dividerLat, 0);
          if (p0 && p1) {
            pCtx.strokeStyle = `rgba(${inkRgb}, ${((dark ? 0.30 : 0.20) * dFade).toFixed(3)})`;
            pCtx.beginPath();
            pCtx.moveTo(p0.x, p0.y);
            pCtx.lineTo(p1.x, p1.y);
            pCtx.stroke();
          }
        }
      }

      // 4. Zero-Pop 360° Concentric 3D LiDAR Ground Rings + Rotating Scan Sweep
      const activeWaveRadii = [];
      for (const phaseOff of [0, 0.5]) {
        const prog = (phase * 0.65 + phaseOff) % 1;
        const rWave = 0.75 + prog * 7.6;
        activeWaveRadii.push(rWave);
        const bellFade = Math.sin(prog * Math.PI) * (1 - prog * 0.35);
        pCtx.beginPath();
        let started = false;
        for (let k = 0; k <= 28; k++) {
          const a = (TAU * k) / 28;
          const pt = proj(rWave * Math.cos(a), egoLat + rWave * Math.sin(a), 0.02);
          if (!pt) continue;
          if (!started) { pCtx.moveTo(pt.x, pt.y); started = true; }
          else pCtx.lineTo(pt.x, pt.y);
        }
        pCtx.strokeStyle = `rgba(${accentRgb}, ${(bellFade * (dark ? 0.54 : 0.42)).toFixed(3)})`;
        pCtx.lineWidth = 0.75;
        pCtx.stroke();
      }

      const beamAng = phase * 2.1;
      const fanPts = [proj(0, egoLat, 0.03)];
      for (let k = 0; k <= 6; k++) {
        const a = beamAng + (k / 6) * 0.48;
        const pt = proj(5.2 * Math.cos(a), egoLat + 5.2 * Math.sin(a), 0.03);
        if (pt) fanPts.push(pt);
      }
      if (fanPts[0] && fanPts.length > 2) {
        drawPoly(fanPts, `rgba(${safeRgb}, ${dark ? 0.15 : 0.11})`, null, 0);
      }

      // 5. Verified ProbStar 3D Safe Reachable Corridor & Timed Confidence Ellipses
      const tubeL = [], tubeR = [];
      for (let ds = 0.45; ds <= 10.4; ds += 0.52) {
        const cLat = lanePlanAt(sRelLead + ds);
        const halfW = 0.42 + ds * 0.017;
        const pl = proj(ds, cLat - halfW, 0.03);
        const pr = proj(ds, cLat + halfW, 0.03);
        if (pl && pr) {
          tubeL.push(pl);
          tubeR.push(pr);
        }
      }
      drawPoly(
        tubeL.concat(tubeR.slice().reverse()),
        `rgba(${safeRgb}, ${dark ? 0.25 : 0.19})`,
        null,
        0
      );
      pCtx.strokeStyle = `rgba(${safeRgb}, ${dark ? 0.90 : 0.80})`;
      pCtx.lineWidth = 1.05;
      for (const rail of [tubeL, tubeR]) {
        pCtx.beginPath();
        rail.forEach((pt, idx) => (idx === 0 ? pCtx.moveTo(pt.x, pt.y) : pCtx.lineTo(pt.x, pt.y)));
        pCtx.stroke();
      }
      // Scrolling timed ProbStar reachable-set ellipses flowing smoothly along the safe tube
      const ellOff = (sEgo * 0.55) % 2.3;
      for (let rDs = 1.3 + ellOff; rDs <= 9.9; rDs += 2.3) {
        const eFade = Math.sin(clamp01((rDs - 0.8) / 9.4) * Math.PI);
        const cLat = lanePlanAt(sRelLead + rDs);
        const halfW = 0.42 + rDs * 0.017;
        pCtx.beginPath();
        let started = false;
        for (let k = 0; k <= 18; k++) {
          const a = (TAU * k) / 18;
          const pt = proj(rDs + 0.42 * Math.cos(a), cLat + halfW * Math.sin(a), 0.04);
          if (!pt) continue;
          if (!started) { pCtx.moveTo(pt.x, pt.y); started = true; }
          else pCtx.lineTo(pt.x, pt.y);
        }
        pCtx.strokeStyle = `rgba(${safeRgb}, ${(eFade * (dark ? 0.72 : 0.60)).toFixed(3)})`;
        pCtx.lineWidth = 0.75;
        pCtx.stroke();
      }

      // 6. Depth-sorted 3D Objects: Procedural City Buildings, Streetlights, Traffic & Ego Car
      const sceneDrawables = [];

      function hash01(n) {
        const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
      }

      function draw3DBox(dsCenter, latCenter, halfLen, halfWid, zBase, zTop, fillRgb, fillAlpha, edgeRgb, edgeAlpha, lw) {
        if (edgeAlpha <= 0.004 && fillAlpha <= 0.004) return;
        const x0 = dsCenter - halfLen, x1 = dsCenter + halfLen;
        const yL = latCenter - halfWid, yR = latCenter + halfWid;
        const b00 = proj(x0, yL, zBase), b01 = proj(x0, yR, zBase);
        const b10 = proj(x1, yL, zBase), b11 = proj(x1, yR, zBase);
        const t00 = proj(x0, yL, zTop),  t01 = proj(x0, yR, zTop);
        const t10 = proj(x1, yL, zTop),  t11 = proj(x1, yR, zTop);
        if (!b00 || !b01 || !b10 || !b11 || !t00 || !t01 || !t10 || !t11) return;

        const fill = `rgba(${fillRgb}, ${fillAlpha.toFixed(3)})`;
        const stroke = `rgba(${edgeRgb}, ${edgeAlpha.toFixed(3)})`;

        if (latCenter < camLat - halfWid) {
          drawPoly([b01, b11, t11, t01], fill, stroke, lw);
        } else if (latCenter > camLat + halfWid) {
          drawPoly([b00, b10, t10, t00], fill, stroke, lw);
        }
        drawPoly([b00, b01, t01, t00], fill, stroke, lw);
        if (zTop < camZ) {
          drawPoly([t00, t01, t11, t10], `rgba(${fillRgb}, ${Math.min(1, fillAlpha * 1.25).toFixed(3)})`, stroke, lw);
        } else {
          pCtx.strokeStyle = stroke;
          pCtx.lineWidth = lw;
          pCtx.beginPath();
          pCtx.moveTo(t00.x, t00.y);
          pCtx.lineTo(t10.x, t10.y);
          pCtx.lineTo(t11.x, t11.y);
          pCtx.lineTo(t01.x, t01.y);
          pCtx.closePath();
          pCtx.stroke();
        }
      }

      // Procedural 3D city buildings + street poles along both sidewalks (fade from 0 at horizon)
      const slotStep = 2.35;
      const firstSlot = Math.floor((sEgo - 1.8) / slotStep);
      for (let m = 0; m <= 10; m++) {
        const slot = firstSlot + m;
        const dsSlot = slot * slotStep - sEgo;
        if (dsSlot < -1.6 || dsSlot > 20.6) continue;
        const distFade = clamp01((20.6 - dsSlot) / 5.6);
        if (distFade <= 0.005) continue;

        for (const side of [-1, 1]) {
          const seed = slot * 17 + (side > 0 ? 53 : 11);
          const hRand = hash01(seed);
          const wRand = hash01(seed + 7);
          const bHeight = 1.25 + hRand * 2.35;
          const bHalfW = 0.55 + wRand * 0.38;
          const bHalfL = 0.66;
          const bLat = side * (3.32 + bHalfW);
          const distToEgo = Math.hypot(dsSlot, bLat - egoLat);
          const scanned = activeWaveRadii.some((rw) => Math.abs(distToEgo - rw) < 1.15);

          sceneDrawables.push({
            depth: dsSlot,
            render() {
              const edgeCol = scanned ? accentRgb : inkRgb;
              const edgeAlpha = (scanned ? (dark ? 0.72 : 0.58) : (dark ? 0.30 : 0.21)) * distFade;
              const fillAlpha = (scanned ? 0.14 : (dark ? 0.08 : 0.055)) * distFade;
              draw3DBox(dsSlot, bLat, bHalfL, bHalfW, 0, bHeight, scanned ? accentRgb : inkRgb, fillAlpha, edgeCol, edgeAlpha, 0.68);

              const poleDs = dsSlot + 1.12;
              if (poleDs > -1.4 && poleDs < 19.8) {
                const pFade = clamp01((19.8 - poleDs) / 5.0);
                const poleLat = side * 2.72;
                const pBase = proj(poleDs, poleLat, 0);
                const pTop = proj(poleDs, poleLat, 1.05);
                const pArm = proj(poleDs, side * 2.35, 1.08);
                if (pBase && pTop && pArm && pFade > 0.01) {
                  pCtx.strokeStyle = `rgba(${inkRgb}, ${(0.28 * pFade).toFixed(3)})`;
                  pCtx.lineWidth = 0.65;
                  pCtx.beginPath();
                  pCtx.moveTo(pBase.x, pBase.y);
                  pCtx.lineTo(pTop.x, pTop.y);
                  pCtx.lineTo(pArm.x, pArm.y);
                  pCtx.stroke();

                  pCtx.fillStyle = `rgba(${safeRgb}, ${(0.55 * pFade).toFixed(3)})`;
                  pCtx.beginPath();
                  pCtx.arc(pArm.x, pArm.y, Math.max(0.5, 1.25 * pFade), 0, TAU);
                  pCtx.fill();
                }
              }
            }
          });
        }
      }

      function pushTrafficVehicle(dsV, latV, boxRgb, tracked) {
        if (dsV < -1.85 || dsV > 20.5) return;
        const fade = clamp01((20.5 - dsV) / 5.2);
        if (fade <= 0.005) return;

        sceneDrawables.push({
          depth: dsV,
          render() {
            const bodyRgb = dark ? '205, 214, 228' : '92, 102, 118';
            draw3DBox(dsV, latV, 0.52, 0.34, 0.04, 0.25, bodyRgb, 0.56 * fade, inkRgb, 0.56 * fade, 0.72);
            draw3DBox(dsV - 0.04, latV, 0.28, 0.27, 0.25, 0.43, bodyRgb, 0.44 * fade, inkRgb, 0.50 * fade, 0.65);
            draw3DBox(dsV, latV, 0.62, 0.42, 0.01, 0.50, boxRgb, 0.08 * fade, boxRgb, 0.86 * fade, 0.82);

            // Smoothly fade LiDAR tracking ray in and out as vehicle enters/exits sensor lock zone
            if (tracked && dsV > -0.6 && dsV < 11.5) {
              const rayAlpha = 0.74 * clamp01((dsV + 0.6) / 1.2) * clamp01((11.5 - dsV) / 3.0);
              const egoSensor = proj(-0.04, egoLat, 0.56);
              const targetPt = proj(dsV, latV, 0.28);
              if (egoSensor && targetPt && rayAlpha > 0.02) {
                pCtx.save();
                pCtx.setLineDash([2, 2]);
                pCtx.strokeStyle = `rgba(${boxRgb}, ${rayAlpha.toFixed(3)})`;
                pCtx.lineWidth = 0.8;
                pCtx.beginPath();
                pCtx.moveTo(egoSensor.x, egoSensor.y);
                pCtx.lineTo(targetPt.x, targetPt.y);
                pCtx.stroke();
                pCtx.restore();
              }
            }
          }
        });
      }

      for (const car of activeLeadCars) pushTrafficVehicle(car.ds, car.lat, warmRgb, true);
      for (const car of activeFarCars) pushTrafficVehicle(car.ds, car.lat, accentRgb, false);

      // Foreground 3D Ego Autonomous Vehicle
      sceneDrawables.push({
        depth: 0,
        render() {
          const yaw = Math.atan(corridorSlope) * 0.46;
          const cy = Math.cos(yaw), sy = Math.sin(yaw);
          function egoPt(lx, ly, lz) {
            return proj(lx * cy - ly * sy, egoLat + lx * sy + ly * cy, lz);
          }

          const L = 0.62, Wd = 0.38, H1 = 0.24, H2 = 0.45;
          const sh = [egoPt(-L, -Wd, 0.01), egoPt(-L, Wd, 0.01), egoPt(L, Wd, 0.01), egoPt(L, -Wd, 0.01)];
          if (sh.every(Boolean)) drawPoly(sh, 'rgba(0, 0, 0, 0.22)', null, 0);

          const topFill = dark ? '245, 248, 255' : '255, 255, 255';
          const rearFill = dark ? '200, 212, 232' : '226, 232, 242';
          const sideFill = dark ? '220, 230, 245' : '240, 244, 250';
          const glassRgb = dark ? '28, 48, 78' : '24, 46, 80';
          const stroke = `rgba(${inkRgb}, ${dark ? 0.85 : 0.78})`;

          const bRL = egoPt(-L, -Wd, 0.05), bRR = egoPt(-L, Wd, 0.05);
          const bFL = egoPt(L, -Wd, 0.05),  bFR = egoPt(L, Wd, 0.05);
          const mRL = egoPt(-L, -Wd, H1),   mRR = egoPt(-L, Wd, H1);
          const mFL = egoPt(L, -Wd, H1),    mFR = egoPt(L, Wd, H1);
          if (!bRL || !bRR || !bFL || !bFR || !mRL || !mRR || !mFL || !mFR) return;

          if (egoLat > camLat) drawPoly([bRL, bFL, mFL, mRL], `rgb(${sideFill})`, stroke, 0.85);
          else drawPoly([bRR, bFR, mFR, mRR], `rgb(${sideFill})`, stroke, 0.85);
          drawPoly([mRL, mRR, mFR, mFL], `rgb(${topFill})`, stroke, 0.85);
          drawPoly([bRL, bRR, mRR, mRL], `rgb(${rearFill})`, stroke, 0.85);

          const tlL = egoPt(-L - 0.01, -Wd * 0.72, 0.16);
          const tlR = egoPt(-L - 0.01, Wd * 0.72, 0.16);
          if (tlL && tlR) {
            pCtx.strokeStyle = dark ? 'rgba(248, 113, 113, 0.95)' : 'rgba(210, 45, 45, 0.88)';
            pCtx.lineWidth = 1.35;
            pCtx.beginPath();
            pCtx.moveTo(tlL.x, tlL.y);
            pCtx.lineTo(tlR.x, tlR.y);
            pCtx.stroke();
          }

          const cRL = egoPt(-0.34, -Wd * 0.82, H1), cRR = egoPt(-0.34, Wd * 0.82, H1);
          const cFL = egoPt(0.24, -Wd * 0.78, H1),  cFR = egoPt(0.24, Wd * 0.78, H1);
          const rRL = egoPt(-0.22, -Wd * 0.66, H2), rRR = egoPt(-0.22, Wd * 0.66, H2);
          const rFL = egoPt(0.12, -Wd * 0.64, H2),  rFR = egoPt(0.12, Wd * 0.64, H2);
          if (cRL && cRR && cFL && cFR && rRL && rRR && rFL && rFR) {
            if (egoLat > camLat) drawPoly([cRL, cFL, rFL, rRL], `rgba(${glassRgb}, 0.84)`, stroke, 0.75);
            else drawPoly([cRR, cFR, rFR, rRR], `rgba(${glassRgb}, 0.84)`, stroke, 0.75);
            drawPoly([rRL, rRR, rFR, rFL], `rgb(${topFill})`, stroke, 0.78);
            drawPoly([cRL, cRR, rRR, rRL], `rgba(${glassRgb}, 0.92)`, stroke, 0.78);
          }

          const puck = egoPt(-0.05, 0, H2 + 0.09);
          if (puck) {
            pCtx.fillStyle = `rgba(${safeRgb}, 0.30)`;
            pCtx.beginPath();
            pCtx.arc(puck.x, puck.y, 3.3, 0, TAU);
            pCtx.fill();

            pCtx.fillStyle = `rgba(${safeRgb}, 1)`;
            pCtx.beginPath();
            pCtx.arc(puck.x, puck.y, 1.75, 0, TAU);
            pCtx.fill();
          }
        }
      });

      sceneDrawables.sort((a, b) => b.depth - a.depth);
      for (const item of sceneDrawables) item.render();
    }

    function drawSymbol() {
      const logicalW = 84;
      const logicalH = 44;
      const dpr = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
      if (polyCanvas.width !== logicalW * dpr || polyCanvas.height !== logicalH * dpr) {
        polyCanvas.width = logicalW * dpr;
        polyCanvas.height = logicalH * dpr;
      }
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pCtx.clearRect(0, 0, logicalW, logicalH);

      const dark = root.dataset.theme === 'dark';
      const inkRgb = dark ? '240, 242, 248' : '24, 28, 36';
      const accentRgb = dark ? '138, 180, 248' : '22, 67, 126';
      const warmRgb = dark ? '240, 136, 90' : '180, 65, 24';
      const safeRgb = dark ? '52, 211, 153' : '16, 132, 88';

      drawAvWorld(inkRgb, accentRgb, warmRgb, safeRgb, dark);
    }

    function tickSymbol(now) {
      if (!lastTs || now - lastTs >= 30) {
        phase += Math.min(65, lastTs ? now - lastTs : 0) * 0.00072;
        lastTs = now;
        drawSymbol();
      }
      rafId = window.requestAnimationFrame(tickSymbol);
    }

    function refreshSymbol() {
      window.cancelAnimationFrame(rafId);
      lastTs = 0;
      if (!polyCanvas.offsetWidth) return;
      drawSymbol();
      rafId = window.requestAnimationFrame(tickSymbol);
    }

    document.addEventListener('visibilitychange', refreshSymbol);
    new ResizeObserver(refreshSymbol).observe(monoLink);
    new MutationObserver(refreshSymbol).observe(root, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
    refreshSymbol();
  }

  // 6b. Top-Right Collapse / Show-All Controls for News & Publications + Category Folding
  const CHEVRON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  const sectionExpanders = new Map();

  function markLastVisible(items) {
    items.forEach((el) => el.classList.remove('is-last-visible'));
    for (let i = items.length - 1; i >= 0; i--) {
      if (!items[i].hidden) {
        items[i].classList.add('is-last-visible');
        break;
      }
    }
  }

  function formatGroupCount(vis, total, unit) {
    const noun = total === 1 ? unit : `${unit}s`;
    return vis < total ? `${vis} of ${total} ${noun}` : `${total} ${noun}`;
  }

  // Individual publication category header fold/unfold
  document.querySelectorAll('.pub-group').forEach((grp) => {
    const bar = grp.querySelector('.pub-cat-bar');
    const lis = Array.from(grp.querySelectorAll('ol.bibliography > li'));
    const countEl = grp.querySelector('.pub-cat-count');
    const unit = grp.dataset.pubUnit || 'paper';
    if (countEl) {
      countEl.hidden = lis.length === 0;
      countEl.textContent = formatGroupCount(lis.length, lis.length, unit);
    }
    markLastVisible(lis);
    if (bar && bar.tagName === 'BUTTON') {
      bar.addEventListener('click', () => {
        const folded = grp.classList.toggle('is-folded');
        bar.setAttribute('aria-expanded', String(!folded));
        scheduleScrollUpdate();
      });
    }
  });

  // News top-right collapse / show-all
  document.querySelectorAll('[data-collapsible="news"]').forEach((sec) => {
    const items = Array.from(sec.querySelectorAll('.news-entry'));
    const limit = Math.max(1, Number(sec.dataset.collapseLimit) || 4);
    const pillBtn = sec.querySelector('.collapse-pill-btn[data-collapse-toggle="news"]');
    let expanded = sec.dataset.collapseDefault === 'all';

    if (items.length <= limit) {
      markLastVisible(items);
      return;
    }

    function applyNewsState() {
      items.forEach((item, idx) => {
        item.hidden = !expanded && idx >= limit;
      });
      markLastVisible(items);
      if (pillBtn) {
        pillBtn.hidden = false;
        pillBtn.setAttribute('aria-expanded', String(expanded));
        pillBtn.innerHTML = expanded
          ? `Show less ${CHEVRON_SVG}`
          : `Show all (${items.length}) ${CHEVRON_SVG}`;
      }
      scheduleScrollUpdate();
    }

    if (pillBtn) {
      pillBtn.addEventListener('click', () => {
        expanded = !expanded;
        applyNewsState();
      });
    }
    sectionExpanders.set(sec, () => {
      if (!expanded) {
        expanded = true;
        applyNewsState();
      }
    });
    applyNewsState();
  });

  // Publications top-right collapse / show-all
  document.querySelectorAll('[data-collapsible="publications"]').forEach((sec) => {
    const groups = Array.from(sec.querySelectorAll('.pub-group'));
    const limit = Math.max(1, Number(sec.dataset.collapseLimit) || 2);
    const pillBtn = sec.querySelector('.collapse-pill-btn[data-collapse-toggle="publications"]');
    let expanded = sec.dataset.collapseDefault === 'all';

    const totalPapers = groups.reduce(
      (sum, g) => sum + g.querySelectorAll('ol.bibliography > li').length,
      0
    );
    const collapsedPapers = groups.reduce(
      (sum, g) => sum + Math.min(limit, g.querySelectorAll('ol.bibliography > li').length),
      0
    );

    function applyPubsState() {
      groups.forEach((grp) => {
        const lis = Array.from(grp.querySelectorAll('ol.bibliography > li'));
        const countEl = grp.querySelector('.pub-cat-count');
        const catBar = grp.querySelector('.pub-cat-bar');
        const unit = grp.dataset.pubUnit || 'paper';
        if (expanded) {
          grp.classList.remove('is-folded');
          if (catBar) catBar.setAttribute('aria-expanded', 'true');
        }
        lis.forEach((li, idx) => {
          li.hidden = !expanded && idx >= limit;
        });
        markLastVisible(lis);
        if (countEl) {
          const vis = lis.filter((li) => !li.hidden).length;
          countEl.hidden = lis.length === 0;
          countEl.textContent = formatGroupCount(vis, lis.length, unit);
        }
      });

      if (totalPapers > collapsedPapers && pillBtn) {
        pillBtn.hidden = false;
        pillBtn.setAttribute('aria-expanded', String(expanded));
        pillBtn.innerHTML = expanded
          ? `Show less ${CHEVRON_SVG}`
          : `Show all (${totalPapers}) ${CHEVRON_SVG}`;
      }
      scheduleScrollUpdate();
    }

    if (pillBtn) {
      pillBtn.addEventListener('click', () => {
        expanded = !expanded;
        applyPubsState();
      });
    }
    sectionExpanders.set(sec, () => {
      let changed = !expanded;
      expanded = true;
      groups.forEach((grp) => {
        if (grp.classList.contains('is-folded')) {
          grp.classList.remove('is-folded');
          changed = true;
        }
      });
      if (changed) applyPubsState();
    });
    applyPubsState();
  });

  // 7. Instant Frosted-Glass Spotlight Search (Menu button + ⌘K / Ctrl+K / '/')
  const searchDialog = document.getElementById('site-search-dialog');
  const searchInput = document.getElementById('site-search-input');
  const searchResults = document.getElementById('site-search-results');
  const searchCount = document.getElementById('site-search-count');
  const openSearchBtn = document.getElementById('open-search-btn');
  const openSearchMobileBtn = document.getElementById('open-search-mobile-btn');
  const closeSearchBtn = document.getElementById('close-search-btn');

  if (searchDialog && searchInput && searchResults) {
    let searchIndex = [];
    let filteredItems = [];
    let selectedIdx = 0;

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, (ch) => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
      ));
    }

    function highlightMatch(text, tokens) {
      let safe = escapeHtml(text);
      if (!tokens.length) return safe;
      const pattern = tokens
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .filter(Boolean)
        .join('|');
      if (!pattern) return safe;
      return safe.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
    }

    function expandSearchAliases(str) {
      let lower = str.toLowerCase();
      if (lower.includes('university of florida')) lower += ' uf ufl gainesville';
      if (lower.includes('nebraska–lincoln') || lower.includes('nebraska-lincoln')) lower += ' unl lincoln';
      if (lower.includes('nebraska at kearney')) lower += ' unk kearney';
      if (lower.includes('computer & information science & engineering')) lower += ' cise';
      return lower;
    }

    function buildSearchIndex() {
      if (searchIndex.length) return;

      // Traverse page entries in exact top-to-bottom DOM order:
      // About -> News -> Publications -> Open-Source Tools -> Education -> Service
      const selector = [
        '#about .biography',
        '.news-entry',
        '.wrs-pub',
        '.project-row',
        '.edu-row',
        '.service-row'
      ].join(', ');

      document.querySelectorAll(selector).forEach((el) => {
        if (el.matches('#about .biography')) {
          const bioText = el.textContent.replace(/\s+/g, ' ').trim();
          searchIndex.push({
            kind: 'About',
            title: 'Yuntao Li — Ph.D. Student at University of Florida (UF · CISE · V2LA Lab)',
            sub: 'Formal Methods, Reachability Analysis, Runtime Verification, Robotics & Autonomy',
            haystack: expandSearchAliases(`${bioText} about bio profile v2la toyota`),
            element: el
          });
        } else if (el.matches('.news-entry')) {
          const date = el.querySelector('.news-date-badge')?.textContent.trim() || '';
          const body = el.querySelector('span')?.textContent.trim() || '';
          if (body) {
            searchIndex.push({
              kind: `News · ${date}`,
              title: body,
              sub: 'Recent News',
              haystack: expandSearchAliases(`${date} ${body} news`),
              element: el
            });
          }
        } else if (el.matches('.wrs-pub')) {
          const title = el.querySelector('.papertitle')?.textContent.trim() || '';
          const badges = Array.from(el.querySelectorAll('.s-badge, .venue-badge'))
            .map((b) => b.textContent.trim())
            .join(' · ');
          const badgePrimary = el.querySelector('.s-badge')?.textContent.trim() || '';
          const authors = el.querySelector('.publication-authors')?.textContent.trim() || '';
          const venue = el.querySelector('.wrs-pub__venue')?.textContent.trim() || '';
          const summary = el.querySelector('.wrs-pub__summary')?.textContent.trim() || '';
          if (title) {
            searchIndex.push({
              kind: badgePrimary || 'Paper',
              title,
              sub: summary || `${authors} — ${venue}`,
              haystack: expandSearchAliases(`${title} ${badges} ${authors} ${venue} ${summary} publication paper`),
              element: el
            });
          }
        } else if (el.matches('.project-row')) {
          const name = el.querySelector('.project-row__name')?.textContent.trim() || '';
          const role = el.querySelector('.project-row__role')?.textContent.trim() || '';
          const desc = el.querySelector('.project-row__desc')?.textContent.trim() || '';
          if (name) {
            searchIndex.push({
              kind: 'Tool',
              title: `${name} (${role})`,
              sub: desc,
              haystack: expandSearchAliases(`${name} ${role} ${desc} tool software open-source`),
              element: el
            });
          }
        } else if (el.matches('.edu-row')) {
          const date = el.querySelector('.edu-date')?.textContent.trim() || '';
          const title = el.querySelector('.edu-title')?.textContent.trim() || '';
          const meta = el.querySelector('.edu-meta')?.textContent.trim() || '';
          if (title) {
            searchIndex.push({
              kind: `Education · ${date}`,
              title,
              sub: meta,
              haystack: expandSearchAliases(`${date} ${title} ${meta} education degree phd ph.d. bs b.s.`),
              element: el
            });
          }
        } else if (el.matches('.service-row')) {
          const role = el.querySelector('dt')?.textContent.trim() || '';
          const detail = el.querySelector('dd')?.textContent.replace(/\s+/g, ' ').trim() || '';
          if (role) {
            searchIndex.push({
              kind: 'Service',
              title: role,
              sub: detail,
              haystack: expandSearchAliases(`${role} ${detail} service teaching mentoring`),
              element: el
            });
          }
        }
      });

      const cvHref = document.querySelector('a[href$="CV_YuntaoLi.pdf"]')?.getAttribute('href') || '/files/CV_YuntaoLi.pdf';
      searchIndex.push(
        {
          kind: 'PDF',
          title: 'Open Curriculum Vitae (CV)',
          sub: 'View or download CV_YuntaoLi.pdf',
          haystack: 'cv curriculum vitae resume pdf download',
          href: cvHref
        },
        {
          kind: 'Action',
          title: 'Copy Email Address (yli17@ufl.edu)',
          sub: 'Copy yli17@ufl.edu to clipboard',
          haystack: 'email contact mail yli17@ufl.edu copy',
          action: () => triggerEmailCopy('yli17@ufl.edu')
        }
      );
    }

    function activateSearchItem(item) {
      if (!item) return;
      searchDialog.close();
      if (item.action) {
        item.action();
      } else if (item.href) {
        window.location.href = item.href;
      } else if (item.element) {
        const collapsibleSec = item.element.closest('[data-collapsible]');
        if (collapsibleSec && sectionExpanders.has(collapsibleSec)) {
          sectionExpanders.get(collapsibleSec)();
        }
        const foldedGrp = item.element.closest('.pub-group.is-folded');
        if (foldedGrp) {
          foldedGrp.classList.remove('is-folded');
          foldedGrp.querySelector('.pub-cat-bar')?.setAttribute('aria-expanded', 'true');
        }
        item.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        item.element.classList.remove('search-flash');
        void item.element.offsetWidth;
        item.element.classList.add('search-flash');
      }
    }

    function renderSearchResults() {
      buildSearchIndex();
      const rawQuery = searchInput.value.trim().toLowerCase();
      const tokens = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];

      filteredItems = tokens.length
        ? searchIndex.filter((item) => tokens.every((tok) => item.haystack.includes(tok)))
        : searchIndex.slice();

      if (selectedIdx >= filteredItems.length) selectedIdx = 0;
      if (searchCount) {
        searchCount.textContent = tokens.length
          ? `${filteredItems.length} result${filteredItems.length === 1 ? '' : 's'}`
          : 'Page order · type to filter';
      }

      if (!filteredItems.length) {
        searchResults.innerHTML = '<li class="search-empty">No matching papers, tools, or items found.</li>';
        return;
      }

      searchResults.innerHTML = filteredItems
        .map((item, idx) => `
          <li class="search-item${idx === selectedIdx ? ' is-selected' : ''}" role="option" data-idx="${idx}">
            <div class="search-item__main">
              <div class="search-item__title">${highlightMatch(item.title, tokens)}</div>
              <div class="search-item__sub">${highlightMatch(item.sub, tokens)}</div>
            </div>
            <span class="search-item__kind">${escapeHtml(item.kind)}</span>
          </li>
        `)
        .join('');
    }

    function openSearch() {
      closeMobileMenu();
      buildSearchIndex();
      if (!searchDialog.open) {
        searchInput.value = '';
        selectedIdx = 0;
        renderSearchResults();
        searchDialog.showModal();
      }
      searchInput.focus();
    }

    if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);
    if (openSearchMobileBtn) openSearchMobileBtn.addEventListener('click', openSearch);
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', () => searchDialog.close());
    searchDialog.addEventListener('click', (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });

    searchInput.addEventListener('input', () => {
      selectedIdx = 0;
      renderSearchResults();
    });

    searchResults.addEventListener('click', (e) => {
      const li = e.target.closest('.search-item');
      if (!li) return;
      const idx = Number(li.getAttribute('data-idx'));
      activateSearchItem(filteredItems[idx]);
    });

    window.addEventListener('keydown', (e) => {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      const isSlash = e.key === '/' && !searchDialog.open && !e.target.closest('input, textarea, [contenteditable]');
      if (isCmdK || isSlash) {
        e.preventDefault();
        if (searchDialog.open && isCmdK) searchDialog.close();
        else openSearch();
        return;
      }
      if (!searchDialog.open || !filteredItems.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % filteredItems.length;
        renderSearchResults();
        searchResults.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + filteredItems.length) % filteredItems.length;
        renderSearchResults();
        searchResults.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        activateSearchItem(filteredItems[selectedIdx]);
      }
    });
  }

  // 8. Draw-without-replacement footer landscape & caption on each refresh
  const footerImg = document.getElementById('footer-landscape-img');
  const footerMotto = document.getElementById('footer-motto');
  if (footerImg) {
    const base = footerImg.getAttribute('data-base') || '';
    const landscapes = [
      { src: `${base}/images/footer/ocean-horizon.webp`, pos: 'center 24%' },
      { src: `${base}/images/footer/coast-horizon.webp`, pos: 'center 20%' },
      { src: `${base}/images/footer/dunes-horizon.webp`, pos: 'center 60%' },
      { src: `${base}/images/footer/horizon.webp`, pos: 'center 50%' }
    ];
    const storageKey = 'yl-footer-landscapes-v1';
    let seen = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(parsed)) seen = parsed;
    } catch (e) {}

    let choices = landscapes.filter((item) => !seen.includes(item.src));
    if (!choices.length) {
      const last = seen[seen.length - 1];
      choices = landscapes.filter((item) => item.src !== last || landscapes.length === 1);
      seen = [];
    }
    const pick = choices[Math.floor(Math.random() * choices.length)];
    seen.push(pick.src);
    try {
      localStorage.setItem(storageKey, JSON.stringify(seen));
    } catch (e) {}

    footerImg.src = pick.src;
    footerImg.style.objectPosition = pick.pos;
  }

  if (footerMotto) {
    const mottos = [
      'Rigorous guarantees for systems that act in an uncertain world.',
      'Bridging formal reachability and real-time autonomous safety.',
      'Provable safety, calibrated uncertainty, trustworthy autonomy.',
      'From mathematical specifications to closed-loop assurance.'
    ];
    const mottoKey = 'yl-footer-motto-last-v1';
    let prev = '';
    try {
      prev = localStorage.getItem(mottoKey) || '';
    } catch (e) {}
    const pool = mottos.filter((m) => m !== prev);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    footerMotto.textContent = chosen;
    try {
      localStorage.setItem(mottoKey, chosen);
    } catch (e) {}
  }
})();
