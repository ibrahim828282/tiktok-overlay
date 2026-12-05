// اتصال الودجت بالبرنامج اللي على جهاز الستريمر.
// - لو الصفحة مفتوحة من السيرفر نفسه (localhost) → نفس المصدر.
// - لو مفتوحة من رابط عام ثابت (مثل GitHub Pages) → تتصل بالبرنامج على هذا الجهاز: http://127.0.0.1:3000
//   (?port=4000 لو البرنامج على منفذ ثاني)
(function () {
  const params = new URLSearchParams(location.search);
  const host = location.hostname;
  const port = Number(params.get('port')) || 3000;
  const sameOrigin = (host === 'localhost' || host === '127.0.0.1' || host === '[::1]')
    && location.protocol === 'http:' && Number(location.port || 80) === port;
  window.SERVER = sameOrigin ? '' : `http://127.0.0.1:${port}`;
  // رابط ملف من البرنامج (فيديو/صوت/صورة الأكشنات)
  window.serverUrl = (p) => (/^https?:/.test(p) ? p : window.SERVER + p);
  window.connect = () => (sameOrigin ? io() : io(window.SERVER, { transports: ['websocket'] }));

  // ألوان الودجت: ?color=pink|cyan|gold|green|red|white أو ?c1=#hex&c2=#hex (لون مخصص)
  const COLORS = { pink: ['#ec4899', '#a855f7'], cyan: ['#22d3ee', '#3b82f6'], gold: ['#facc15', '#f97316'],
    green: ['#4ade80', '#14b8a6'], red: ['#fb7185', '#e11d48'], white: ['#f5f5f5', '#a1a1aa'] };
  const hex = (v) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : null);
  let [c1, c2] = COLORS[params.get('color')] || COLORS.pink;
  if (hex(params.get('c1'))) { c1 = hex(params.get('c1')); c2 = hex(params.get('c2')) || c1; }
  window.THEME = { c1, c2 };
  document.documentElement.style.setProperty('--c1', c1);
  document.documentElement.style.setProperty('--c2', c2);
  // ---- إعدادات المظهر العامة (من نافذة ⚙ في اللوحة) ----
  // النِّسب بالمية: zm حجم الودجت، ts حجم الأسماء والأرقام، tts حجم العنوان، avs حجم الصورة، rh المسافة بين الصفوف
  // nc/vc لون الاسم/الرقم، op شفافية الخلفية، font نوع الخط، dir=ltr الاتجاه، notitle إخفاء العنوان،
  // frm إطار حول الصورة، noanim بدون حركة
  const pct = (k, lo, hi) => { const v = params.get(k); const n = Number(v); return v != null && v !== '' && n >= lo && n <= hi ? n / 100 : null; };
  const root = document.documentElement, css = [];
  const look = window.LOOK = {
    zm: pct('zm', 30, 300), ts: pct('ts', 30, 300), tts: pct('tts', 30, 300), avs: pct('avs', 30, 300),
    rh: pct('rh', 20, 400), op: pct('op', 0, 100),
  };
  const FONTS = { tahoma: 'Tahoma', arial: 'Arial', segoe: "'Segoe UI'", sakkal: "'Sakkal Majalla'", trad: "'Traditional Arabic'",
    simple: "'Simplified Arabic'", typeset: "'Arabic Typesetting'", aldhabi: 'Aldhabi', courier: "'Courier New'", georgia: 'Georgia' };
  if (FONTS[params.get('font')]) css.push(`body, body * { font-family: ${FONTS[params.get('font')]}, Tahoma, sans-serif !important; }`);
  if (params.get('dir') === 'ltr') root.dir = 'ltr';
  let hasNc = false, hasVc = false;
  for (const k of ['nc', 'vc']) {
    const h = params.get(k);
    if (/^[0-9a-f]{6}$/i.test(h || '')) { root.style.setProperty('--' + k, '#' + h); if (k === 'nc') hasNc = true; else hasVc = true; }
  }
  if (hasNc) css.push('.name, .nm { color: var(--nc) !important; }');
  if (hasVc) css.push('.val, .coins, .sc { color: var(--vc) !important; }');
  if (look.ts) css.push(`.name, .val, .nm, .sub, .gname, .coins { zoom: ${look.ts}; }`);
  if (look.tts) css.push(`#title, .title, .ttl, .label { zoom: ${look.tts}; }`);
  if (look.avs) css.push(`.av { zoom: ${look.avs}; }`);
  if (look.rh) css.push(`ol > li { padding-top: calc(.45vw * ${look.rh}) !important; padding-bottom: calc(.45vw * ${look.rh}) !important; }`);
  if (look.op != null) root.style.setProperty('--bgo', look.op);
  if (params.get('notitle') === '1') css.push('#title, .title, .ttl { display: none !important; }');
  if (params.get('noanim') === '1') css.push('*, *::before, *::after { animation: none !important; transition: none !important; }');
  // إطارات الصورة (تصميمنا): ذهبي، نيون، قوس قزح، ناري، جليدي، مزدوج، بدون
  const FRM = {
    none: 'border: 0 !important; box-shadow: none !important;',
    gold: 'border: .22vw solid #fbbf24 !important; box-shadow: 0 0 0 .1vw #7c4a03, 0 0 .9vw #f59e0b !important;',
    neon: 'border: .2vw solid var(--c1) !important; box-shadow: 0 0 0 .14vw var(--c2), 0 0 1.2vw var(--c1), inset 0 0 .6vw var(--c1) !important;',
    rainbow: 'border: .24vw solid transparent !important; background: linear-gradient(#1a0b2e, #1a0b2e) padding-box, conic-gradient(from var(--fa, 0deg), #f43f5e, #facc15, #4ade80, #22d3ee, #a855f7, #f43f5e) border-box !important; animation: frmspin 3s linear infinite !important;',
    fire: 'border: .2vw solid #ff7a1a !important; box-shadow: 0 0 .5vw #ff3d00, 0 -.3vw 1vw #ffb020, 0 0 1.6vw #ff3d00 !important; animation: frmfire 1.1s ease-in-out infinite alternate !important;',
    ice: 'border: .2vw solid #e0f7ff !important; box-shadow: 0 0 0 .12vw #38bdf8, 0 0 1.1vw #7dd3fc, inset 0 0 .5vw #bae6fd !important;',
    double: 'border: .14vw solid #fff !important; box-shadow: 0 0 0 .2vw var(--c1), 0 0 0 .34vw #fff, 0 0 1vw var(--c2) !important;',
  };
  const frm = params.get('frm');
  if (FRM[frm]) {
    css.push(`.av { ${FRM[frm]} }`);
    if (frm === 'rainbow') css.push('@property --fa { syntax: "<angle>"; inherits: false; initial-value: 0deg; } @keyframes frmspin { to { --fa: 360deg; } }');
    if (frm === 'fire') css.push('@keyframes frmfire { to { box-shadow: 0 0 .7vw #ff3d00, 0 -.5vw 1.4vw #ffd166, 0 0 2vw #ff5e00; } }');
  }
  if (css.length) {
    const st = document.createElement('style'); st.textContent = css.join('\n');
    (document.head || root).append(st);
  }
  // حجم الودجت كامل (برّا المشهد بس؛ داخل المشهد المربع هو اللي يحدد الحجم)
  if (look.zm && params.get('embed') !== '1') {
    const z = () => { const e = document.querySelector('[data-ew]'); if (e) e.style.zoom = look.zm; };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', z); else z();
  }
  // صورة/حرف بديل لصاحب الحدث
  window.avatarEl = (u, cls) => {
    let e;
    if (u?.avatar) { e = document.createElement('img'); e.src = u.avatar; e.referrerPolicy = 'no-referrer';
      e.onerror = () => { const d = document.createElement('div'); d.className = cls; d.textContent = (u.nickname || '?').charAt(0); e.replaceWith(d); };
    } else { e = document.createElement('div'); e.textContent = (u?.nickname || '?').charAt(0); }
    e.className = cls;
    return e;
  };

  // وضع embed=1 (داخل المشهد): الودجت كامل يتصغّر/يتكبّر على قد مربعه (بالعرض والطول)
  // بدون ما ينقص منه شي، ويتوسّط المربع. التكبير على <body> عشان ما يتعارض مع أنيميشن الودجت.
  if (params.get('embed') === '1') {
    let el = null, raf = 0;
    const fit = () => {
      raf = 0;
      const W = innerWidth, H = innerHeight;
      const w0 = el.offsetWidth, h0 = el.offsetHeight; // مقاس الودجت الطبيعي (ما يتأثر بالتكبير)
      if (!w0 || !h0 || !W || !H) return;
      const z = Math.min(W / w0, H / h0);
      const dx = (W - w0 * z) / 2, dy = (H - h0 * z) / 2;
      document.body.style.transform = `translate(${dx}px, ${dy}px) scale(${z})`;
    };
    const later = () => { if (!raf) raf = requestAnimationFrame(fit); };
    const apply = () => {
      el = document.querySelector('[data-ew]');
      if (!el) return;
      const ew = Number(el.dataset.ew) || 100;
      Object.assign(document.body.style, { position: 'relative', margin: '0', width: '100vw', height: '100vh',
        overflow: 'visible', transformOrigin: '0 0' });
      document.documentElement.style.overflow = 'hidden';
      Object.assign(el.style, {
        position: 'absolute', top: '0', left: '0', right: 'auto', bottom: 'auto', margin: '0',
        width: `${ew}vw`, minWidth: '0', maxWidth: 'none', transform: 'none',
      });
      if ('efill' in el.dataset) { el.style.height = `${ew}vh`; el.style.maxHeight = 'none'; }
      fit();
      addEventListener('resize', later);
      // المحتوى يتغيّر (أسماء جديدة، سطور…) → نعيد الحساب عشان ما ينقص شي
      new MutationObserver(later).observe(el, { childList: true, subtree: true, characterData: true });
      document.fonts?.ready.then(later);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
  }
})();
