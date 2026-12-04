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
})();
