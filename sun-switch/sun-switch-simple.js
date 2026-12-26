/*! sun-switch-simple: the same sun, but he does what he's told. One click, dark. One click, light.
    <script src="sun-switch-simple.js"></script>
    <sun-switch-simple></sun-switch-simple>
    remember        keeps the choice for the next visit
    page="#id"      switches that element instead of the whole page
    It sets data-theme="dark" or "light" on the page and sends a "change" event. CSS width sets the size. */
(() => {
  if (customElements.get('sun-switch-simple')) return;

  const rays = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2, p = (r, t) => `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    return `M${p(25.5, a - 0.19)}L${p(36, a)}L${p(25.5, a + 0.19)}`;
  }).join('');

  const star = (x, y, s) => `<path d="M${x} ${y - s}l${s * 0.24} ${s * 0.76} ${s * 0.76} ${s * 0.24}-${s * 0.76} ${s * 0.24}-${s * 0.24} ${s * 0.76}-${s * 0.24}-${s * 0.76}-${s * 0.76}-${s * 0.24} ${s * 0.76}-${s * 0.24}z"/>`;

  const cloud = (x, y, s, c) => `<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="M-15 9a7 7 0 0 1-1-14 10 10 0 0 1 19-3 8.5 8.5 0 0 1 11 4 6 6 0 0 1 3 13z"/>`;

  // an arm or a leg: the dark outline first, then the colour on top of it
  const limb = (d, w, end) => `<path d="${d}" fill="none" stroke="#3b2116" stroke-width="${w + 4.3}"/>${end(2.1, '#3b2116')}<path d="${d}" fill="none" stroke="#ffd83d" stroke-width="${w}"/>${end(0, '#ffd83d')}`;
  const arm = `<g class="arm">${limb('M22.6 6Q41.5-3.7 36.9 17', 4.4, (e, c) => `<g fill="${c}"><circle cx="36.9" cy="17" r="${4.6 + e}"/><ellipse cx="33.9" cy="12.6" rx="${2.2 + e}" ry="${3.6 + e}" transform="rotate(-29 33.9 12.6)"/></g>`)}</g>`;
  const leg = `<g class="leg">${limb('M9.4 22Q11 32 9.9 41.5', 4.6, (e, c) => `<ellipse cx="12.5" cy="41.8" rx="${6 + e}" ry="${3.1 + e}" fill="${c}"/>`)}</g>`;
  const paw = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="7.2" ry="5.8" fill="#f1f0cf" stroke="#160f33" stroke-width="2.4"/><path d="M-1.8 1v3M1.8 1v3" stroke="#160f33" stroke-width="1.4" stroke-linecap="round"/></g>`;

  const hill = `<path class="near ink" d="M-9 129V100Q108 80 225 100V129z"/>
          <path class="grass" d="M28 107l-1-5M31 107l1.5-5.5M86 110l-1-4.5M89 110l1.5-5.5M126 102l-1-4.5M129 102l1.5-5.5M180 107l-1-5M183 107l1.5-5.5"/>`;

  const css = `
    :host { display: inline-block; width: 124px; aspect-ratio: 216 / 120; vertical-align: middle; -webkit-tap-highlight-color: transparent; }
    button { all: unset; display: block; width: 100%; height: 100%; border-radius: 999px; cursor: pointer; touch-action: manipulation; transition: transform .16s cubic-bezier(.23, 1, .32, 1); }
    button:active { transform: scale(.97); }
    button:focus-visible { outline: 3px solid #ff7fa8; outline-offset: 8px; }
    svg { display: block; width: 100%; height: 100%; overflow: visible; }

    .lip { fill: #3b2116; } .edge { fill: none; stroke: #3b2116; stroke-width: 4.5; }
    .ink { stroke: #3b2116; stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
    .sky { fill: #7fd6ee; } .sky2 { fill: #a9e8ea; } .sky3 { fill: #d9f6e0; }
    .cloud { fill: #fff; } .far { fill: #b6e07a; } .near { fill: #79c752; } .trunk { fill: #fff2e2; } .tree { fill: #ff9ec4; }
    .grass { fill: none; stroke: #4e9a35; stroke-width: 1.8; stroke-linecap: round; } .stars { fill: #fff3c4; opacity: 0; }

    [aria-checked=true] .lip { fill: #4d3b96; } [aria-checked=true] .edge { stroke: #7a62cf; } [aria-checked=true] .ink { stroke: #160f33; }
    [aria-checked=true] .sky { fill: #3a2873; } [aria-checked=true] .sky2 { fill: #55358c; } [aria-checked=true] .sky3 { fill: #8a4fa3; }
    [aria-checked=true] .cloud { fill: #7c56b4; } [aria-checked=true] .far { fill: #3f5f7a; } [aria-checked=true] .near { fill: #2c4a63; }
    [aria-checked=true] .trunk { fill: #a78fc4; } [aria-checked=true] .tree { fill: #a24f9c; } [aria-checked=true] .grass { stroke: #1d3350; } [aria-checked=true] .stars { opacity: 1; }

    /* he stands on the hill. on the way to bed he hops off it, and the front copy of the hill shows up while he's in the air */
    .sun, .hop, .moon, .paws, .rays, .arm, .leg { transform-box: view-box; transform-origin: 0 0; }
    .arm { transform-origin: 22.6px 6px; }
    .front { opacity: 0; }
    .moon { transform: translate(-44px, 78px); } .paws { transform: translateY(42px); }
    [aria-checked=true] .front { opacity: 1; }
    [aria-checked=true] .sun { transform: translateX(44px); } [aria-checked=true] .hop { transform: translateY(100px); }
    [aria-checked=true] .arm { transform: rotate(-78deg); } [aria-checked=true] .leg { transform: translate(2px, -4px); }
    [aria-checked=true] .rays { transform: rotate(120deg); }
    [aria-checked=true] .moon, [aria-checked=true] .paws { transform: none; }

    /* off until the first paint, so a page that loads dark just is dark */
    .ready .moon, .ready .rays { transition: transform .45s cubic-bezier(.65, .05, .36, 1); }
    .ready .sun { transition: transform .45s cubic-bezier(.4, 0, .6, 1); }
    .ready .arm, .ready .leg { transition: transform .2s cubic-bezier(.23, 1, .32, 1) .3s; }
    .ready .hop { transition: transform .45s cubic-bezier(.2, 1.6, .5, 1); }
    .ready .paws { transition: transform .2s cubic-bezier(.65, .05, .36, 1); }
    .ready .front { transition: opacity 0s .22s; }
    .ready[aria-checked=true] .arm, .ready[aria-checked=true] .leg { transition-delay: 0s; }
    .ready[aria-checked=true] .hop { transition-timing-function: cubic-bezier(.45, -.45, .8, .55); }
    .ready[aria-checked=true] .paws { transition: transform .28s cubic-bezier(.34, 1.4, .64, 1) .3s; }
    .ready[aria-checked=true] .front { transition-delay: .11s; }
    .ready :is(.lip, .edge, .ink, .sky, .sky2, .sky3, .cloud, .far, .near, .trunk, .tree, .grass, .stars) { transition: fill .35s ease, stroke .35s ease, opacity .35s ease; }

    @media (prefers-reduced-motion: reduce) {
      button, .ready .rays { transition: none; } button:active { transform: none; }
      .sun, .hop, .arm, .leg, .rays, .moon, .paws { transform: none !important; transition: none !important; }
      .front { display: none; }
      .moon, .paws, [aria-checked=true] .sun { opacity: 0; } [aria-checked=true] :is(.moon, .paws) { opacity: 1; }
      .ready :is(.sun, .moon, .paws) { transition: opacity .2s ease !important; }
    }`;

  const art = `
    <svg viewBox="0 0 216 120" aria-hidden="true">
      <defs><clipPath id="pill"><rect width="216" height="120" rx="60"/></clipPath></defs>
      <rect class="lip" x="-2.2" y="4.8" width="220.4" height="124.4" rx="62.2"/>
      <g clip-path="url(#pill)">
        <rect class="sky" width="216" height="120"/>
        <ellipse class="sky2" cx="108" cy="118" rx="156" ry="56"/>
        <ellipse class="sky3" cx="119" cy="122" rx="130" ry="36"/>
        <g class="stars">${star(30, 46, 4)}${star(62, 24, 5.5)}${star(92, 44, 3)}${star(118, 20, 4)}${star(26, 68, 2.6)}</g>
        ${cloud(152, 30, 0.82, 'cloud')}${cloud(180, 58, 0.5, 'cloud')}
        <path class="far ink" d="M-9 129V86C26 66 60 84 96 88 130 92 150 72 225 74V129z"/>
        <path class="trunk ink" d="M105 70h6v20h-6z"/>
        <path class="tree ink" d="M99 70a6.5 6.5 0 0 1-3-11 6.5 6.5 0 0 1 6-9 7 7 0 0 1 12 0 6.5 6.5 0 0 1 6 9 6.5 6.5 0 0 1-3 11 7 7 0 0 1-9 2 7 7 0 0 1-9-2z"/>

        <g class="moon">
          <g transform="translate(164 70) rotate(5)">
            <circle r="28.6" fill="#f1f0cf" stroke="#160f33" stroke-width="3"/>
            <g fill="#d9d7ae"><ellipse cx="15" cy="-9" rx="4.2" ry="3"/><ellipse cx="-21" cy="-5" rx="2.6" ry="3.6"/></g>
            <g fill="#f08d9a"><ellipse cx="-17" cy="8" rx="4.6" ry="2.8"/><ellipse cx="17" cy="8" rx="4.6" ry="2.8"/></g>
            <path d="M-15.5-1q4 4.5 8 0M7.5-1q4 4.5 8 0M-2 9q2 1.6 4 0" fill="none" stroke="#24120c" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M-23-19C-18-46 10-52 28-38 36-32 40-22 39-13 32-24 27-23 24-17z" fill="#ff7fa8" stroke="#160f33" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="39" cy="-10" r="5.6" fill="#fff" stroke="#160f33" stroke-width="2.6"/>
            <rect x="-27" y="-24" width="54" height="9.5" rx="4.7" fill="#fff" stroke="#160f33" stroke-width="2.6"/>
          </g>
        </g>

        ${hill}

        <g class="sun"><g class="hop">
          <g transform="translate(50 50)"><path class="rays" d="${rays}" fill="#ffa62b" stroke="#3b2116" stroke-width="2.6" stroke-linejoin="round"/>
            <g transform="scale(-1 1)">${leg}${arm}</g>${leg}${arm}
          </g>
          <circle cx="50" cy="50" r="27.5" fill="#ffd83d" stroke="#3b2116" stroke-width="3"/>
          <path d="M33 38q4-7 11-9" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>
          <g fill="#ff8f6b"><ellipse cx="32.5" cy="56.5" rx="4.6" ry="2.8"/><ellipse cx="67.5" cy="56.5" rx="4.6" ry="2.8"/></g>
          <g fill="#24120c"><ellipse cx="38.5" cy="48.5" rx="2.9" ry="3.9"/><ellipse cx="61.5" cy="48.5" rx="2.9" ry="3.9"/></g>
          <g fill="#fff"><circle cx="37.6" cy="47" r="1.1"/><circle cx="60.6" cy="47" r="1.1"/></g>
          <path d="M45 56.5q5 5 10 0" fill="none" stroke="#24120c" stroke-width="2.6" stroke-linecap="round"/>
        </g></g>

        <g class="front">${hill}</g>
        <g class="paws">${paw(147, 92.2)}${paw(181, 94.8)}</g>
      </g>
      <rect class="edge" width="216" height="120" rx="60"/>
    </svg>`;

  class SunSwitchSimple extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' }).innerHTML = `<style>${css}</style><button type="button" role="switch" aria-label="Dark mode">${art}</button>`;
      this.button = this.shadowRoot.querySelector('button');
      this.button.addEventListener('click', () => { this.dark = !this.dark; });
    }

    get page() { return this.hasAttribute('page') ? document.querySelector(this.getAttribute('page')) : document.documentElement; }
    get dark() { return this.page.dataset.theme === 'dark'; }
    set dark(on) {
      const theme = on ? 'dark' : 'light';
      this.apply(theme);
      if (this.hasAttribute('remember')) try { localStorage.theme = theme; } catch {}
      this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { theme } }));
    }

    apply(theme) { this.page.dataset.theme = theme; this.page.style.colorScheme = theme; this.sync(); }
    sync() { this.button.setAttribute('aria-checked', this.dark); }

    connectedCallback() {
      let saved;
      try { saved = this.hasAttribute('remember') && localStorage.theme; } catch {}
      this.apply(this.page.dataset.theme || saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
      // somebody else can change the theme too, and he follows
      this.watch = new MutationObserver(() => this.sync());
      this.watch.observe(this.page, { attributes: true, attributeFilter: ['data-theme'] });
      requestAnimationFrame(() => requestAnimationFrame(() => this.button.classList.add('ready')));
    }

    disconnectedCallback() { this.watch?.disconnect(); }
  }

  customElements.define('sun-switch-simple', SunSwitchSimple);
})();
