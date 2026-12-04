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
