// The Hooded Seer: an original faceless figure in a star-flecked cloak,
// holding a glowing orb, half-lost in slow fog. Pure vector, slow motion only.

export type Palette = { sky0: string; sky1: string; sky2: string; fog: string; moon: boolean }

export const PALETTES = {
  night: { sky0: '#18224a', sky1: '#0d1228', sky2: '#05070f', fog: '#2b3768', moon: true },
  dusk: { sky0: '#3d2a55', sky1: '#1f1a3c', sky2: '#0a0a1c', fog: '#5a3b66', moon: false },
  predawn: { sky0: '#1f3d52', sky1: '#12212f', sky2: '#070d16', fog: '#3a5c6c', moon: false },
  day: { sky0: '#2c3862', sky1: '#171e3a', sky2: '#0a0d1c', fog: '#4a5580', moon: false },
} as const satisfies Record<string, Palette>

export type Period = keyof typeof PALETTES

export const sceneFor = (p: Palette): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.twinkle { animation: twinkle 7s ease-in-out infinite; }
.t2 { animation-delay: -2.3s; animation-duration: 9s; }
.t3 { animation-delay: -4.1s; animation-duration: 11s; }
.t4 { animation-delay: -6s; animation-duration: 8s; }
@keyframes twinkle { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.85; } }
.fogA { animation: drift 60s ease-in-out infinite alternate; }
.fogB { animation: drift 80s ease-in-out infinite alternate-reverse; }
@keyframes drift { from { transform: translateX(-140px); } to { transform: translateX(140px); } }
.eyes { transform-box: fill-box; transform-origin: center; animation: blink 13s ease-in-out infinite; }
@keyframes blink { 0%, 90%, 100% { transform: scaleY(1); opacity: 1; } 93% { transform: scaleY(0.08); opacity: 0.4; } 96% { transform: scaleY(1); opacity: 1; } }
.glow { animation: pulse 6s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
.mist { transform-box: view-box; transform-origin: 330px 560px; animation: spin 70s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.arc { opacity: 0.3; animation: arc 5s ease-in-out infinite; }
.a2 { animation-delay: -1.7s; animation-duration: 7s; }
.a3 { animation-delay: -3.2s; animation-duration: 6s; }
@keyframes arc { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.7; } }
.watcher { opacity: 0; animation: watch 47s ease-in-out infinite; }
@keyframes watch { 0%, 80%, 100% { opacity: 0; } 86%, 92% { opacity: 0.4; } }
</style>
<defs>
<radialGradient id="sky" cx="0.78" cy="0.7" r="0.9">
<stop offset="0" stop-color="${p.sky0}"/>
<stop offset="0.45" stop-color="${p.sky1}"/>
<stop offset="1" stop-color="${p.sky2}"/>
</radialGradient>
<linearGradient id="cloak" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#26387a"/>
<stop offset="0.55" stop-color="#16214d"/>
<stop offset="1" stop-color="#0a0f24" stop-opacity="0.2"/>
</linearGradient>
<radialGradient id="void" cx="0.5" cy="0.45" r="0.6">
<stop offset="0" stop-color="#020308"/>
<stop offset="1" stop-color="#0b1026"/>
</radialGradient>
<radialGradient id="orb" cx="0.4" cy="0.38" r="0.7">
<stop offset="0" stop-color="#ffffff"/>
<stop offset="0.35" stop-color="#cfe6ff"/>
<stop offset="0.8" stop-color="#6e9fe6"/>
<stop offset="1" stop-color="#3a5fb0"/>
</radialGradient>
<radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#9cc6ff" stop-opacity="0.55"/>
<stop offset="0.5" stop-color="#5b86d6" stop-opacity="0.18"/>
<stop offset="1" stop-color="#5b86d6" stop-opacity="0"/>
</radialGradient>
<filter id="blur40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="soft" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="4"/></filter>
</defs>
<rect width="1600" height="1000" fill="url(#sky)"/>
<g fill="#cfd6ee">
<circle class="twinkle" cx="140" cy="120" r="1.6"/>
<circle class="twinkle t2" cx="420" cy="70" r="1.2"/>
<circle class="twinkle t3" cx="690" cy="160" r="1.4"/>
<circle class="twinkle t4" cx="980" cy="90" r="1.1"/>
<circle class="twinkle" cx="1240" cy="140" r="1.5"/>
<circle class="twinkle t3" cx="1480" cy="60" r="1.2"/>
<circle class="twinkle t2" cx="260" cy="300" r="1"/>
<circle class="twinkle t4" cx="560" cy="250" r="1.3"/>
<circle class="twinkle" cx="860" cy="330" r="0.9"/>
<circle class="twinkle t2" cx="1110" cy="240" r="1.1"/>
<circle class="twinkle t3" cx="1390" cy="300" r="1"/>
<circle class="twinkle t4" cx="80" cy="460" r="1.2"/>
</g>
${p.moon ? '<g class="glow"><circle cx="300" cy="200" r="90" fill="#7a1f2a" opacity="0.18"/><circle cx="300" cy="200" r="44" fill="#8c2430" opacity="0.6"/></g>' : ''}
<g class="watcher" fill="#d8b35a">
<ellipse cx="170" cy="610" rx="6" ry="2.2"/>
<ellipse cx="204" cy="610" rx="6" ry="2.2"/>
</g>
<svg x="56%" y="8%" width="44%" height="92%" viewBox="0 0 660 800" preserveAspectRatio="xMaxYMax meet">
<path d="M330 90 C250 90 190 150 180 240 C170 320 150 400 110 470 C70 540 30 640 10 800 L650 800 C630 640 590 540 550 470 C510 400 490 320 480 240 C470 150 410 90 330 90 Z" fill="url(#cloak)"/>
<path d="M330 118 C262 118 218 175 214 250 C210 330 250 392 330 404 C410 392 450 330 446 250 C442 175 398 118 330 118 Z" fill="#c9a54a" opacity="0.18"/>
<path d="M330 150 C275 150 240 200 238 260 C236 320 270 370 330 380 C390 370 424 320 422 260 C420 200 385 150 330 150 Z" fill="url(#void)"/>
<path d="M300 384 L360 384 L420 800 L240 800 Z" fill="#070a18" opacity="0.85"/>
<path d="M200 300 C190 420 170 520 120 640 M460 300 C470 420 490 520 540 640 M250 420 C240 520 230 600 200 720 M410 420 C420 520 430 600 460 720" fill="none" stroke="#0b1230" stroke-width="3" opacity="0.7"/>
<g class="eyes">
<ellipse cx="302" cy="272" rx="10" ry="3.6" fill="#f2c75c" filter="url(#soft)"/>
<ellipse cx="358" cy="272" rx="10" ry="3.6" fill="#f2c75c" filter="url(#soft)"/>
<ellipse cx="302" cy="272" rx="6" ry="2" fill="#fff1c4"/>
<ellipse cx="358" cy="272" rx="6" ry="2" fill="#fff1c4"/>
</g>
<g fill="#dfe5f7">
<path class="twinkle" d="M210 520 L213 529 L222 532 L213 535 L210 544 L207 535 L198 532 L207 529 Z"/>
<path class="twinkle t2" d="M470 470 L472 477 L479 479 L472 481 L470 488 L468 481 L461 479 L468 477 Z"/>
<path class="twinkle t3" d="M150 660 L152 667 L159 669 L152 671 L150 678 L148 671 L141 669 L148 667 Z"/>
<path class="twinkle t4" d="M520 610 L523 619 L532 622 L523 625 L520 634 L517 625 L508 622 L517 619 Z"/>
<path class="twinkle" d="M260 720 L262 726 L268 728 L262 730 L260 736 L258 730 L252 728 L258 726 Z"/>
</g>
<circle class="glow" cx="330" cy="560" r="170" fill="url(#halo)"/>
<path d="M150 500 C190 590 240 640 300 632 L304 604 C262 604 222 570 196 494 Z" fill="#1d2b62"/>
<path d="M510 500 C470 590 420 640 360 632 L356 604 C398 604 438 570 464 494 Z" fill="#1d2b62"/>
<ellipse cx="290" cy="620" rx="22" ry="12" fill="#aeb6d2"/>
<ellipse cx="370" cy="620" rx="22" ry="12" fill="#aeb6d2"/>
<circle cx="330" cy="560" r="68" fill="url(#orb)"/>
<g class="mist" fill="none" stroke="#ffffff" stroke-linecap="round">
<path d="M282 540 C305 520 345 522 370 545" stroke-width="3" opacity="0.45"/>
<path d="M290 585 C315 600 350 598 378 575" stroke-width="2" opacity="0.35"/>
<path d="M300 560 C318 552 338 556 352 568" stroke-width="1.5" opacity="0.5"/>
</g>
<g fill="none" stroke="#d6e8ff" stroke-width="1.6" stroke-linejoin="round">
<path class="arc" d="M392 530 L420 512 L432 520 L462 492 L470 500 L500 470"/>
<path class="arc a2" d="M268 528 L240 506 L226 514 L196 484 L186 492 L160 462"/>
<path class="arc a3" d="M386 600 L412 626 L404 640 L432 668"/>
<path class="arc a2" d="M274 602 L248 630 L256 642 L230 672"/>
</g>
</svg>
<g filter="url(#blur40)" fill="${p.fog}">
<ellipse class="fogA" cx="400" cy="980" rx="520" ry="110" opacity="0.45"/>
<ellipse class="fogB" cx="1200" cy="1000" rx="600" ry="120" opacity="0.5"/>
<ellipse class="fogA" cx="900" cy="1040" rx="700" ry="90" opacity="0.35"/>
</g>
</svg>`
