/* Crystallography Simulators — small shared UI helpers (no dependencies apart from THREE for textSprite) */
(function () {
  'use strict';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Keep the filled part of a .range slider in step with its value
  function paintRange(el) {
    var min = parseFloat(el.min || 0), max = parseFloat(el.max || 100), v = parseFloat(el.value);
    el.style.setProperty('--pct', (max > min ? (v - min) / (max - min) * 100 : 0) + '%');
  }
  function initRanges(root) {
    (root || document).querySelectorAll('input[type=range].range').forEach(function (el) {
      paintRange(el);
      el.addEventListener('input', function () { paintRange(el); });
    });
  }

  // Integer stepper: <div class="stepper" data-name data-min data-max data-value> → [−] [ n ] [+]
  function stepper(root, onChange) {
    var min = parseInt(root.dataset.min, 10), max = parseInt(root.dataset.max, 10);
    var value = parseInt(root.dataset.value, 10);
    var name = root.dataset.name;
    root.innerHTML = '<span class="stepper-name">' + name + '</span>' +
      '<div class="stepper-ctl"><button type="button" aria-label="Decrease ' + name + '">−</button>' +
      '<span class="stepper-val" role="spinbutton" tabindex="0" aria-label="Miller index ' + name + '"></span>' +
      '<button type="button" aria-label="Increase ' + name + '">+</button></div>';
    var btns = root.querySelectorAll('button'), dec = btns[0], inc = btns[1], out = root.querySelector('.stepper-val');
    out.setAttribute('aria-valuemin', min); out.setAttribute('aria-valuemax', max);
    function set(v, fire) {
      v = Math.max(min, Math.min(max, v));
      var changed = v !== value; value = v;
      out.textContent = v < 0 ? '−' + Math.abs(v) : String(v);
      out.setAttribute('aria-valuenow', v);
      dec.disabled = v <= min; inc.disabled = v >= max;
      if (changed && fire) onChange(v);
    }
    dec.addEventListener('click', function () { set(value - 1, true); });
    inc.addEventListener('click', function () { set(value + 1, true); });
    out.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowUp' || k === 'ArrowRight' || k === '+' || k === '=') { set(value + 1, true); e.preventDefault(); }
      else if (k === 'ArrowDown' || k === 'ArrowLeft' || k === '-') { set(value - 1, true); e.preventDefault(); }
      else if (k === 'Home') { set(min, true); e.preventDefault(); }
      else if (k === 'End') { set(max, true); e.preventDefault(); }
      else if (k === '0') { set(0, true); e.preventDefault(); }
    });
    out.addEventListener('wheel', function (e) { e.preventDefault(); set(value + (e.deltaY < 0 ? 1 : -1), true); }, { passive: false });
    set(value, false);
    return { get: function () { return value; }, set: function (v) { set(v, false); } };
  }

  // Viewport behaviour: grab cursor, a faint hint that fades 400 ms after the first interaction,
  // and a slow idle drift that stops for good the moment the user takes control (in any viewport).
  // The drift is a slow sway of a few degrees about the opening view, so the composition stays put.
  var taken = false, drifting = [], t0 = 0;
  var SWAY_DEG = 5, SWAY_PERIOD = 16000;
  function sway(now) {
    if (taken) return;
    if (!t0) t0 = now;
    var ang = SWAY_DEG * Math.PI / 180 * Math.sin((now - t0) / SWAY_PERIOD * Math.PI * 2);
    drifting.forEach(function (d) {
      var off = d.base.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), ang);
      d.c.object.position.copy(d.c.target).add(off);
      d.c.update();
    });
    requestAnimationFrame(sway);
  }
  function takeControl() {
    if (taken) return; taken = true;
    setTimeout(function () { document.querySelectorAll('.vp-hint').forEach(function (h) { h.classList.add('gone'); }); }, 400);
  }
  function viewport(vp, driftControls) {
    (driftControls || []).forEach(function (c) {
      if (reduceMotion) return;
      drifting.push({ c: c, base: c.object.position.clone().sub(c.target) });
      if (drifting.length === 1) requestAnimationFrame(sway);
    });
    vp.addEventListener('pointerdown', function () { vp.classList.add('dragging'); });
    window.addEventListener('pointerup', function () { vp.classList.remove('dragging'); });
    // Any interaction anywhere (view, sliders, buttons, keys) ends the idle sway for good;
    // capture phase, so it runs before OrbitControls moves the camera
    if (!viewport.bound) {
      viewport.bound = true;
      ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(function (ev) {
        window.addEventListener(ev, takeControl, { capture: true, passive: true });
      });
    }
  }

  // Text-only sprite label: clean type with a soft dark shadow, no pill. Needs THREE.
  // A "~" before a character draws a crystallographic bar over it, e.g. "G(~110)".
  function textSprite(text, opts) {
    opts = opts || {};
    var color = opts.color || '#ebe8e0', weight = opts.weight || 500;
    var family = opts.family || '"Inter", "Helvetica Neue", system-ui, sans-serif';
    var font = (opts.italic ? 'italic ' : '') + weight + ' 64px ' + family;
    var runs = [];
    for (var i = 0; i < text.length; i++) {
      if (text[i] === '~' && i + 1 < text.length) { runs.push({ t: text[i + 1], bar: true }); i++; }
      else runs.push({ t: text[i], bar: false });
    }
    var c = document.createElement('canvas'), ctx = c.getContext('2d');
    ctx.font = font;
    var widths = runs.map(function (r) { return ctx.measureText(r.t).width; });
    var tw = widths.reduce(function (a, b) { return a + b; }, 0), pad = 20;
    var W = Math.ceil(tw) + pad * 2, H = 64 + pad * 2;
    c.width = W; c.height = H;
    ctx.font = font; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = 4;
    function pass() {
      var x = pad;
      runs.forEach(function (r, k) {
        ctx.fillText(r.t, x, H / 2 + 2);
        if (r.bar) { ctx.beginPath(); ctx.moveTo(x + 4, H / 2 - 30); ctx.lineTo(x + widths[k] - 4, H / 2 - 30); ctx.stroke(); }
        x += widths[k];
      });
    }
    ctx.shadowColor = 'rgba(8, 9, 12, .9)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 1;
    pass();
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
    pass();
    var tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, transparent: true, fog: false }));
    // userData.px: on-screen cap height in CSS px; aspect and box let pages size the sprite for any camera
    s.userData.label = { px: opts.px || 14, aspect: W / H, box: H / 64 };
    s.renderOrder = 999;
    return s;
  }

  // Phone portrait: a handle at the top of the control sheet folds it away to give the 3D view the whole screen
  function sheetGrip() {
    var panel = document.querySelector('.panel');
    if (!panel || panel.querySelector('.sheet-grip')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sheet-grip'; b.setAttribute('aria-expanded', 'true');
    var label = document.createElement('span'); label.textContent = 'Hide controls'; b.appendChild(label);
    b.addEventListener('click', function () {
      var min = document.body.classList.toggle('sheet-min');
      b.setAttribute('aria-expanded', String(!min));
      label.textContent = min ? 'Show controls' : 'Hide controls';
    });
    panel.insertBefore(b, panel.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sheetGrip); else sheetGrip();

  window.UI = { initRanges: initRanges, paintRange: paintRange, stepper: stepper, viewport: viewport, takeControl: takeControl, textSprite: textSprite, reduceMotion: reduceMotion };
})();
