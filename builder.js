(() => {
  'use strict';

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const tx = (s, p) => (window.__i18n ? window.__i18n.t(s, p) : s);   // traduce al idioma del editor

  const W = 1280;
  const KEY = 'builder-v1';
  const GREEN = '#ffffff';
  const FONTS = ['Oswald', 'Rubik Wet Paint', 'Inter', 'Space Grotesk', 'Anton', 'Bebas Neue', 'Orbitron', 'Permanent Marker', 'Rubik', 'Poppins', 'Playfair Display', 'Press Start 2P'];
  const GFONTS = 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Rubik+Wet+Paint&family=Anton&family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Orbitron:wght@500;800&family=Permanent+Marker&family=Playfair+Display:wght@500;800&family=Poppins:wght@400;600;800&family=Press+Start+2P&family=Rubik:wght@400;600;800&family=Space+Grotesk:wght@500;700&display=swap';

  const BG_PRESETS = [
    '#050805', '#0b0d12', '#ffffff', '#f4efe6',
    'linear-gradient(135deg,#050805,#0b3d1a)',
    'linear-gradient(135deg,#7c5cff,#00d4aa)',
    'linear-gradient(135deg,#ff5c8a,#ffb35c)',
    'linear-gradient(180deg,#0b0d12,#1b1f3a)'
  ];

  /* ============================================================
     Modelo de elementos
     ============================================================ */
  const BASE = {
    type: 'rect', x: 0, y: 0, w: 300, h: 100, opacity: 100,
    bw: 0, bc: '#ffffff', radius: 0, glow: '', link: '',
    fill: GREEN, fill2: '#050805',
    text: '', font: 'Inter', size: 24, weight: 400, italic: false,
    align: 'left', color: '#ffffff', ls: 0, lh: 1.2,
    src: '', alt: '',
    rot: 0, skew: 0, blur: 0, bdrop: 0, stroke: 0, strokeC: '#000000', tg: '',
    anim: '', spd: 3, hvFill: '', hvColor: '', hvScale: 100, acFill: '', acColor: '', shared: false,
    hide: false, menu: false, cols: 3, gap: 16,
    dl: '', tag: '', url: '', poster: '', ptitle: '', text2: '', fside: 'right',
    btn: GREEN, btnc: '#050805', ratio: 1, showtag: false, head: true, sg: '', enter: '', delay: 0, bg: '', bcc: '', shadow: '', hvBc: '', hvShadow: '', lift: 0, en: '', en2: '', enp: ''
  };

  const PRESETS = {
    title:     { type: 'text', text: 'TÍTULO GRANDE', w: 700, h: 130, font: 'Anton', size: 96, lh: 1.05 },
    subtitle:  { type: 'text', text: 'Subtítulo del sitio', w: 560, h: 50, font: 'Space Grotesk', size: 30, weight: 700 },
    paragraph: { type: 'text', text: 'Escribe aquí tu texto. Haz doble clic para editarlo.', w: 520, h: 80, size: 18, color: '#ffffff', lh: 1.5 },
    neon:      { type: 'text', text: 'TEXTO NEÓN', w: 520, h: 80, font: 'Orbitron', size: 48, weight: 800, color: '#ffffff', glow: '' },
    button:    { type: 'button', text: 'BOTÓN', w: 220, h: 56, font: 'Space Grotesk', size: 18, weight: 700, color: '#ffffff', fill: 'transparent', align: 'center', radius: 0, ls: 1 },
    neonbtn:   { type: 'button', text: 'NEÓN', w: 220, h: 56, font: 'Space Grotesk', size: 18, weight: 700, color: '#ffffff', fill: 'transparent', align: 'center', radius: 0, ls: 2, bw: 0, glow: '' },
    rect:      { type: 'rect', w: 300, h: 200 },
    circle:    { type: 'circle', w: 200, h: 200 },
    line:      { type: 'rect', w: 400, h: 4 },
    stripes:   { type: 'stripes', x: 0, w: W, h: 36, fill: '#ffffff', fill2: 'transparent' },
    image:     { type: 'image' },
    ticker:    { type: 'ticker', text: 'COMPETE  ★  CREATE  ★  ENTERTAIN', x: 0, w: W, h: 44, font: 'Oswald', size: 18, weight: 600, color: '#ffffff', fill: 'transparent', ls: 3, spd: 20 },
    faq:       { type: 'faq', text: '¿Cómo me uno? :: Escríbenos por Discord y te explicamos.\n¿Cuánto cuesta? :: Es gratis.\n¿Puedo ser parte del staff? :: Sí, abrimos postulaciones cada temporada.', w: 760, h: 230, size: 18, color: '#ffffff', fill: 'transparent', bw: 0, radius: 0 },
    cards:     { type: 'cards', text: 'Nova :: Capitana :: pro\nKai :: Entrenador :: staff\nLuna :: Jugadora :: pro\nZed :: Creador :: creators\nMia :: Jugadora :: pro\nTeo :: Moderador :: staff', w: 1100, h: 300, size: 18, color: '#ffffff', fill: 'transparent', bw: 0, radius: 0, cols: 3, gap: 16 },
    embed:     { type: 'embed', src: '', w: 640, h: 360, fill: 'transparent', radius: 0 },
    video:     { type: 'video', src: '', poster: '', w: 640, h: 360, fill: 'transparent', radius: 0 },
    search:    { type: 'search', text: 'Buscar…', w: 360, h: 48, size: 16, color: '#ffffff', fill: 'transparent', bw: 0, radius: 0 },
    table:     { type: 'table', text: 'Puesto :: Premio\nTop 32 :: $75\nTop 8 :: $150\n1.º :: $200', w: 520, h: 160, size: 18, color: '#ffffff', fill: 'transparent', bw: 0, radius: 0 },
    audio:     { type: 'audio', text: '♪', ptitle: 'Radio', src: '', w: 56, h: 56, size: 22, align: 'center', fill: '#ffffff', color: '#050805', fill2: '#0b0d12', radius: 28, gap: 24, fside: 'right' },
    fab:       { type: 'fab', text: 'Hablemos', ptitle: 'Contacto', text2: 'Únete al Discord :: https://discord.gg/\nEscríbenos :: mailto:correo@ejemplo.com', w: 190, h: 52, font: 'Space Grotesk', size: 16, weight: 700, align: 'center', fill: '#ffffff', color: '#050805', fill2: '#0b0d12', radius: 26, gap: 24, fside: 'right' }
  };

  const isFloat = (el) => el.type === 'fab' || el.type === 'audio';
  const TYPE_ICON = { search: '⌕', video: '🎞', table: '▤', audio: '♪', fab: '💬', cards: '▦', ticker: '⇄', faq: '?', embed: '▶', text: 'T', button: '⬭', rect: '■', circle: '●', stripes: '▨', image: '🖼' };
  const TYPE_NAME = { search: 'Buscador (tarjetas)', video: 'Video', table: 'Tabla', audio: 'Reproductor flotante', fab: 'Panel flotante', cards: 'Tarjetas (filtrables)', ticker: 'Ticker', faq: 'Preguntas (FAQ)', embed: 'Embed', rect: 'Rectángulo', circle: 'Círculo', stripes: 'Franja', image: 'Imagen' };

  function newEl(S, key, over = {}) {
    const p = { ...PRESETS[key] };
    ['text', 'text2', 'ptitle'].forEach((f) => { if (p[f]) p[f] = tx(p[f]); });   // texto de ejemplo en el idioma del editor
    return { id: 'e' + (S.nextId++), ...BASE, ...p, ...over };
  }
  function newPage(over = {}) {
    return { name: '', group: '', bg: '#050805', bgImage: '', bgUrl: '', shade: 0, bgFix: false, h: 720, els: [], ...over };
  }

  // Plantilla inicial: sitio de 5 páginas con un ejemplo de cada elemento (cabecera con menú móvil, hero, ticker, tarjetas filtrables, buscador, tabla, FAQ, video, embed, flotantes…)
  // Proyecto nuevo: una página vacía, sin elementos
  function starter() {
    return { title: 'Mi sitio', titleEn: 'My site', nextId: 1, css: '', js: '', tabs: false, trans: 'none', view: 'd', desc: '', lang: 'es', icon: '', tcolor: '#050805', zoom: false,
      pages: [{ name: 'inicio', group: '', bg: '#050805', bgUrl: '', shade: 0, bgFix: false, h: 900, els: [] }] };
  }

  /* ============================================================
     Estado
     ============================================================ */
  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return validState(s) ? s : null;
    } catch { return null; }
  }
  function validState(s) {
    return s && Array.isArray(s.pages) && s.pages.length > 0 && s.pages.every((p) => Array.isArray(p.els));
  }
  function normalize(s) {
    s.title = s.title || 'Mi sitio';
    s.css = s.css || '';
    s.js = s.js || '';
    s.tabs = !!s.tabs;
    s.trans = s.trans || 'none';
    s.view = s.view === 'm' ? 'm' : 'd';
    s.desc = s.desc || '';
    s.lang = s.lang || 'es';
    s.icon = s.icon || '';
    s.tcolor = s.tcolor || '';
    s.zoom = !!s.zoom;
    s.bil = !!s.bil;
    s.defLang = s.defLang === 'en' ? 'en' : 'es';
    s.langBtn = s.langBtn !== false;
    s.langPos = ['bc', 'bl', 'br', 'tr'].includes(s.langPos) ? s.langPos : 'bc';
    s.titleEn = s.titleEn || '';
    s.descEn = s.descEn || '';
    let max = 0;
    s.pages = s.pages.map((p) => {
      const page = { ...newPage(), ...p };
      page.els = page.els.map((e) => {
        const n = parseInt(String(e.id || '').replace(/\D/g, ''), 10);
        if (n > max) max = n;
        return { ...BASE, ...e };
      });
      return page;
    });
    s.nextId = Math.max(s.nextId || 1, max + 1);
    return s;
  }

  let S = normalize(loadState() || starter());
  let cur = 0;
  let sel = null;
  let zoom = 0.6;
  let clip = null;

  const CW = () => (S.view === 'm' ? 390 : W);
  const page = () => S.pages[cur];
  const findEl = (id) => page().els.find((e) => e.id === id) || null;
  const getSel = () => (sel ? findEl(sel) : null);

  /* ============================================================
     CSS / HTML de los elementos (compartido editor + exportación)
     ============================================================ */
  const ELEMENT_CSS = `.el{position:absolute;display:block;text-decoration:none;overflow-wrap:anywhere}
.el-text{white-space:pre-wrap}
.el-button{display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-wrap;transition:filter .2s,transform .2s}
.el-button:hover{filter:brightness(1.18)}
.el img{display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit;pointer-events:none}
.el-ticker{overflow:hidden;white-space:nowrap;display:flex;align-items:center}
.el-ticker .tk{display:flex;flex:none;width:max-content;animation:tkscroll var(--tk,20s) linear infinite}
.el-ticker .tk>span{display:flex;flex:none}
.el-ticker .tk i{padding:0 28px}
@keyframes tkscroll{to{transform:translateX(-50%)}}
.el-faq details{background:var(--fq-bg,transparent);border:var(--fq-bd,0);border-radius:var(--fq-r,0);margin-bottom:8px;padding:14px 18px}
.el-faq summary{cursor:pointer;font-weight:700;list-style:none}
.el-faq summary::-webkit-details-marker{display:none}
.el-faq summary::after{content:'+';float:right}
.el-faq details[open] summary::after{content:'–'}
.el-faq details p{margin-top:10px;opacity:.85;white-space:pre-wrap}
.el-cards{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:var(--gap,16px);align-content:start}
.el-cards .cd{background:var(--cd-bg,transparent);border:var(--cd-bd,0);border-radius:var(--cd-r,0);padding:16px;display:flex;flex-direction:column;gap:6px;min-width:0}
.el-cards .cd[hidden]{display:none}
.el-cards .cd img{width:100%;aspect-ratio:var(--cd-ar,1);object-fit:cover;border-radius:calc(var(--cd-r,0px) - 2px);pointer-events:none}
.el-cards .cd .ct{font-size:.72em;letter-spacing:.12em;text-transform:uppercase;opacity:.7}
.el-cards .cd p{opacity:.8;font-size:.9em;line-height:1.45}
.el-cards .cd .cf{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:8px;flex-wrap:wrap}
.el-cards .cd a.cb{background:var(--cb-bg,#ffffff);color:var(--cb-c,#050805);padding:8px 14px;border-radius:calc(var(--cd-r,0px) / 2);text-decoration:none;font-weight:700;font-size:.85em;opacity:1}
.el-cards .cd a.cb:hover{filter:brightness(1.15)}
.el-video{background:#000;overflow:hidden}
.el-video video{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit}
.el-table{overflow:hidden}
.el-table table{width:100%;border-collapse:collapse}
.el-table th,.el-table td{padding:12px 14px;text-align:left;border-bottom:var(--tb-bd,0)}
.el-table tr:last-child td{border-bottom:0}
.el-table th{opacity:.7;font-size:.8em;letter-spacing:.1em;text-transform:uppercase}
.el-table td:last-child,.el-table th:last-child{text-align:right}
.el-table td:only-child,.el-table th:only-child{text-align:left}
.el-ph{display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;color:#9aa89a;font-size:14px}
.el-cards .cd b{font-size:1.15em}
.el-cards .cd span{opacity:.75;font-size:.85em}
.el.ed-hidden{opacity:.22!important;outline:1px dashed #ff5c8a}
.el-search{display:flex;align-items:center}
.el-search input{width:100%;height:100%;background:transparent;border:0;outline:0;color:inherit;font:inherit;letter-spacing:inherit;padding:0 16px}
.el-search input::placeholder{color:inherit;opacity:.55}
.el-cards .cd.qh{display:none}
.el-embed{display:flex;align-items:center;justify-content:center;color:#7b8a7b;font:14px Inter,system-ui,sans-serif;text-align:center;overflow:hidden}
.el-embed iframe{width:100%;height:100%;border:0;display:block}`;

const FLOAT_CSS = `.fl{position:fixed;z-index:90;font-family:Inter,system-ui,sans-serif}
.fl-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:100%;cursor:pointer;border:0;font:inherit;transition:filter .2s,transform .2s}
.fl-btn:hover{filter:brightness(1.15)}
.fl-btn b{font-weight:700}
.fl-panel{position:absolute;bottom:calc(100% + 12px);width:260px;padding:16px;border-radius:12px;display:none;flex-direction:column;gap:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);font-size:14px;font-weight:400;letter-spacing:0}
.fl.r .fl-panel{right:0}
.fl.l .fl-panel{left:0}
.fl.open .fl-panel{display:flex}
.fl-head{display:flex;justify-content:space-between;align-items:center;font-weight:700}
.fl-x{background:none;border:0;color:inherit;font-size:22px;line-height:1;cursor:pointer}
.fl-panel a{display:flex;justify-content:space-between;padding:10px 12px;border-radius:8px;background:rgba(255,255,255,.08);color:inherit;text-decoration:none}
.fl-panel a:hover{background:rgba(255,255,255,.16)}
.fl-row{display:flex;align-items:center;gap:10px}
.fl-row input[type=range]{flex:1}
.fl-mute{background:none;border:0;color:inherit;font-size:20px;cursor:pointer}`;

const LANG_CSS = `.fl-lang{position:fixed;z-index:95;display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(5,8,5,.92);border:1px solid rgba(255,255,255,.22);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.fl-lang button{border:0;background:transparent;color:#cfd8cf;font:700 12px/1 Inter,system-ui,sans-serif;letter-spacing:1px;padding:8px 13px;border-radius:999px;cursor:pointer}
.fl-lang button.on{background:#ffffff;color:#050805}
.fl-lang.pos-bc{bottom:20px;left:50%;transform:translateX(-50%)}
.fl-lang.pos-bl{bottom:20px;left:20px}
.fl-lang.pos-br{bottom:20px;right:20px}
.fl-lang.pos-tr{top:14px;right:14px}`;

const FX_CSS = `@keyframes fx-float{0%,100%{translate:0 0}50%{translate:0 -14px}}
@keyframes fx-pulse{0%,100%{scale:1}50%{scale:1.06}}
@keyframes fx-flicker{0%,18%,22%,25%,53%,57%,100%{opacity:1}20%,24%,55%{opacity:.35}}
@keyframes fx-glitch{0%,100%{translate:0 0;text-shadow:none}20%{translate:-3px 1px;text-shadow:3px 0 #ff00c8,-3px 0 #00e5ff}40%{translate:3px -1px}60%{translate:-2px -2px;text-shadow:-3px 0 #ff00c8,3px 0 #00e5ff}80%{translate:2px 2px}}
@keyframes fx-spin{to{rotate:360deg}}
@keyframes fx-flow{to{background-position:200% 50%}}
@keyframes fx-in-fade{from{opacity:0}}
@keyframes fx-in-up{from{opacity:0;translate:0 40px}}
@keyframes fx-in-left{from{opacity:0;translate:-60px 0}}
@keyframes fx-in-zoom{from{opacity:0;scale:.9}}`;

  const EXPORT_CSS = `@media (min-width:761px){.hd{visibility:hidden!important;pointer-events:none!important}}
@media (max-width:760px){.hm{visibility:hidden!important;pointer-events:none!important}.menu-el{visibility:hidden!important;pointer-events:none!important}body.menu-open .menu-el{visibility:visible!important;pointer-events:auto!important}}`;

  const TRANS_CSS = {
    fade: '@keyframes pg-in{from{opacity:0}to{opacity:1}}.page.on{animation:pg-in .45s ease both}',
    slide: '@keyframes pg-in{from{opacity:0;transform:translateX(70px)}to{opacity:1;transform:none}}.page.on{animation:pg-in .5s cubic-bezier(.2,.8,.2,1) both}',
    zoom: '@keyframes pg-in{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}.page.on{animation:pg-in .45s ease both}',
    wipe: '@keyframes pg-in{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}.page.on{animation:pg-in .6s ease both}',
    glitch: '@keyframes pg-in{0%{opacity:0;transform:translateX(-14px) skewX(6deg);filter:hue-rotate(90deg)}15%{opacity:1;transform:translateX(12px) skewX(-4deg);clip-path:inset(8% 0 55% 0)}30%{transform:translateX(-7px);clip-path:inset(60% 0 6% 0);filter:hue-rotate(-60deg)}45%{transform:translateX(5px);clip-path:inset(0 0 0 0)}60%{transform:translateX(-3px);clip-path:inset(30% 0 30% 0)}80%{transform:translateX(2px);clip-path:inset(0 0 0 0)}100%{opacity:1;transform:none;clip-path:inset(0 0 0 0);filter:none}}.page.on{animation:pg-in .55s steps(14,end) both}'
  };

  const RESET_CSS = `*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#000;overflow-x:hidden}
body{font-family:Inter,system-ui,sans-serif}
.site{position:absolute;top:0;left:0;width:${W}px;transform-origin:0 0}
.page{position:relative;width:${W}px;overflow:hidden}`;

  $('#elementStyle').textContent = ELEMENT_CSS;

  function decl(el) {
    const d = [`left:${el.x}px`, `top:${el.y}px`, `width:${el.w}px`, `height:${el.h}px`];
    if (el.opacity !== 100) d.push(`opacity:${el.opacity / 100}`);
    const tf = [];
    if (el.rot) tf.push(`rotate(${el.rot}deg)`);
    if (el.skew) tf.push(`skewX(${el.skew}deg)`);
    if (tf.length) d.push(`transform:${tf.join(' ')}`);
    if (el.blur) d.push(`filter:blur(${el.blur}px)`);
    if (el.bdrop) d.push(`backdrop-filter:blur(${el.bdrop}px)`, `-webkit-backdrop-filter:blur(${el.bdrop}px)`);

    const glowTxt = el.glow ? `0 0 6px ${el.glow},0 0 22px ${el.glow}` : '';
    const glowBox = el.glow ? `0 0 14px ${el.glow}aa,0 0 36px ${el.glow}66` : '';
    const border = el.bw > 0 ? `${el.bw}px solid ${el.bcc || el.bc}` : '';

    const font = () => d.push(
      `font-family:'${el.font}',sans-serif`,
      `font-size:${el.size}px`,
      `font-weight:${el.weight}`,
      `font-style:${el.italic ? 'italic' : 'normal'}`,
      `color:${el.color}`,
      `letter-spacing:${el.ls}px`,
      `line-height:${el.lh}`
    );
    const textFx = () => {
      if (el.stroke > 0) d.push(`-webkit-text-stroke:${el.stroke}px ${el.strokeC}`);
      if (el.tg && el.type === 'text') {
        const flow = el.anim === 'flow';
        d.push(`background:linear-gradient(90deg,${el.color},${el.tg}${flow ? ',' + el.color : ''})`, 'background-clip:text', '-webkit-background-clip:text', '-webkit-text-fill-color:transparent');
        if (flow) d.push('background-size:200% 100%');
      }
    };

    switch (el.type) {
      case 'text':
        font(); textFx();
        d.push(`text-align:${el.align}`);
        if (glowTxt) d.push(`text-shadow:${glowTxt}`);
        break;
      case 'button':
        font(); textFx();
        d.push(`background:${el.fill}`, `border-radius:${el.radius}px`);
        if (el.align === 'left') d.push('justify-content:flex-start', 'padding-left:18px');
        if (el.align === 'right') d.push('justify-content:flex-end', 'padding-right:18px');
        if (border) d.push(`border:${border}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'rect':
      case 'circle':
        d.push(`background:${el.fill}`, `border-radius:${el.type === 'circle' ? '50%' : el.radius + 'px'}`);
        if (border) d.push(`border:${border}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'ticker':
        font(); textFx();
        d.push(`background:${el.fill}`, `--tk:${el.spd}s`);
        if (border) d.push(`border:${border}`);
        break;
      case 'faq':
        font(); textFx();
        d.push('height:auto', `min-height:${el.h}px`, `--fq-bg:${el.fill}`, `--fq-r:${el.radius}px`, `--fq-bd:${el.bw > 0 ? border : '0'}`);
        break;
      case 'cards':
        font(); textFx();
        d.push('height:auto', `min-height:${el.h}px`, `--cols:${el.cols}`, `--gap:${el.gap}px`, `--cd-bg:${el.fill}`, `--cd-r:${el.radius}px`, `--cd-bd:${el.bw > 0 ? border : '0'}`, `--cd-ar:${el.ratio || 1}`, `--cb-bg:${el.btn}`, `--cb-c:${el.btnc}`);
        break;
      case 'table':
        font(); textFx();
        d.push('height:auto', `min-height:${el.h}px`, `background:${el.fill}`, `border-radius:${el.radius}px`, `--tb-bd:${el.bw > 0 ? border : '0'}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'video':
        d.push(`background:${el.fill}`, `border-radius:${el.radius}px`);
        if (border) d.push(`border:${border}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'fab':
      case 'audio':
        font();
        d.push(`background:${el.fill}`, `border-radius:${el.radius}px`, `text-align:${el.align}`);
        if (border) d.push(`border:${border}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'embed':
        d.push(`background:${el.fill}`, `border-radius:${el.radius}px`);
        if (border) d.push(`border:${border}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'stripes':
        d.push(`background:repeating-linear-gradient(-45deg,${el.fill} 0 18px,${el.fill2} 18px 36px)`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'image':
        d.push(`border-radius:${el.radius}px`, 'overflow:hidden');
        if (border) d.push(`border:${border}`);
        if (glowBox) d.push(`box-shadow:${glowBox}`);
        break;
      case 'search':
        font();
        d.push(`background:${el.fill}`, `border-radius:${el.radius}px`);
        if (border) d.push(`border:${border}`);
        break;
    }
    if (el.bg) { if (el.type === 'cards') d.push(`--cd-bg:${el.bg}`); else if (el.type === 'faq') d.push(`--fq-bg:${el.bg}`); else d.push(`background:${el.bg}`); }
    if (el.shadow) d.push(`box-shadow:${el.shadow}`);
    return d.join(';');
  }

  const faqHtml = (el) => el.text.split('\n').filter((l) => l.trim()).map((l) => {
    const i = l.indexOf('::');
    const q = i < 0 ? l : l.slice(0, i), a = i < 0 ? '' : l.slice(i + 2);
    return `<details><summary>${esc(q.trim())}</summary>${a.trim() ? `<p>${esc(a.trim())}</p>` : ''}</details>`;
  }).join('');
  const tickerHtml = (el) => {
    const g = Array(4).fill(esc(el.text)).join('<i></i>');
    return `<div class="tk"><span>${g}<i></i></span><span>${g}<i></i></span></div>`;
  };
  // Tarjetas: Título :: Subtítulo :: etiqueta :: imagen :: descripción :: enlace :: texto del botón :: descarga (auto = nombre original)
  const cardsHtml = (el) => el.text.split('\n').filter((l) => l.trim()).map((l) => {
    const [t = '', sub = '', tag = '', img = '', desc = '', link = '', btn = '', dl = ''] = l.split('::').map((x) => x.trim());
    const ext = /^https?:\/\//i.test(link);
    const dlAttr = dl ? (dl === 'auto' ? ' download' : ` download="${esc(dl)}"`) : '';
    const a = link ? `<a class="cb" href="${esc(link)}"${dlAttr}${ext && !dl ? ' target="_blank" rel="noopener"' : ''}>${esc(btn || 'Abrir ↗')}</a>` : '';
    const s = sub ? `<span>${esc(sub)}</span>` : '';
    return `<div class="cd" data-tag="${esc(tag.toLowerCase())}">${img ? `<img src="${esc(img)}" alt="">` : ''}${el.showtag && tag ? `<small class="ct">${esc(tag)}</small>` : ''}<b>${esc(t)}</b>${desc ? `<p>${esc(desc)}</p>` : ''}${a ? `<div class="cf">${s}${a}</div>` : s}</div>`;
  }).join('');
  // Tabla: una fila por línea, celdas separadas por ::  (la primera línea es el encabezado si "Encabezado" está activo)
  const tableHtml = (el) => {
    const rows = el.text.split('\n').filter((l) => l.trim()).map((l) => l.split('::').map((c) => c.trim()));
    if (!rows.length) return '';
    const cells = (r, t) => `<tr>${r.map((c) => `<${t}>${esc(c)}</${t}>`).join('')}</tr>`;
    const head = el.head ? rows.shift() : null;
    return `<table>${head ? `<thead>${cells(head, 'th')}</thead>` : ''}<tbody>${rows.map((r) => cells(r, 'td')).join('')}</tbody></table>`;
  };
  const lum = (hex) => {
    const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return 0;
    const n = parseInt(m[1], 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  };
  // Elementos flotantes (reproductor / panel de contacto): van fuera del sitio escalado, fijos en la pantalla
  function floatHtml(el) {
    const side = el.fside === 'left' ? 'l' : 'r';
    const head = `<div class="fl-head"><strong>${esc(el.ptitle)}</strong><button class="fl-x" type="button" aria-label="Cerrar">×</button></div>`;
    if (el.type === 'audio') {
      return `  <div id="${el.id}" class="fl fl-audio ${side}"><audio src="${esc(el.src)}" loop preload="none"></audio><button class="fl-btn" type="button" aria-expanded="false" aria-label="Música">${esc(el.text)}</button><aside class="fl-panel" aria-hidden="true">${head}<div class="fl-row"><button class="fl-mute" type="button" aria-pressed="false" aria-label="Silenciar">🔊</button><input type="range" min="0" max="100" value="40" aria-label="Volumen"></div></aside></div>`;
    }
    const links = el.text2.split('\n').filter((l) => l.trim()).map((l) => {
      const i = l.indexOf('::');
      const label = (i < 0 ? l : l.slice(0, i)).trim(), href = i < 0 ? '#' : l.slice(i + 2).trim();
      const ext = /^https?:\/\//i.test(href);
      return `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}<span>${ext ? '↗' : '→'}</span></a>`;
    }).join('');
    return `  <div id="${el.id}" class="fl fl-fab ${side}"><button class="fl-btn" type="button" aria-expanded="false">${esc(el.text)}<b>+</b></button><aside class="fl-panel" aria-hidden="true">${head}${links}</aside></div>`;
  }
  function floatCss(el) {
    const id = `#${el.id}`, side = el.fside === 'left' ? 'left' : 'right';
    const border = el.bw > 0 ? `${el.bw}px solid ${el.bc}` : '';
    const glow = el.glow ? `;box-shadow:0 0 14px ${el.glow}aa,0 0 36px ${el.glow}66` : '';
    const pc = lum(el.fill2) > 0.55 ? '#111111' : '#ffffff';
    return [
      `${id}{${side}:${el.gap}px;bottom:${el.gap}px;width:${el.w}px;height:${el.h}px;font-family:'${el.font}',sans-serif;font-size:${el.size}px;font-weight:${el.weight};letter-spacing:${el.ls}px}`,
      `${id} .fl-btn{background:${el.fill};color:${el.color};border-radius:${el.radius}px${border ? ';border:' + border : ''}${glow}}`,
      `${id} .fl-panel{background:${el.fill2};color:${pc}${border ? ';border:' + border : ''}}`
    ];
  }

  /* ---- Geometría por vista (d = escritorio 1280, m = celular 390). Los campos del elemento son la vista actual; la otra va en el.ag ---- */
  const GEO = ['x', 'y', 'w', 'h', 'size', 'hide', 'cols'];
  const F = 390 / W;
  const pickGeo = (el) => GEO.reduce((o, k) => { o[k] = el[k]; return o; }, {});
  function deriveGeo(g, type, toMobile) {
    if (toMobile) {
      const full = g.w >= W * 0.9;
      const fixedH = type === 'stripes' || type === 'ticker';
      return { x: full ? 0 : Math.round(g.x * F), y: Math.round(g.y * F), w: full ? 390 : Math.max(12, Math.round(g.w * F)), h: fixedH ? g.h : Math.max(12, Math.round(g.h * F)), size: Math.max(11, Math.round(g.size * 0.5)), hide: false, cols: 1 };
    }
    const full = g.w >= 370;
    return { x: full ? 0 : Math.round(g.x / F), y: Math.round(g.y / F), w: full ? W : Math.round(g.w / F), h: Math.round(g.h / F), size: Math.round(g.size / 0.5), hide: false, cols: 3 };
  }
  const geoFor = (el, which) => (which === S.view ? pickGeo(el) : (el.ag || deriveGeo(pickGeo(el), el.type, S.view === 'd')));
  const viewEl = (el, which) => ({ ...el, ...geoFor(el, which) });
  const pageH = (p, which) => (which === S.view ? p.h : (p.hg || (S.view === 'd' ? Math.round(p.h * F * 1.6) : Math.round(p.h / (F * 1.6)))));
  function swapView() {
    const toM = S.view === 'd';
    S.pages.forEach((p) => {
      p.els.forEach((el) => {
        if (isFloat(el)) return;
        const cur = pickGeo(el);
        Object.assign(el, el.ag || deriveGeo(cur, el.type, toM));
        el.ag = cur;
      });
      const h = p.h;
      p.h = p.hg || (toM ? Math.round(h * F * 1.6) : Math.round(h / (F * 1.6)));
      p.hg = h;
    });
    S.view = toM ? 'm' : 'd';
  }
  function mobileRule(el) {
    const g = geoFor(el, 'm');
    const autoH = el.type === 'faq' || el.type === 'cards' || el.type === 'table';
    const r = [`left:${g.x}px`, `top:${g.y}px`, `width:${g.w}px`, autoH ? `min-height:${g.h}px` : `height:${g.h}px`];
    if (['text', 'button', 'ticker', 'faq', 'cards', 'table'].includes(el.type)) r.push(`font-size:${g.size}px`);
    if (el.type === 'cards') r.push(`--cols:${g.cols}`);
    return `#${el.id}{${r.join(';')}}`;
  }
  // Acomoda en una columna (vista celular): textos, botones, imágenes y bloques de arriba abajo según su orden en escritorio
  function autoStack() {
    if (S.view !== 'm') return;
    const p = page();
    const items = p.els.filter((e) => !e.shared && !e.menu && !isFloat(e) && !['rect', 'circle'].includes(e.type))
      .map((e) => ({ e, d: geoFor(e, 'd') })).sort((a, b) => a.d.y - b.d.y || a.d.x - b.d.x);
    let y = 24;
    items.forEach(({ e, d }) => {
      const full = e.type === 'stripes' || e.type === 'ticker';
      e.x = full ? 0 : 20; e.w = full ? 390 : 350; e.y = y; e.hide = false;
      if (e.type === 'text') {
        e.size = Math.min(e.size, 44);
        const t = document.createElement('div');
        t.className = 'el el-text';
        t.style.cssText = decl(e) + `;position:absolute;visibility:hidden;left:-9999px;top:0;height:auto;width:${e.w}px`;
        t.textContent = e.text;
        document.body.appendChild(t);
        e.h = Math.max(20, Math.ceil(t.scrollHeight) + 4);
        t.remove();
      } else if (e.type === 'image' || e.type === 'embed' || e.type === 'video') {
        e.h = Math.round(e.w * d.h / Math.max(1, d.w));
      } else if (e.type === 'cards') { e.cols = 1; }
      y += e.h + 16;
    });
    p.h = Math.max(300, y + 24);
  }

  const slug = (v, i) => (String(v || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'page-' + (i + 1));
  // Dos páginas con el mismo nombre se pisarían los enlaces (#nombre): se añade -2, -3…
  const uniqueName = (nm, skip) => {
    const taken = new Set(S.pages.filter((_, i) => i !== skip).map((p) => p.name));
    let n = nm, k = 2;
    while (taken.has(n)) n = nm + '-' + (k++);
    return n;
  };

  // Reglas solo de exportación: hover, estado activo (menú) y animaciones
  function fxCss(el) {
    const id = `#${el.id}`, out = [];
    const base = [];
    const anims = [];
    const dl = Number(el.delay) || 0;
    if (el.enter) anims.push(`fx-in-${el.enter} .7s cubic-bezier(.2,.8,.2,1) ${dl}s both`);
    if (el.anim) anims.push(`fx-${el.anim} ${el.spd}s ${el.anim === 'spin' || el.anim === 'flow' ? 'linear' : 'ease-in-out'} ${el.enter ? dl + 0.7 : 0}s infinite`);
    if (anims.length) base.push(`animation:${anims.join(',')}`);
    const hv = [];
    if (el.hvFill) hv.push(`background:${el.hvFill}`);
    if (el.hvColor) hv.push(`color:${el.hvColor}`, ...(el.tg ? [`-webkit-text-fill-color:${el.hvColor}`] : []));
    const lift = Number(el.lift) || 0;
    if (el.type === 'cards') {
      const ch = [];
      if (el.hvBc) ch.push(`border-color:${el.hvBc}`);
      if (el.hvShadow) ch.push(`box-shadow:${el.hvShadow}`);
      if (lift) ch.push(`transform:translateY(${-lift}px)`);
      if (ch.length) { out.push(`${id} .cd{transition:transform .25s,border-color .25s,box-shadow .25s}`); out.push(`${id} .cd:hover{${ch.join(';')}}`); }
    } else {
      if (el.hvBc) hv.push(`border-color:${el.hvBc}`);
      if (el.hvShadow) hv.push(`box-shadow:${el.hvShadow}`);
    }
    if (el.hvScale !== 100 || (lift && el.type !== 'cards')) hv.push(`transform:${[el.rot ? `rotate(${el.rot}deg)` : '', el.skew ? `skewX(${el.skew}deg)` : '', lift && el.type !== 'cards' ? `translateY(${-lift}px)` : '', el.hvScale !== 100 ? `scale(${el.hvScale / 100})` : ''].filter(Boolean).join(' ')}`);
    if (hv.length) base.push('transition:background .25s,color .25s,transform .25s,box-shadow .25s');
    if (base.length) out.push(`${id}{${base.join(';')}}`);
    if (hv.length) out.push(`${id}:hover{${hv.join(';')}}`);
    const ac = [];
    if (el.acFill) ac.push(`background:${el.acFill}`);
    if (el.acColor) ac.push(`color:${el.acColor}`, ...(el.tg ? [`-webkit-text-fill-color:${el.acColor}`] : []));
    if (ac.length) out.push(`${id}.active{${ac.join(';')}}`);
    return out;
  }

  const pageBg = (p, ex) => {
    let s = `background:${p.bg}`;
    const img = p.bgImage || p.bgUrl;
    if (img) {
      const sh = p.shade > 0 ? `linear-gradient(rgba(9,9,9,${p.shade / 100}),rgba(9,9,9,${p.shade / 100})),` : '';
      s += `;background-image:${sh}url("${img}");background-size:cover;background-position:center`;
      if (ex && p.bgFix) s += ';background-attachment:fixed';
    }
    return s;
  };

  /* ============================================================
     Historial y guardado
     ============================================================ */
  let hist = [], hi = -1, saveT;

  const snap = () => JSON.stringify(S);
  function pushHist() {
    const s = snap();
    if (hist[hi] === s) return;
    hist = hist.slice(0, hi + 1);
    hist.push(s);
    if (hist.length > 120) hist.shift();
    hi = hist.length - 1;
    updateUndo();
  }
  function updateUndo() {
    $('#undoBtn').disabled = hi <= 0;
    $('#redoBtn').disabled = hi >= hist.length - 1;
  }
  function restore(i) {
    if (i < 0 || i >= hist.length) return;
    hi = i;
    S = normalize(JSON.parse(hist[i]));
    if (cur >= S.pages.length) cur = S.pages.length - 1;
    if (sel && !findEl(sel)) sel = null;
    renderAll();
    autosave();
    updateUndo();
  }
  const undo = () => restore(hi - 1);
  const redo = () => restore(hi + 1);

  let saveMsg = 'Guardado', saveWarn = false;
  function saveState(msg, warn) {
    saveMsg = msg; saveWarn = !!warn;
    const el = $('#saveState');
    el.textContent = tx(msg);
    el.classList.toggle('warn', !!warn);
  }
  function autosave() {
    clearTimeout(saveT);
    saveState('Guardando…');
    saveT = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(S)); saveState('Guardado'); }
      catch { saveState('Sin guardar (proyecto muy pesado)', true); }
    }, 500);
  }
  function commit() {
    pushHist();
    autosave();
    renderLayersPanel();
  }

  /* ============================================================
     Render
     ============================================================ */
  const artboard = $('#artboard');
  const layer = $('#layer');
  const stageWrap = $('#stageWrap');
  const canvasArea = $('#canvasArea');
  const selBox = $('#selBox');
  const guideV = $('#guideV');
  const guideH = $('#guideH');

  function buildNode(el) {
    const n = document.createElement('div');
    n.className = 'el el-' + el.type;
    n.dataset.id = el.id;
    n.style.cssText = decl(el);
    if (el.type === 'text' || el.type === 'button' || el.type === 'ticker') n.textContent = el.text;
    if (el.type === 'search') n.innerHTML = `<input placeholder="${esc(el.text)}" tabindex="-1" style="pointer-events:none">`;
    if (el.type === 'faq') n.innerHTML = faqHtml(el);
    if (el.type === 'cards') n.innerHTML = cardsHtml(el);
    if (el.type === 'table') n.innerHTML = tableHtml(el);
    if (el.type === 'video') { n.classList.add('el-ph'); n.textContent = el.src ? '🎞 Video · ' + el.src : tx('🎞 Video: pon la ruta del .mp4 en la barra de arriba'); }
    if (el.type === 'fab') { n.classList.add('el-ph'); n.textContent = '💬 ' + el.text + tx(' (flotante)'); }
    if (el.type === 'audio') { n.classList.add('el-ph'); n.textContent = el.text + tx(' (flotante)'); }
    if (el.hide) n.classList.add('ed-hidden');
    if (el.type === 'embed') n.textContent = el.src ? '▶ Embed · ' + el.src : tx('▶ Embed: pega el enlace en la barra de arriba');
    if (el.type === 'image') {
      const i = document.createElement('img');
      i.src = el.url || el.src; i.alt = el.alt || ''; i.draggable = false;
      n.appendChild(i);
    }
    return n;
  }

  function renderLayer() {
    layer.innerHTML = '';
    page().els.forEach((el) => layer.appendChild(buildNode(el)));
  }
  function refreshNode(el) {
    const old = layer.querySelector(`[data-id="${el.id}"]`);
    const n = buildNode(el);
    if (old) old.replaceWith(n); else layer.appendChild(n);
    updateSel();
  }
  function applyBox(el) {
    const n = layer.querySelector(`[data-id="${el.id}"]`);
    if (n) {
      n.style.left = el.x + 'px'; n.style.top = el.y + 'px';
      n.style.width = el.w + 'px'; n.style.height = el.h + 'px';
    }
    updateSel();
  }

  function renderArtboard() {
    const p = page();
    artboard.style.cssText = `height:${p.h}px;${pageBg(p)}`;
    layoutStage();
  }
  function layoutStage() {
    const p = page();
    artboard.style.width = CW() + 'px';
    stageWrap.style.width = CW() * zoom + 'px';
    stageWrap.style.height = p.h * zoom + 'px';
    artboard.style.transform = `scale(${zoom})`;
    artboard.style.setProperty('--iz', String(1 / zoom));
  }

  // Selección: cuadro + manijas
  ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((d) => {
    const h = document.createElement('div');
    h.className = 'handle';
    h.dataset.dir = d;
    selBox.appendChild(h);
  });

  function updateSel() {
    const el = getSel();
    if (!el) { selBox.hidden = true; return; }
    selBox.hidden = false;
    selBox.style.left = el.x + 'px';
    selBox.style.top = el.y + 'px';
    selBox.style.width = el.w + 'px';
    selBox.style.height = el.h + 'px';
    $('#sizeLbl').textContent = `${Math.round(el.w)} × ${Math.round(el.h)}`;
  }

  function select(id) {
    sel = id;
    updateSel();
    renderLayersPanel();
    syncCtx();
  }

  /* ---------- Barra contextual ---------- */
  const fontSel = $('#cFont');
  FONTS.forEach((f) => {
    const o = document.createElement('option');
    o.value = f; o.textContent = f; o.style.fontFamily = `'${f}'`;
    fontSel.appendChild(o);
  });

  const toHex = (v) => (/^#[0-9a-f]{6}$/i.test(v) ? v : '#000000');

  function syncCtx() {
    const el = getSel();
    $('#ctxHint').hidden = !!el;
    if ($('#fxHint')) $('#fxHint').hidden = !!el;
    $('#ctxTools').hidden = !el;
    if (!el) return;

    $$('#ctxTools .grp').forEach((g) => {
      const list = g.dataset.show;
      g.hidden = (list ? !list.split(',').includes(el.type) : false) || (g.hasAttribute('data-bil') && !S.bil);
    });
    $$('#ctxTools [data-prop], #fxPanel [data-prop]').forEach((i) => {
      const v = el[i.dataset.prop];
      if (i.type === 'checkbox') { i.checked = !!v; return; }
      i.value = i.type === 'color' ? toHex(v || (i.dataset.prop === 'glow' ? GREEN : '')) : v;
    });
    $('#cBold').classList.toggle('on', el.weight >= 700);
    $('#cItalic').classList.toggle('on', !!el.italic);
    $$('#ctxTools [data-set^="align:"]').forEach((b) => b.classList.toggle('on', b.dataset.set === 'align:' + el.align));
    $('#cGlow').classList.toggle('on', !!el.glow);
  }

  function setProp(el, p, v) {
    el[p] = v;
    refreshNode(el);
  }

  $$('#ctxTools [data-prop], #fxPanel [data-prop]').forEach((inp) => {
    const prop = inp.dataset.prop;
    const liveEv = (inp.tagName === 'SELECT' || inp.type === 'checkbox') ? 'change' : 'input';
    inp.addEventListener(liveEv, () => {
      const el = getSel();
      if (!el) return;
      let v = inp.type === 'checkbox' ? inp.checked : inp.value;
      if (inp.type === 'number' || inp.type === 'range') v = parseFloat(v);
      if ((inp.type === 'number' || inp.type === 'range') && Number.isNaN(v)) return;
      setProp(el, prop, v);
      if (prop === 'glow') $('#cGlow').classList.add('on');
    });
    inp.addEventListener('change', () => commit());
  });

  $$('[data-clear]').forEach((b) => b.addEventListener('click', () => {
    const el = getSel(); if (!el) return;
    setProp(el, b.dataset.clear, ''); commit(); syncCtx();
  }));

  $$('#ctxTools [data-set]').forEach((b) => b.addEventListener('click', () => {
    const el = getSel();
    if (!el) return;
    const [p, v] = b.dataset.set.split(':');
    setProp(el, p, v);
    commit(); syncCtx();
  }));

  $('#cBold').addEventListener('click', () => {
    const el = getSel(); if (!el) return;
    setProp(el, 'weight', el.weight >= 700 ? 400 : 700); commit(); syncCtx();
  });
  $('#cItalic').addEventListener('click', () => {
    const el = getSel(); if (!el) return;
    setProp(el, 'italic', !el.italic); commit(); syncCtx();
  });
  $('#cGlow').addEventListener('click', () => {
    const el = getSel(); if (!el) return;
    setProp(el, 'glow', el.glow ? '' : ($('#cGlowColor').value || GREEN)); commit(); syncCtx();
  });
  $('#cFwd').addEventListener('click', () => moveLayer(1));
  $('#cBack').addEventListener('click', () => moveLayer(-1));
  $('#cDup').addEventListener('click', duplicateSel);
  $('#cDel').addEventListener('click', deleteSel);

  /* ---------- Acciones de elementos ---------- */
  function moveLayer(dir) {
    const els = page().els;
    const i = els.findIndex((e) => e.id === sel);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= els.length) return;
    [els[i], els[j]] = [els[j], els[i]];
    renderLayer(); updateSel(); commit();
  }
  function duplicateSel() {
    const el = getSel(); if (!el) return;
    const c = { ...JSON.parse(JSON.stringify(el)), id: 'e' + (S.nextId++), x: el.x + 24, y: el.y + 24 };
    page().els.push(c);
    renderLayer(); select(c.id); commit();
  }
  function deleteSel() {
    const el = getSel(); if (!el) return;
    page().els = page().els.filter((e) => e.id !== el.id);
    sel = null;
    renderLayer(); select(null); commit();
  }

  let addCount = 0;
  function addElement(key, over = {}) {
    const el = newEl(S, key, over);
    if (el.w > CW()) el.w = CW();
    if (S.view === 'm' && el.type === 'cards') el.cols = 1;
    if (over.x === undefined && key !== 'stripes') el.x = Math.round((CW() - el.w) / 2 + (addCount % 5) * 24);
    if (over.y === undefined) el.y = Math.round(Math.max(20, (page().h - el.h) / 2 + (addCount % 5) * 24));
    addCount++;
    page().els.push(el);
    renderLayer(); select(el.id); commit();
  }
  $$('[data-add]').forEach((b) => b.addEventListener('click', () => addElement(b.dataset.add)));

  /* ---------- Imágenes ---------- */
  function readImage(file, maxSide, cb) {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const iw = img.width || 300, ih = img.height || 200;   // SVG sin tamaño propio
        const k = Math.min(1, maxSide / Math.max(iw, ih));
        if (k === 1 && file.size < 400 * 1024) { cb(fr.result, iw, ih); return; }
        const c = document.createElement('canvas');
        c.width = Math.round(iw * k); c.height = Math.round(ih * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const keepAlpha = /png|webp|gif|svg/.test(file.type);
        cb(c.toDataURL(keepAlpha ? 'image/png' : 'image/jpeg', 0.9), c.width, c.height);
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  $('#addImgBtn').addEventListener('click', () => $('#imgInput').click());
  $('#imgInput').addEventListener('change', (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    readImage(f, 1600, (src, w, h) => {
      const k = Math.min(1, 600 / w, 500 / h);
      addElement('image', { src, w: Math.round(w * k), h: Math.round(h * k), alt: f.name });
    });
  });

  /* ---------- Panel Capas ---------- */
  function renderLayersPanel() {
    const box = $('#layersList');
    box.innerHTML = '';
    const els = page().els;
    if (!els.length) { box.innerHTML = '<p class="note">' + esc(tx('Esta página está vacía.')) + '</p>'; return; }
    [...els].reverse().forEach((el) => {
      const row = document.createElement('div');
      row.className = 'layer-item' + (el.id === sel ? ' sel' : '');
      const name = (el.type === 'text' || el.type === 'button' || el.type === 'ticker')
        ? (el.text.replace(/\s+/g, ' ').slice(0, 24) || tx('(vacío)'))
        : tx(TYPE_NAME[el.type]);
      row.innerHTML = `<span class="ic">${TYPE_ICON[el.type]}</span><span class="nm">${esc(name)}</span><span class="id">#${el.id}</span>`;
      row.addEventListener('click', () => select(el.id));
      box.appendChild(row);
    });
  }

  /* ---------- Fondo ---------- */
  const presetsBox = $('#bgPresets');
  BG_PRESETS.forEach((bg) => {
    const b = document.createElement('button');
    b.className = 'preset'; b.style.background = bg; b.title = bg;
    b.addEventListener('click', () => { page().bg = bg; page().bgImage = ''; renderArtboard(); syncBg(); commit(); });
    presetsBox.appendChild(b);
  });
  $('#bgColor').addEventListener('input', (e) => { page().bg = e.target.value; renderArtboard(); });
  $('#bgColor').addEventListener('change', () => commit());
  $('#bgImgBtn').addEventListener('click', () => $('#bgImgInput').click());
  $('#bgImgInput').addEventListener('change', (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    readImage(f, 2200, (src) => { page().bgImage = src; renderArtboard(); commit(); });
  });
  $('#bgImgClear').addEventListener('click', () => { page().bgImage = ''; renderArtboard(); commit(); });
  $('#pageH').addEventListener('input', (e) => {
    const v = clamp(parseInt(e.target.value, 10) || 720, 300, 5000);
    page().h = v; renderArtboard();
  });
  $('#pageH').addEventListener('change', () => commit());

  $('#pageTrans').addEventListener('change', (e) => { S.trans = e.target.value; commit(); });
  const switchView = (v) => { if (S.view === v) return; swapView(); renderAll(); fit(); commit(); };
  $('#viewD').addEventListener('click', () => switchView('d'));
  $('#viewM').addEventListener('click', () => switchView('m'));
  $('#autoStack').addEventListener('click', () => { autoStack(); renderAll(); fit(); commit(); });
  $('#pageName').addEventListener('input', (e) => { page().name = e.target.value; renderPagesBar(); });
  $('#pageName').addEventListener('change', () => { page().name = e_val('#pageName').trim() ? uniqueName(slug(e_val('#pageName'), cur), cur) : ''; $('#pageName').value = page().name; renderPagesBar(); commit(); });
  $('#siteTabs').addEventListener('change', (e) => { S.tabs = e.target.checked; commit(); });
  function e_val(sel) { return $(sel).value; }
  $('#pageGroup').addEventListener('input', (e) => { page().group = e.target.value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'); });
  $('#pageGroup').addEventListener('change', () => { $('#pageGroup').value = page().group; commit(); });
  $('#pageBgUrl').addEventListener('input', (e) => { page().bgUrl = e.target.value.trim(); renderArtboard(); });
  $('#pageBgUrl').addEventListener('change', commit);
  $('#pageShade').addEventListener('input', (e) => { page().shade = clamp(parseInt(e.target.value, 10) || 0, 0, 95); renderArtboard(); });
  $('#pageShade').addEventListener('change', commit);
  $('#pageBgFix').addEventListener('change', (e) => { page().bgFix = e.target.checked; commit(); });
  $('#seoZoom').addEventListener('change', (e) => { S.zoom = e.target.checked; commit(); });
  $('#seoBil').addEventListener('change', (e) => { S.bil = e.target.checked; syncCtx(); commit(); });
  $('#seoLangBtn').addEventListener('change', (e) => { S.langBtn = e.target.checked; commit(); });
  $('#seoDefLang').addEventListener('change', (e) => { S.defLang = e.target.value === 'en' ? 'en' : 'es'; commit(); });
  $('#seoLangPos').addEventListener('change', (e) => { S.langPos = e.target.value; commit(); });
  [['#seoDesc', 'desc'], ['#seoLang', 'lang'], ['#seoIcon', 'icon'], ['#seoTheme', 'tcolor'], ['#seoTitleEn', 'titleEn'], ['#seoDescEn', 'descEn']].forEach(([id, k]) => {
    $(id).addEventListener('input', (e) => { S[k] = e.target.value; });
    $(id).addEventListener('change', commit);
  });

  function syncBg() {
    const p = page();
    $('#pageName').value = p.name || '';
    $('#pageName').placeholder = 'page-' + (cur + 1);
    $('#siteTabs').checked = !!S.tabs;
    $('#bgColor').value = toHex(p.bg);
    $('#pageH').value = p.h;
    $('#pageGroup').value = p.group || '';
    $('#pageBgUrl').value = p.bgUrl || '';
    $('#pageShade').value = p.shade || 0;
    $('#pageBgFix').checked = !!p.bgFix;
  }

  /* ---------- Código extra ---------- */
  $('#customCss').addEventListener('input', (e) => { S.css = e.target.value; });
  $('#customJs').addEventListener('input', (e) => { S.js = e.target.value; });
  $('#customCss').addEventListener('change', commit);
  $('#customJs').addEventListener('change', commit);

  /* ---------- Páginas ---------- */
  function renderPagesBar() {
    const bar = $('#pagesBar');
    bar.innerHTML = '';
    S.pages.forEach((pg, i) => {
      const b = document.createElement('button');
      const inSiteMode = document.body.dataset.mode === 'site';
      b.className = 'page-tab' + (i === cur && !inSiteMode ? ' active' : '');
      b.textContent = pg.name || (tx('Página') + ' ' + (i + 1));
      b.addEventListener('click', () => {
        document.body.dataset.mode = 'design';
        cur = i; sel = null; renderAll(); fit();
        if (window.__site) window.__site.leave();
      });
      bar.appendChild(b);
    });
    const mk = (txt, title, fn) => {
      const b = document.createElement('button');
      b.className = 'tb design-only'; b.textContent = txt; b.title = title;
      b.addEventListener('click', fn);
      bar.appendChild(b);
    };
    mk('＋', tx('Añadir página'), () => {
      S.pages.push(newPage({ bg: page().bg, h: page().h }));
      cur = S.pages.length - 1; sel = null; renderAll(); fit(); commit();
    });
    mk('⧉', tx('Duplicar página'), () => {
      const copy = JSON.parse(JSON.stringify(page()));
      copy.els.forEach((e) => { e.id = 'e' + (S.nextId++); });
      if (copy.name) copy.name = uniqueName(copy.name, -1);
      S.pages.splice(cur + 1, 0, copy);
      cur++; sel = null; renderAll(); fit(); commit();
    });
    mk('🗑', tx('Eliminar página'), () => {
      if (S.pages.length < 2) { alert(tx('Necesitas al menos una página.')); return; }
      if (!confirm(tx('¿Eliminar esta página?'))) return;
      S.pages.splice(cur, 1);
      cur = Math.max(0, cur - 1); sel = null; renderAll(); fit(); commit();
    });

    // Pestaña del sitio propio: misma barra, mismas herramientas
    const st = document.createElement('button');
    st.className = 'page-tab site-tab' + (document.body.dataset.mode === 'site' ? ' active' : '');
    st.textContent = '🌐 ' + ((window.__site && window.__site.name()) || tx('Mi sitio'));
    st.title = tx('Editar tu sitio (index.html) con este mismo editor');
    st.addEventListener('click', () => { if (window.__site) window.__site.enter(); });
    bar.appendChild(st);
  }

  /* ---------- Render general ---------- */
  function renderAll() {
    $('#projTitle').value = S.title;
    $('#customCss').value = S.css;
    $('#customJs').value = S.js;
    $('#seoZoom').checked = !!S.zoom;
    $('#seoBil').checked = S.bil; $('#seoLangBtn').checked = S.langBtn; $('#seoDefLang').value = S.defLang; $('#seoLangPos').value = S.langPos;
    $('#seoTitleEn').value = S.titleEn; $('#seoDescEn').value = S.descEn;
    $('#seoDesc').value = S.desc; $('#seoLang').value = S.lang; $('#seoIcon').value = S.icon; $('#seoTheme').value = S.tcolor || '#050805';
    $('#viewD').classList.toggle('on', S.view === 'd');
    $('#viewM').classList.toggle('on', S.view === 'm');
    $('#autoStack').hidden = S.view !== 'm';
    document.body.dataset.view = S.view;
    $('#pageTrans').value = S.trans;
    renderPagesBar();
    renderArtboard();
    renderLayer();
    renderLayersPanel();
    syncBg();
    updateSel();
    syncCtx();
  }

  /* ============================================================
     Zoom
     ============================================================ */
  function setZoom(z) {
    zoom = clamp(z, 0.15, 2);
    $('#zoomRange').value = Math.round(zoom * 100);
    $('#zoomLbl').textContent = Math.round(zoom * 100) + '%';
    layoutStage();
  }
  function fit() {
    const zx = (canvasArea.clientWidth - 80) / CW();
    const zy = (canvasArea.clientHeight - 80) / page().h;
    setZoom(Math.min(zx, zy));
  }
  $('#zoomRange').addEventListener('input', (e) => setZoom(e.target.value / 100));
  $('#zoomIn').addEventListener('click', () => setZoom(zoom + 0.1));
  $('#zoomOut').addEventListener('click', () => setZoom(zoom - 0.1));
  $('#zoomFit').addEventListener('click', fit);
  canvasArea.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    setZoom(zoom * (e.deltaY < 0 ? 1.08 : 0.92));
  }, { passive: false });
  window.addEventListener('resize', () => { if (!$('#previewModal').hidden) return; });

  /* ============================================================
     Interacción: mover, redimensionar, editar texto
     ============================================================ */
  let drag = null;

  artboard.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const h = e.target.closest('.handle');
    if (h) { startResize(e, h.dataset.dir); return; }
    const n = e.target.closest('.el');
    if (!n) { select(null); return; }
    if (n.isContentEditable) return;
    select(n.dataset.id);
    startMove(e);
  });
  canvasArea.addEventListener('pointerdown', (e) => {
    if (e.target === canvasArea || e.target === stageWrap) select(null);
  });

  function snapMove(el, nx, ny) {
    const T = 6 / zoom, H = page().h;
    const xs = [0, CW() / 2, CW()], ys = [0, H / 2, H];
    page().els.forEach((o) => {
      if (o.id === el.id) return;
      xs.push(o.x, o.x + o.w / 2, o.x + o.w);
      ys.push(o.y, o.y + o.h / 2, o.y + o.h);
    });
    let gx = null, gy = null, bx = T + 1, by = T + 1;
    [nx, nx + el.w / 2, nx + el.w].forEach((v, k) => xs.forEach((t) => {
      const d = Math.abs(v - t);
      if (d < T && d < bx) { bx = d; gx = t; nx = t - [0, el.w / 2, el.w][k]; }
    }));
    [ny, ny + el.h / 2, ny + el.h].forEach((v, k) => ys.forEach((t) => {
      const d = Math.abs(v - t);
      if (d < T && d < by) { by = d; gy = t; ny = t - [0, el.h / 2, el.h][k]; }
    }));
    showGuides(gx, gy);
    return [nx, ny];
  }
  function showGuides(gx, gy) {
    guideV.style.display = gx === null ? 'none' : 'block';
    guideH.style.display = gy === null ? 'none' : 'block';
    if (gx !== null) guideV.style.left = gx + 'px';
    if (gy !== null) guideH.style.top = gy + 'px';
  }

  function startMove(e) {
    const el = getSel(); if (!el) return;
    drag = { mode: 'move', sx: e.clientX, sy: e.clientY, ox: el.x, oy: el.y, moved: false };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }
  function startResize(e, dir) {
    const el = getSel(); if (!el) return;
    e.preventDefault();
    drag = { mode: 'resize', dir, sx: e.clientX, sy: e.clientY, ox: el.x, oy: el.y, ow: el.w, oh: el.h, moved: false };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  function onPointerMove(e) {
    const el = getSel();
    if (!drag || !el) return;
    const dx = (e.clientX - drag.sx) / zoom;
    const dy = (e.clientY - drag.sy) / zoom;
    if (!drag.moved && Math.hypot(dx, dy) * zoom < 3) return;
    drag.moved = true;

    if (drag.mode === 'move') {
      let nx = drag.ox + dx, ny = drag.oy + dy;
      if (!e.altKey) [nx, ny] = snapMove(el, nx, ny);
      el.x = Math.round(nx); el.y = Math.round(ny);
    } else {
      const d = drag.dir;
      let x = drag.ox, y = drag.oy, w = drag.ow, h = drag.oh;
      if (d.includes('e')) w = drag.ow + dx;
      if (d.includes('s')) h = drag.oh + dy;
      if (d.includes('w')) { w = drag.ow - dx; x = drag.ox + dx; }
      if (d.includes('n')) { h = drag.oh - dy; y = drag.oy + dy; }
      if (e.shiftKey && d.length === 2) {
        const ratio = drag.ow / drag.oh;
        if (Math.abs(w - drag.ow) > Math.abs(h - drag.oh) * ratio) h = w / ratio; else w = h * ratio;
        if (d.includes('w')) x = drag.ox + drag.ow - w;
        if (d.includes('n')) y = drag.oy + drag.oh - h;
      }
      if (w < 12) { if (d.includes('w')) x -= 12 - w; w = 12; }
      if (h < 12) { if (d.includes('n')) y -= 12 - h; h = 12; }
      el.x = Math.round(x); el.y = Math.round(y); el.w = Math.round(w); el.h = Math.round(h);
    }
    applyBox(el);
  }
  function onPointerUp() {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    showGuides(null, null);
    if (drag && drag.moved) commit();
    drag = null;
    syncCtx();
  }

  artboard.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); });

  // Edición de texto con doble clic
  artboard.addEventListener('dblclick', (e) => {
    const n = e.target.closest('.el');
    if (!n) return;
    const el = findEl(n.dataset.id);
    if (!el || !['text', 'button', 'ticker'].includes(el.type)) return;
    startEdit(n, el);
  });

  function startEdit(n, el) {
    n.contentEditable = 'true';
    n.classList.add('editing');
    n.focus();
    const r = document.createRange();
    r.selectNodeContents(n);
    const s = window.getSelection();
    s.removeAllRanges(); s.addRange(r);

    n.addEventListener('paste', (ev) => {
      ev.preventDefault();
      const t = (ev.clipboardData || window.clipboardData).getData('text/plain');
      document.execCommand('insertText', false, t);
    });
    n.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') n.blur(); });
    n.addEventListener('blur', () => {
      n.contentEditable = 'false';
      n.classList.remove('editing');
      el.text = n.innerText.replace(/\n+$/, '');
      if (el.type === 'text' && n.scrollHeight > el.h) el.h = Math.ceil(n.scrollHeight);
      refreshNode(el);
      commit();
    }, { once: true });
  }

  /* ============================================================
     Teclado
     ============================================================ */
  let nudgeT;
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    const typing = (t.matches && t.matches('input,textarea,select')) || t.isContentEditable;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();

    if (mod && k === 'z' && !typing) { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k === 'y' && !typing) { e.preventDefault(); redo(); return; }
    if (typing) return;

    const el = getSel();
    if (mod && k === 'd' && el) { e.preventDefault(); duplicateSel(); return; }
    if (mod && k === 'c' && el) { clip = JSON.stringify(el); return; }
    if (mod && k === 'v' && clip) {
      e.preventDefault();
      const c = JSON.parse(clip);
      c.id = 'e' + (S.nextId++); c.x += 24; c.y += 24;
      page().els.push(c);
      renderLayer(); select(c.id); commit();
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && el) { e.preventDefault(); deleteSel(); return; }
    if (e.key === 'Escape') { select(null); return; }
    if (el && e.key.startsWith('Arrow')) {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      if (e.key === 'ArrowLeft') el.x -= step;
      if (e.key === 'ArrowRight') el.x += step;
      if (e.key === 'ArrowUp') el.y -= step;
      if (e.key === 'ArrowDown') el.y += step;
      applyBox(el);
      clearTimeout(nudgeT);
      nudgeT = setTimeout(commit, 400);
    }
  });

  /* ============================================================
     Panel lateral (pestañas)
     ============================================================ */
  $$('.rail__btn').forEach((b) => b.addEventListener('click', () => {
    $$('.rail__btn').forEach((x) => x.classList.toggle('active', x === b));
    $$('.pp').forEach((p) => p.classList.toggle('active', p.dataset.pp === b.dataset.panel));
  }));

  /* ============================================================
     Exportación
     ============================================================ */
  // Los enlaces normales de YouTube/Vimeo (watch?v=…, youtu.be/…) no se pueden incrustar: se convierten a su versión /embed/
  function embedUrl(u) {
    u = String(u || '').trim();
    let m = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) return 'https://www.youtube.com/embed/' + m[1];
    m = u.match(/^https?:\/\/(?:www\.)?vimeo\.com\/(?:video\/)?(\d+)/i);
    if (m) return 'https://player.vimeo.com/video/' + m[1];
    return u;
  }
  // ---- Idiomas: cada elemento puede tener su versión en inglés (en / en2 / enp) ----
  const enDef = () => S.bil && S.defLang === 'en';
  const hasEn = (el) => ['en', 'en2', 'enp'].some((k) => String(el[k] || '').trim());
  const flLabels = (t) => String(t || '').split('\n').filter((l) => l.trim()).map((l) => { const i = l.indexOf('::'); return (i < 0 ? l : l.slice(0, i)).trim(); });
  function enView(el) {
    const o = { ...el };
    if (String(el.en || '').trim()) o.text = el.en;
    if (isFloat(el)) {
      if (String(el.enp || '').trim()) o.ptitle = el.enp;
      const en = flLabels(el.en2);
      if (en.length) o.text2 = String(el.text2 || '').split('\n').filter((l) => l.trim()).map((l, i) => {
        const j = l.indexOf('::');
        return (en[i] || (j < 0 ? l : l.slice(0, j)).trim()) + (j < 0 ? '' : ' :: ' + l.slice(j + 2).trim());
      }).join('\n');
    }
    return o;
  }
  function elInner(el) {
    let inner = '';
    if (el.type === 'text' || el.type === 'button') inner = esc(el.text).replace(/\n/g, '<br>');
    if (el.type === 'ticker') inner = tickerHtml(el);
    if (el.type === 'search') inner = `<input type="search" placeholder="${esc(el.text)}" aria-label="${esc(el.text)}">`;
    if (el.type === 'faq') inner = faqHtml(el);
    if (el.type === 'cards') inner = cardsHtml(el);
    if (el.type === 'table') inner = tableHtml(el);
    if (el.type === 'embed' && el.src) inner = `<iframe src="${esc(embedUrl(el.src))}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`;
    if (el.type === 'video' && el.src) inner = `<video src="${esc(el.src)}"${el.poster ? ` poster="${esc(el.poster)}"` : ''} controls playsinline preload="none"></video>`;
    if (el.type === 'image') inner = `<img src="${esc(el.url || el.src)}" alt="${esc(el.alt || '')}">`;
    return inner;
  }

  function elHtml(el) {
    const isLink = el.link && ['text', 'button', 'image'].includes(el.type);
    const hTag = el.type === 'text' && /^(h[1-6]|p)$/.test(el.tag) ? el.tag : 'div';
    const tag = isLink ? 'a' : hTag;
    const ext = /^https?:\/\//i.test(el.link);
    const gd = geoFor(el, 'd'), gm = geoFor(el, 'm');
    const cls = `el el-${el.type}${gd.hide ? ' hd' : ''}${gm.hide ? ' hm' : ''}${el.menu ? ' menu-el' : ''}`;
    const dlAttr = el.dl ? (el.dl === 'auto' ? ' download' : ` download="${esc(el.dl)}"`) : '';
    const attrs = `id="${el.id}" class="${cls}"` +
      (isLink ? ` href="${esc(el.link)}"${dlAttr}${ext && !el.dl ? ' target="_blank" rel="noopener"' : ''}` : '');
    const inner = elInner(enDef() ? enView(el) : el);
    return `  <${tag} ${attrs}>${inner}</${tag}>`;
  }

  function buildExport() {
    const css = ['/* Generado con Builder */', RESET_CSS, ELEMENT_CSS, FX_CSS];
    const allEls = S.pages.flatMap((p) => p.els);
    const floats = allEls.filter(isFloat);
    const sharedEls = allEls.filter((e) => e.shared && !isFloat(e));
    const hasShared = sharedEls.length > 0;
    const sgs = [...new Set(sharedEls.map((e) => e.sg || ''))];
    const groups = {};
    S.pages.forEach((p, i) => { groups['page-' + (i + 1)] = p.group || ''; });
    if (S.tabs) css.push('.page{display:none}.page.on{display:block}');
    if (hasShared) css.push(`.shared{position:absolute;top:0;left:0;width:${W}px;height:0;z-index:50}`);
    const mob = [];
    S.pages.forEach((p, i) => {
      css.push(`#page-${i + 1}{height:${pageH(p, 'd')}px;${pageBg(p, true)}}`);
      mob.push(`#page-${i + 1}{height:${pageH(p, 'm')}px}`);
      p.els.forEach((el) => {
        if (isFloat(el)) { css.push(...floatCss(el)); return; }
        css.push(`#${el.id}{${decl(viewEl(el, 'd'))}}`); css.push(...fxCss(el)); mob.push(mobileRule(el));
      });
    });
    if (floats.length) css.push(FLOAT_CSS);
    if (S.bil && S.langBtn) css.push(LANG_CSS);
    if (S.zoom) css.push('.zm .site{position:relative}\n.zm .shared{position:fixed}');
    css.push(EXPORT_CSS);
    if (S.tabs && S.trans !== 'none') css.push(TRANS_CSS[S.trans] || '');
    css.push(`@media (max-width:760px){\n.site,.page,.shared{width:390px}\n${mob.join('\n')}\n}`);
    if (S.css.trim()) css.push('/* CSS personalizado */\n' + S.css);

    const body = sgs.map((g, i) => `<div class="shared" id="shared-${i + 1}" data-sg="${esc(g)}">\n${sharedEls.filter((e) => (e.sg || '') === g).map(elHtml).join('\n')}\n</div>\n`).join('') +
      S.pages.map((p, i) =>
        `<section class="page${S.tabs && i === 0 ? ' on' : ''}" id="page-${i + 1}">\n${p.els.filter((e) => !e.shared && !isFloat(e)).map(elHtml).join('\n')}\n</section>`
      ).join('\n');
    const floatOut = (el) => {
      let out = floatHtml(enDef() ? enView(el) : el);
      if (S.bil && hasEn(el)) {
        const e = enView(el);
        const d = { es: { b: el.text, t: el.ptitle, l: flLabels(el.text2) }, en: { b: e.text, t: e.ptitle, l: flLabels(e.text2) } };
        out = out.replace(`<div id="${el.id}"`, () => `<div id="${el.id}" data-fl="${esc(JSON.stringify(d))}"`);
      }
      return out;
    };
    const langHtml = S.bil && S.langBtn ? `  <div class="fl-lang pos-${S.langPos}" role="group" aria-label="Language / Idioma"><button type="button" data-l="es">ES</button><button type="button" data-l="en">EN</button></div>` : '';
    const floatBody = (floats.length || langHtml) ? '\n' + [...floats.map((f) => floatOut(f)), langHtml].filter(Boolean).join('\n') : '';

    const alias = {};
    S.pages.forEach((p, i) => { alias[slug(p.name, i)] = 'page-' + (i + 1); });

    // Textos en los dos idiomas: id -> {es, en} (se intercambian al cambiar de idioma)
    const i18n = {};
    if (S.bil) allEls.forEach((el) => {
      if (isFloat(el) || !String(el.en || '').trim() || ['rect', 'circle', 'stripes', 'image', 'embed', 'video'].includes(el.type)) return;
      i18n[el.id] = { es: elInner(el), en: elInner(enView(el)) };
    });
    const meta = { t: { es: S.title, en: S.titleEn || S.title }, d: { es: S.desc, en: S.descEn || S.desc } };

    const js = `(function () {
  var site = document.getElementById('site');
  var W = ${W};
  var TABS = ${S.tabs ? 'true' : 'false'};
  var ALIAS = ${JSON.stringify(alias)};
  var GROUPS = ${JSON.stringify(groups)};
  var BIL = ${S.bil ? 'true' : 'false'};
  var I18N = ${JSON.stringify(i18n)};
  var META = ${JSON.stringify(meta)};
  var LANG = '${S.defLang}';
  var curTag = 'all';
  var scale = 1;
  var Z = ${S.zoom ? 'true' : 'false'} && !!(window.CSS && CSS.supports && CSS.supports('zoom', '1'));
  if (Z) document.documentElement.classList.add('zm');

  function fit() {
    W = window.innerWidth <= 760 ? 390 : ${W};
    scale = window.innerWidth / W;
    if (Z) { site.style.zoom = scale; return; }
    site.style.transform = 'scale(' + scale + ')';
    document.body.style.height = (site.offsetHeight * scale) + 'px';
  }

  function resolve(href) {
    var h = (href || '').replace(/^#/, '');
    if (!h) return null;
    if (ALIAS[h]) return ALIAS[h];
    var t = document.getElementById(h);
    return t && t.classList.contains('page') ? h : null;
  }

  function show(id) {
    var pages = document.querySelectorAll('.page');
    for (var i = 0; i < pages.length; i++) pages[i].classList.toggle('on', pages[i].id === id);
    var shs = document.querySelectorAll('.shared');
    for (var s = 0; s < shs.length; s++) shs[s].style.display = ((shs[s].getAttribute('data-sg') || '') === (GROUPS[id] || '')) ? '' : 'none';
    document.body.classList.remove('menu-open');
    var links = document.querySelectorAll('a.el');
    for (var j = 0; j < links.length; j++) {
      var hr = links[j].getAttribute('href') || '';
      if (hr.indexOf('#filter:') === 0 || hr.indexOf('#sort:') === 0) continue;
      links[j].classList.toggle('active', resolve(hr) === id);
    }
    fit();
    window.scrollTo(0, 0);
  }

  function applyFl(f, d) {
    if (!d) return;
    var b = f.querySelector('.fl-btn'), t = f.querySelector('.fl-head strong'), as = f.querySelectorAll('.fl-panel a'), i;
    if (b && d.b != null && b.firstChild && b.firstChild.nodeType === 3) b.firstChild.nodeValue = d.b;
    if (t && d.t != null) t.textContent = d.t;
    for (i = 0; i < as.length; i++) if (d.l && d.l[i] != null && as[i].firstChild && as[i].firstChild.nodeType === 3) as[i].firstChild.nodeValue = d.l[i];
  }
  function setLang(l, keep) {
    if (l === 'toggle') l = LANG === 'es' ? 'en' : 'es';
    if (l !== 'es' && l !== 'en') l = 'es';
    LANG = l;
    document.documentElement.lang = l;
    for (var id in I18N) { var n = document.getElementById(id); if (n && I18N[id][l] != null) n.innerHTML = I18N[id][l]; }
    var fls = document.querySelectorAll('.fl[data-fl]'), i;
    for (i = 0; i < fls.length; i++) { try { applyFl(fls[i], JSON.parse(fls[i].getAttribute('data-fl'))[l]); } catch (err) {} }
    if (META.t[l]) document.title = META.t[l];
    var md = document.querySelector('meta[name="description"]');
    if (md && META.d[l]) md.setAttribute('content', META.d[l]);
    var ls = document.querySelectorAll('a[href^="#lang:"]');
    for (i = 0; i < ls.length; i++) { var lh = ls[i].getAttribute('href').slice(6); if (lh !== 'toggle') ls[i].classList.toggle('active', lh === l); }
    var bs = document.querySelectorAll('.fl-lang button');
    for (i = 0; i < bs.length; i++) { var on = bs[i].getAttribute('data-l') === l; bs[i].classList.toggle('on', on); bs[i].setAttribute('aria-pressed', on ? 'true' : 'false'); }
    if (!keep) { try { localStorage.setItem('bld-lang', l); } catch (err) {} }
    if (document.querySelector('.cd')) filter(curTag);
    fit();
  }

  function filter(tag) {
    tag = (tag || 'all').toLowerCase();
    curTag = tag;
    var cards = document.querySelectorAll('.cd');
    for (var i = 0; i < cards.length; i++) {
      var tags = (cards[i].getAttribute('data-tag') || '').toLowerCase().split(',').map(function (t) { return t.trim(); });
      cards[i].hidden = !(tag === 'all' || tags.indexOf(tag) > -1);
    }
    var links = document.querySelectorAll('a[href^="#filter:"]');
    for (var j = 0; j < links.length; j++) links[j].classList.toggle('active', links[j].getAttribute('href').slice(8).toLowerCase() === tag);
  }

  function sortCards(mode) {
    var boxes = document.querySelectorAll('.el-cards');
    for (var b = 0; b < boxes.length; b++) {
      var box = boxes[b], cs = [].slice.call(box.children);
      cs.forEach(function (c, i) { if (c.getAttribute('data-i') === null) c.setAttribute('data-i', i); });
      cs.sort(function (p, q) {
        if (mode === 'orig') return p.getAttribute('data-i') - q.getAttribute('data-i');
        var x = ((p.querySelector('b') || p).textContent || '').toLowerCase(), y = ((q.querySelector('b') || q).textContent || '').toLowerCase();
        return mode === 'za' ? y.localeCompare(x) : x.localeCompare(y);
      });
      cs.forEach(function (c) { box.appendChild(c); });
    }
    var ls = document.querySelectorAll('a[href^="#sort:"]');
    for (var j = 0; j < ls.length; j++) ls[j].classList.toggle('active', ls[j].getAttribute('href').slice(6) === mode);
  }
  document.addEventListener('input', function (e) {
    if (!e.target.closest || !e.target.closest('.el-search')) return;
    var q = e.target.value.toLowerCase().trim(), cs = document.querySelectorAll('.cd');
    for (var i = 0; i < cs.length; i++) cs[i].classList.toggle('qh', !!q && cs[i].textContent.toLowerCase().indexOf(q) < 0);
  });
  document.addEventListener('click', function (e) {
    var lg = e.target.closest('a[href^="#lang:"]');
    if (lg) { e.preventDefault(); setLang(lg.getAttribute('href').slice(6)); return; }
    var lb = e.target.closest('.fl-lang button');
    if (lb) { e.stopPropagation(); setLang(lb.getAttribute('data-l')); return; }
    var so = e.target.closest('a[href^="#sort:"]');
    if (so) { e.preventDefault(); sortCards(so.getAttribute('href').slice(6)); return; }
    if (e.target.closest('a[href="#toggle-menu"]')) { e.preventDefault(); document.body.classList.toggle('menu-open'); return; }
    var f = e.target.closest('a[href^="#filter:"]');
    if (f) { e.preventDefault(); filter(f.getAttribute('href').slice(8)); return; }
    if (document.body.classList.contains('menu-open') && e.target.closest('a.menu-el')) document.body.classList.remove('menu-open');
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (TABS && resolve(href)) {
      e.preventDefault();
      if (location.hash !== href) location.hash = href; else show(resolve(href));
      return;
    }
    var target = null;
    try { target = href.length > 1 ? document.querySelector(href) : null; } catch (err) { target = null; }
    if (!target && ALIAS[href.slice(1)]) target = document.getElementById(ALIAS[href.slice(1)]);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: Z ? target.getBoundingClientRect().top + window.scrollY : target.offsetTop * scale, behavior: 'smooth' });
  });

  if (TABS) {
    window.addEventListener('hashchange', function () { show(resolve(location.hash) || 'page-1'); });
  }

  var sharedAll = document.querySelectorAll('.shared');
  if (sharedAll.length && !Z) window.addEventListener('scroll', function () { for (var s = 0; s < sharedAll.length; s++) sharedAll[s].style.transform = 'translateY(' + (window.scrollY / scale) + 'px)'; });

  Array.prototype.forEach.call(document.querySelectorAll('.fl'), function (f) {
    var btn = f.querySelector('.fl-btn'), pn = f.querySelector('.fl-panel'), x = f.querySelector('.fl-x');
    function set(o) { f.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); pn.setAttribute('aria-hidden', o ? 'false' : 'true'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!f.classList.contains('open')); });
    if (x) x.addEventListener('click', function () { set(false); });
    pn.addEventListener('click', function (e) { e.stopPropagation(); if (e.target.closest('a')) set(false); });
    document.addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    var au = f.querySelector('audio');
    if (au) {
      var key = 'bld-audio-' + f.id, mute = f.querySelector('.fl-mute'), vol = f.querySelector('input[type=range]');
      var sv = NaN, sm = '';
      try { sv = parseFloat(localStorage.getItem(key + '-v')); sm = localStorage.getItem(key + '-m'); } catch (e) {}
      if (isNaN(sv) || sv < 0 || sv > 1) sv = 0.4;
      au.volume = sv; au.muted = sm === '1';
      var last = sv > 0 ? sv : 0.4;
      var silent = function () { return au.muted || au.volume === 0; };
      var sync = function () { var s = silent() ? 0 : Math.round(au.volume * 100); vol.value = s; mute.textContent = silent() ? '🔇' : '🔊'; mute.setAttribute('aria-pressed', silent() ? 'true' : 'false'); };
      var save = function () { try { localStorage.setItem(key + '-v', au.volume); localStorage.setItem(key + '-m', au.muted ? '1' : '0'); } catch (e) {} };
      var play = function () { if (!au.getAttribute('src')) return; var p = au.play(); if (p && p.catch) p.catch(function () {}); };
      sync();
      ['click', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, play, { once: true }); });
      mute.addEventListener('click', function () { if (silent()) { au.muted = false; if (au.volume === 0) au.volume = last; } else { au.muted = true; } save(); sync(); });
      vol.addEventListener('input', function () { var v = vol.value / 100; au.volume = v; au.muted = v === 0; if (v > 0) last = v; save(); sync(); });
    }
  });

  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  fit();
  if (document.querySelector('.cd')) filter('all');
  if (BIL) {
    var saved = null;
    try { saved = localStorage.getItem('bld-lang'); } catch (err) {}
    setLang(saved === 'es' || saved === 'en' ? saved : LANG, true);
  }
  if (TABS) show(resolve(location.hash) || 'page-1');
})();
${S.js.trim() ? '\n/* JS personalizado */\n' + S.js + '\n' : ''}`;

    const iconTag = !S.icon ? '' : (/[.\/]/.test(S.icon)
      ? `\n<link rel="icon" href="${esc(S.icon)}">`
      : `\n<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${S.icon}</text></svg>`)}">`);
    const head = (extra) => `<!DOCTYPE html>
<html lang="${esc(S.bil ? S.defLang : (S.lang || 'es'))}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(enDef() && S.titleEn ? S.titleEn : S.title)}</title>${(enDef() && S.descEn ? S.descEn : S.desc) ? `\n<meta name="description" content="${esc(enDef() && S.descEn ? S.descEn : S.desc)}">` : ''}${S.tcolor ? `\n<meta name="theme-color" content="${esc(S.tcolor)}">` : ''}${iconTag}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${GFONTS}" rel="stylesheet">
${extra}
</head>
<body>
<div class="site" id="site">
${body}
</div>${floatBody}`;

    const cssText = css.join('\n');
    return {
      css: cssText,
      js,
      html3: head('<link rel="stylesheet" href="styles.css">') + '\n<script src="script.js"></script>\n</body>\n</html>\n',
      html1: head(`<style>\n${cssText}\n</style>`) + `\n<script>\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>\n</body>\n</html>\n`
    };
  }

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  $('#exportBtn').addEventListener('click', () => { $('#exportDialog').hidden = false; });
  $('#expClose').addEventListener('click', () => { $('#exportDialog').hidden = true; });
  $('#exportDialog').addEventListener('click', (e) => { if (e.target.id === 'exportDialog') e.currentTarget.hidden = true; });

  $('#exp3').addEventListener('click', () => {
    const x = buildExport();
    download('index.html', x.html3, 'text/html');
    setTimeout(() => download('styles.css', x.css, 'text/css'), 300);
    setTimeout(() => download('script.js', x.js, 'text/javascript'), 600);
    $('#exportDialog').hidden = true;
  });
  $('#exp1').addEventListener('click', () => {
    download('sitio.html', buildExport().html1, 'text/html');
    $('#exportDialog').hidden = true;
  });

  /* ---------- Vista previa ---------- */
  const prevFrame = $('#prevFrame');
  $('#previewBtn').addEventListener('click', () => {
    prevFrame.srcdoc = buildExport().html1;
    prevFrame.classList.remove('mobile');
    $('#previewModal').hidden = false;
  });
  $('#closePreview').addEventListener('click', () => { $('#previewModal').hidden = true; prevFrame.srcdoc = ''; });
  $('#devDesk').addEventListener('click', () => prevFrame.classList.remove('mobile'));
  $('#devMob').addEventListener('click', () => prevFrame.classList.add('mobile'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#previewModal').hidden) $('#closePreview').click();
  });

  /* ---------- Guardar / abrir proyecto ---------- */
  $('#saveProj').addEventListener('click', () => {
    const name = (S.title || 'proyecto').replace(/[^\w\-]+/g, '_');
    download(name + '.json', JSON.stringify(S), 'application/json');
  });
  $('#openProj').addEventListener('click', () => $('#projInput').click());
  $('#projInput').addEventListener('change', async (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!validState(data)) throw new Error('formato');
      S = normalize(data); cur = 0; sel = null;
      hist = []; hi = -1; pushHist();
      renderAll(); fit(); autosave();
    } catch { alert(tx('No se pudo abrir el archivo: no es un proyecto válido.')); }
  });

  $('#newBtn').addEventListener('click', () => {
    if (!confirm(tx('¿Empezar un proyecto nuevo? Guarda el actual antes si lo quieres conservar.'))) return;
    S = normalize(starter()); cur = 0; sel = null;
    hist = []; hi = -1; pushHist();
    renderAll(); fit(); autosave();
  });

  $('#projTitle').addEventListener('input', (e) => { S.title = e.target.value; });
  $('#projTitle').addEventListener('change', commit);
  $('#undoBtn').addEventListener('click', undo);
  $('#redoBtn').addEventListener('click', redo);

  /* ---------- Tema claro / oscuro (modo simple, sin efectos) ---------- */
  const THEME_KEY = 'builder-theme';
  const applyTheme = (t) => {
    document.documentElement.setAttribute('data-theme', t);
    $('#themeBtn').textContent = tx(t === 'dark' ? '☀ Tema' : '☾ Tema');
  };
  let theme = 'dark';
  try { theme = localStorage.getItem(THEME_KEY) || 'dark'; } catch { /* sin almacenamiento */ }
  applyTheme(theme);
  $('#themeBtn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* sin almacenamiento */ }
  });

  /* ============================================================
     Inicio
     ============================================================ */
  // Al cambiar el idioma del editor: se redibuja lo que genera el JS (el HTML estático lo traduce builder-i18n.js)
  if (window.__i18n) window.__i18n.onChange(() => {
    applyTheme(theme);
    saveState(saveMsg, saveWarn);
    if (document.body.dataset.mode === 'site') renderPagesBar(); else renderAll();
  });

  window.__builder = { renderAll, renderPagesBar, updateUndo, fit };
  renderAll();
  pushHist();
  requestAnimationFrame(fit);
  window.addEventListener('beforeunload', () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* sin espacio */ }
  });
})();
