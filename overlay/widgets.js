// قائمة الودجات المشتركة بين اللوحة وصفحة المشهد.
// rel = مسار الودجت داخل مجلد overlay. size = الحجم الافتراضي في المشهد (بكسل على أساس 1920×1080).
// sim = نوع الحدث الوهمي لزر «تجربة».
(function () {
  const g = (group, items) => items.map((w) => ({ group, ...w }));
  const screens = Array.from({ length: 8 }, (_, i) => ({
    key: `screen-${i + 1}`, icon: '🖥️', name: `شاشة ${i + 1}`, rel: `screen?n=${i + 1}`, size: [1000, 760], sim: 'gift',
    desc: `تعرض الأكشنات اللي اخترت لها «شاشة ${i + 1}». خلّ «تشغيل الصوت» شغّال.`,
  }));
  window.WIDGETS = [
    ...g('التنبيهات', [
      { key: 'alerts', icon: '🔔', name: 'التنبيهات الرئيسية', rel: 'alerts', size: [1100, 420], sim: 'gift',
        desc: 'بطاقة لكل هدية (وبطاقة ذهبية للهدايا الغالية)، متابعة، اشتراك، مشاركة، ولايكات. تطلع وحدة وحدة بالطابور.' },
      { key: 'last-follow', icon: '➕', name: 'آخر متابع', rel: 'last?type=follow', titled: 1, size: [520, 100], sim: 'follow', desc: 'صورة واسم آخر واحد تابعك.' },
      { key: 'last-gift', icon: '🎁', name: 'آخر هدية', rel: 'last?type=gift', titled: 1, size: [520, 100], sim: 'gift', desc: 'آخر داعم مع اسم الهدية وصورتها وعددها.' },
      { key: 'last-like', icon: '❤️', name: 'آخر لايك', rel: 'last?type=like', titled: 1, size: [520, 100], sim: 'like', desc: 'آخر واحد كبس لايك.' },
      { key: 'last-chat', icon: '💬', name: 'آخر تعليق', rel: 'last?type=chat', titled: 1, size: [520, 100], sim: 'chat', desc: 'آخر تعليق وصاحبه.' },
    ]),
    ...g('التصنيفات', [
      { key: 'top-gifters', icon: '👑', name: 'أكبر الداعمين', rel: 'top?board=gifters', titled: 1, size: [420, 330], sim: 'gift', desc: 'أعلى 5 بالعملات في البث الحالي.' },
      { key: 'top-likers', icon: '👍', name: 'أكثر الكبّاسين', rel: 'top?board=likers', titled: 1, size: [420, 330], sim: 'like', desc: 'أعلى 5 باللايكات في البث الحالي.' },
      { key: 'top-sharers', icon: '🔁', name: 'أكثر المشاركين', rel: 'top?board=sharers', titled: 1, size: [420, 330], sim: 'share', desc: 'أعلى 5 بالمشاركات في البث الحالي.' },
    ]),
    ...g('الأحداث المباشرة', [
      { key: 'chat', icon: '💬', name: 'التعليقات المباشرة', rel: 'chat', size: [520, 560], sim: 'chat', desc: 'آخر التعليقات بصور أصحابها، تتحدث لحظة بلحظة.' },
      { key: 'events', icon: '📢', name: 'كل الأحداث', rel: 'chat?mode=events', size: [520, 560], sim: 'follow', desc: 'التعليقات والهدايا والمتابعات والمشاركات في قائمة وحدة ملونة.' },
    ]),
    ...g('الأهداف', [
      { key: 'goal-coins', icon: '🎯', name: 'هدف الهدايا', rel: 'goal?type=coins', size: [800, 140], goal: 1, sim: 'gift', desc: 'شريط يمتلي مع العملات لين يوصل الهدف.' },
      { key: 'goal-likes', icon: '❤️', name: 'هدف اللايكات', rel: 'goal?type=likes', size: [800, 140], goal: 1, sim: 'like', desc: 'شريط يمتلي مع اللايكات.' },
      { key: 'goal-follows', icon: '👤', name: 'هدف المتابعة', rel: 'goal?type=follows', size: [800, 140], goal: 1, sim: 'follow', desc: 'شريط يمتلي مع المتابعين الجدد.' },
    ]),
    ...g('شاشات الأكشنات', screens),
  ];
  // خيارات كل ودجت في المشهد: العنوان (للي عنده عنوان) + الشكل واللون (للأهداف)
  const GOAL_STYLES = [
    { v: 'bar', name: 'شريط', ar: 0.175 },
    { v: 'pill', name: 'كبسولة', ar: 0.13 },
    { v: 'line', name: 'خط رفيع', ar: 0.13 },
    { v: 'ring', name: 'دائرة', ar: 1.3 },
  ];
  // ألوان جاهزة (c = الأساسي، c2 = الثاني). وتقدر تختار أي لون من «لون مخصص».
  window.WIDGET_COLORS = [
    { v: 'pink', name: 'وردي', c: '#ec4899', c2: '#a855f7' }, { v: 'cyan', name: 'سماوي', c: '#22d3ee', c2: '#3b82f6' },
    { v: 'gold', name: 'ذهبي', c: '#facc15', c2: '#f97316' }, { v: 'green', name: 'أخضر', c: '#4ade80', c2: '#14b8a6' },
    { v: 'red', name: 'أحمر', c: '#fb7185', c2: '#e11d48' }, { v: 'white', name: 'أبيض', c: '#f5f5f5', c2: '#a1a1aa' },
  ];
  for (const w of window.WIDGETS) {
    if (w.goal) { w.titled = 1; w.styles = GOAL_STYLES; w.colors = 1; w.target = 1; }
  }
  window.widgetByKey = (k) => window.WIDGETS.find((w) => w.key === k);
  // رابط ودجت في المشهد مع خياراته (العنوان/الشكل/اللون)
  window.layerSrc = (w, opts = {}, extra = '') => {
    let q = '';
    if (w.titled && opts.title) q += '&title=' + encodeURIComponent(opts.title);
    if (w.styles && opts.style) q += '&style=' + encodeURIComponent(opts.style);
    if (w.colors && opts.color) q += '&color=' + encodeURIComponent(opts.color);
    if (w.colors && opts.c1) q += '&c1=' + encodeURIComponent(opts.c1) + '&c2=' + encodeURIComponent(opts.c2 || opts.c1);
    if (w.target && opts.target > 0) q += '&target=' + opts.target;
    return window.embedSrc(w, q + extra);
  };
  // رابط الودجت داخل المشهد (وضع embed: الودجت يملأ مربعه)
  window.embedSrc = (w, extra = '') => `${w.rel}${w.rel.includes('?') ? '&' : '?'}embed=1${extra}`;
})();
