// Hooded Seer skin for DeepSeek Harness: client side.
// Palette over DSH's --dsw-* tokens, an animated backdrop of an original
// hooded figure, and an optional ambient sound with an on/off chip.
// Plugin wiring follows the pattern used by dsh-eva-skins (MIT).
window.__ModuleLoader__.load({
  id: "dsh-hooded-seer",
  factory: (require) => {
    var module = { exports: {} };
    var React = require("react");
    var h = React.createElement;

    var ON_KEY = "hooded-seer-on";

    var CSS = [
      'html[data-hooded-seer="on"] body{',
      '  --dsw-alias-bg-base:#0a0d18;',
      '  --dsw-alias-bg-document-preview:#0a0d18;',
      '  --dsw-alias-bg-document-selection:rgba(201,165,74,.22);',
      '  --dsw-alias-bg-layer-1:#10152a;',
      '  --dsw-alias-bg-layer-2:#151b33;',
      '  --dsw-alias-bg-layer-3:#1a2140;',
      '  --dsw-alias-bg-overlay:#1a2140;',
      '  --dsw-alias-bg-module-platform:#1a2140;',
      '  --dsw-alias-bg-multi-select:#1a2140;',
      '  --dsw-alias-bg-mask-drop:#151b33c4;',
      '  --dsw-alias-bg-skeleton:#c9a54a14;',
      '  --dsw-alias-border-l1:rgba(127,168,232,.12);',
      '  --dsw-alias-border-l2:rgba(127,168,232,.22);',
      '  --dsw-alias-border-l2-darkmode-thin:rgba(127,168,232,.12);',
      '  --dsw-alias-border-l3:rgba(201,165,74,.40);',
      '  --dsw-alias-border-l4:rgba(201,165,74,.58);',
      '  --dsw-alias-brand-primary:#c9a54a;',
      '  --dsw-alias-brand-primary-invert:#0a0d18;',
      '  --dsw-alias-brand-text:#f4ead0;',
      '  --dsw-alias-button-primary-fill:#c9a54a;',
      '  --dsw-alias-button-primary-hover:#d8b35a;',
      '  --dsw-alias-button-primary-dimmed:#c9a54a66;',
      '  --dsw-alias-label-primary:#e8e6f0;',
      '  --dsw-alias-label-secondary:#b9bcd4;',
      '  --dsw-alias-label-tertiary:#9095b5;',
      '  --dsw-alias-label-caption:#9095b5;',
      '  --dsw-alias-label-dimmed:#6b7096;',
      '  --dsw-alias-link:#9cc6ff;',
      '  --dsw-alias-hover:rgba(127,168,232,.08);',
      '  --dsw-alias-hover-solid:#151b33;',
      '  --dsw-alias-input-bg:#10152a;',
      '  --dsw-alias-input-border:rgba(201,165,74,.35);',
      '  --dsw-alias-menu-surface-fill:#151b33;',
      '  --dsw-alias-tooltip-bg:#1a2140;',
      '  --dsw-alias-toast-bg:#1a2140;',
      '  --dsw-alias-toast-label:#e8e6f0;',
      '  --dsw-alias-markdown-code-block:#0d1224;',
      '  --dsw-alias-markdown-code-block-banner:#151b33;',
      '  --dsw-alias-markdown-inline-code:#1a2140;',
      '  --dsw-alias-scrollbar-thumb:#2a3566;',
      '  --dsw-alias-scrollbar-thumb-hover:#3a4a8a;',
      '  --dsw-alias-state-error-primary:#d9706c;',
      '  --dsw-alias-state-success-primary:#7fb89a;',
      '  --dsw-alias-state-warn-primary:#d8a24f;',
      '  --dsw-alias-code-diff-added:#5f9e7a;',
      '  --dsw-alias-code-diff-deleted:#c0504d;',
      '  --dsw-specific-bubble:#16204a;',
      '  --dsw-specific-bubble-highlight:#1d2a5c;',
      '}',
      /* the backdrop sits above the shell but lets every click through; screen
         blending keeps the dark cloak from hiding text and lets the glow show */
      '.hs-art{position:fixed;inset:0;pointer-events:none;z-index:2147483000;',
      '  mix-blend-mode:screen;opacity:.85;}',
      '.hs-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}',
      'html:not([data-hooded-seer="on"]) .hs-art{display:none;}',
      '.hs-chip{display:inline-flex;align-items:center;gap:4px;height:26px;padding:0 10px;',
      '  border-radius:13px;border:1px solid rgba(201,165,74,.45);background:#10152a;',
      '  color:#e3c271;font-size:12px;cursor:pointer;}',
      '.hs-chip[aria-pressed="false"]{color:#9095b5;border-color:rgba(127,168,232,.22);}'
    ].join('\n');

    function read(key, fallback) {
      try { var v = localStorage.getItem(key); return v === null ? fallback : v === "1"; }
      catch (e) { return fallback; }
    }
    function write(key, on) {
      try { localStorage.setItem(key, on ? "1" : "0"); } catch (e) {}
    }
    function applyOn(on) {
      document.documentElement.setAttribute("data-hooded-seer", on ? "on" : "off");
    }

    /* ---------- ambient sound: a low hum and distant chimes, made live ---------- */
    var audio = null;

    function noteHz(name) {
      var m = /^([A-G])(#?)(\d)$/.exec(name);
      var steps = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[m[1]] + (m[2] ? 1 : 0);
      return 440 * Math.pow(2, (steps + (Number(m[3]) - 4) * 12) / 12);
    }

    function startSound() {
      if (audio) return;
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ac = new Ctx();
      var master = ac.createGain();
      master.gain.value = 0;
      master.gain.linearRampToValueAtTime(0.5, ac.currentTime + 3);
      master.connect(ac.destination);

      /* brown noise through a slowly breathing low-pass filter */
      var len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0), last = 0;
      for (var i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
      var noise = ac.createBufferSource(); noise.buffer = buf; noise.loop = true;
      var lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 300;
      var lfo = ac.createOscillator(); lfo.frequency.value = 1 / 16;
      var lfoAmt = ac.createGain(); lfoAmt.gain.value = 80; lfo.connect(lfoAmt).connect(lp.frequency);
      var ng = ac.createGain(); ng.gain.value = 0.14;
      noise.connect(lp).connect(ng).connect(master);

      /* D and A drone with a slow swell */
      var drone = ac.createGain(); drone.gain.value = 0.1;
      var trem = ac.createOscillator(); trem.frequency.value = 0.08;
      var tremAmt = ac.createGain(); tremAmt.gain.value = 0.035; trem.connect(tremAmt).connect(drone.gain);
      ["D2", "A2"].forEach(function (n) {
        var o = ac.createOscillator(); o.type = "sine"; o.frequency.value = noteHz(n); o.connect(drone); o.start();
      });
      drone.connect(master);

      noise.start(); lfo.start(); trem.start();

      /* a far-off chime about every twenty seconds */
      var chimes = ["D5", "F5", "A5", "C6"];
      function chime() {
        var t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner();
        o.type = "sine"; o.frequency.value = noteHz(chimes[Math.floor(Math.random() * chimes.length)]);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 3);
        p.pan.value = Math.random() * 0.8 - 0.4;
        o.connect(g).connect(p).connect(master); o.start(t); o.stop(t + 3.1);
      }
      var timer = setInterval(function () { if (Math.random() < 0.25) chime(); }, 5000);

      audio = { ac: ac, master: master, timer: timer };
    }

    function stopSound() {
      if (!audio) return;
      var a = audio; audio = null;
      clearInterval(a.timer);
      a.master.gain.linearRampToValueAtTime(0, a.ac.currentTime + 1);
      setTimeout(function () { a.ac.close(); }, 1200);
    }

    /* ---------- the chip beside the message box ---------- */
    function SoundChip() {
      var s = React.useState(false), on = s[0], setOn = s[1];
      function toggle() {
        var next = !on; setOn(next);
        if (next) startSound(); else stopSound();
      }
      return h("button", {
        type: "button", className: "hs-chip", "aria-pressed": on ? "true" : "false",
        title: on ? "Hooded Seer: sound on" : "Hooded Seer: sound off", onClick: toggle
      }, on ? "\u25C9 Seer" : "\u25CB Seer");
    }

    var name = "dsh-hooded-seer";
    var inject = ["slots"];

    function apply(ctx) {
      applyOn(read(ON_KEY, true));

      ctx.effect(function () {
        var el = document.createElement("style");
        el.setAttribute("data-hooded-seer-skin", "");
        el.textContent = CSS;
        document.head.append(el);
        return function () { el.remove(); };
      });

      ctx.effect(function () {
        var art = document.createElement("div");
        art.className = "hs-art";
        art.setAttribute("aria-hidden", "true");
        var img = document.createElement("img");
        img.alt = ""; img.src = "/hooded-seer/scene.svg";
        art.append(img);
        document.body.append(art);
        return function () { art.remove(); };
      });

      /* Ctrl+Alt+H turns the skin on and off */
      ctx.effect(function () {
        function onKey(e) {
          if (e.ctrlKey && e.altKey && (e.key === "h" || e.key === "H")) {
            e.preventDefault();
            var next = document.documentElement.getAttribute("data-hooded-seer") !== "on";
            applyOn(next); write(ON_KEY, next);
          }
        }
        window.addEventListener("keydown", onKey);
        return function () { window.removeEventListener("keydown", onKey); stopSound(); };
      });

      if (ctx.slots && typeof ctx.slots.inject === "function") {
        ctx.slots.inject("conversation.input.left", function () {
          return ctx.slots.register(
            { name: "conversation.input.left", id: "hooded-seer-sound-chip", order: 7 },
            SoundChip
          );
        });
      }
    }

    module.exports.name = name;
    module.exports.inject = inject;
    module.exports.apply = apply;
    return module.exports;
  }
});
