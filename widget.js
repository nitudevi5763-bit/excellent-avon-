(function () {
  const WIDGET_CONFIG = {
    aiUrl: 'https://excellencia-ai.vercel.app',
    brandColor: '#5a1427',
    position: 'bottom-right',
    botName: 'Excellencia',
    statusLabel: 'Online · Admission enquiry',
  };
  const side = WIDGET_CONFIG.position === 'bottom-left' ? 'left' : 'right';
  const c = WIDGET_CONFIG.brandColor;
  function init() {
    if (document.getElementById('auren-widget-launcher')) return;
    const style = document.createElement('style');
    style.textContent = `
#auren-widget-launcher{position:fixed;${side}:16px;bottom:16px;z-index:999999;display:flex;gap:10px;align-items:center;padding:10px 16px 10px 10px;background:#fff;border:1px solid #ddd;border-radius:16px;box-shadow:0 8px 28px #0003;font:14px system-ui,sans-serif;color:#222;text-align:left;cursor:pointer}
#auren-widget-launcher i{width:40px;height:40px;border-radius:50%;background:${c};color:#fff;display:grid;place-items:center;font:700 18px serif}
#auren-widget-launcher b{display:block}
#auren-widget-launcher small{color:#15803d}
#auren-widget-launcher em{position:absolute;top:-7px;right:-5px;background:#e11d48;color:#fff;border-radius:10px;padding:0 7px;font-style:normal;font-size:12px}
#auren-widget-panel{position:fixed;${side}:16px;bottom:92px;z-index:999999;width:390px;height:min(640px,calc(100% - 110px));display:none;flex-direction:column;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 16px 48px #0005}
#auren-widget-panel.auren-open{display:flex}
#auren-widget-close{height:44px;border:0;background:${c};color:#fff;text-align:right;padding:0 16px;font-size:20px;cursor:pointer}
#auren-widget-panel iframe{flex:1;border:0;width:100%}
@media(max-width:600px){#auren-widget-panel{left:0;right:0;bottom:0;width:auto;height:92%}}`;
    document.head.appendChild(style);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'auren-widget-launcher';
    btn.innerHTML = `<i>E</i><span><b>Chat with ${WIDGET_CONFIG.botName}</b><small>● ${WIDGET_CONFIG.statusLabel}</small></span><em>1</em>`;
    const panel = document.createElement('div');
    panel.id = 'auren-widget-panel';
    panel.innerHTML = '<button type="button" id="auren-widget-close" aria-label="Close">×</button>';
    document.body.append(panel, btn);
    const close = () => panel.classList.remove('auren-open');
    btn.addEventListener('click', () => {
      if (!panel.querySelector('iframe')) {
        const frame = document.createElement('iframe');
        frame.src = WIDGET_CONFIG.aiUrl;
        frame.title = WIDGET_CONFIG.botName;
        panel.appendChild(frame);
      }
      panel.classList.toggle('auren-open');
      const badge = btn.querySelector('em');
      if (badge) badge.remove();
    });
    panel.querySelector('#auren-widget-close').addEventListener('click', close);
    document.addEventListener('click', (e) => { if (!panel.contains(e.target) && !btn.contains(e.target)) close(); });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
