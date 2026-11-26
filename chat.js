/* ASVA · before WhatsApp: five quick answers, so the first message already holds what we need to set ASVA up.
   Any "try ASVA", custom plan, report or question link opens this card first; partner and correction links are left alone.
   Nothing is stored or sent from the page: the answers only become the text of a WhatsApp message the visitor sends themselves.
   "Skip" keeps the original link, so nobody is forced through a form. */
(() => {
  const NUM = '919344110272';
  const INTENTS = [ // first match wins; [test on the link's text, what the message opens with, the card title]
    [/custom/i, 'I would like a Custom ASVA plan.', 'A Custom plan, set up for you'],
    [/money stuck report/i, 'I would like the free Money Stuck Report for my Tally.', 'Your free Money Stuck Report'],
    [/question/i, 'I have a question about ASVA.', 'Ask us anything'],
    [/want to try asva/i, 'I want to try ASVA.', 'Start your free 15 days'],
  ];
  const OWE = ['Under 50', '50 to 200', '200 to 500', 'Over 500'];
  const TALLY = ['TallyPrime', 'Tally ERP 9', 'Not on Tally'];
  const TODAY = ['Phone calls', 'WhatsApp, typed by hand', 'Someone in the office', 'We don’t chase yet'];

  const css = `
.asva-chat{border:0;padding:0;margin:auto;width:min(520px,calc(100vw - 24px));max-height:calc(100dvh - 24px);border-radius:20px;background:#17221C;color:#E8EFEA;
  box-shadow:0 0 0 1px rgba(232,239,234,.12),0 40px 80px -30px rgba(0,0,0,.8);font-family:inherit;overflow:auto;overscroll-behavior:contain}
.asva-chat::backdrop{background:rgba(6,10,8,.72);backdrop-filter:blur(4px)}
.asva-chat[open]{animation:asvaIn .32s cubic-bezier(.22,.8,.2,1)}
@keyframes asvaIn{from{opacity:0;translate:0 18px}}
.asva-chat form{display:grid;gap:18px;padding:26px 26px 22px}
.asva-chat .ac-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.asva-chat .ac-k{margin:0 0 6px;font:500 12px/1 ui-monospace,"Geist Mono",Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;color:#7FD6A8}
.asva-chat h2{margin:0;font-size:clamp(24px,5vw,30px);line-height:1.05;letter-spacing:-.02em;font-weight:700;color:#E8EFEA}
.asva-chat .ac-x{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(232,239,234,.24);background:none;color:#E8EFEA;font-size:22px;line-height:1;cursor:pointer}
.asva-chat .ac-x:hover{background:rgba(232,239,234,.08)}
.asva-chat .ac-sub{margin:-6px 0 0;color:#A3B5AA;font-size:15px;line-height:1.45}
.asva-chat .ac-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.asva-chat label.ac-f{display:grid;gap:6px;font-size:13.5px;color:#A3B5AA}
.asva-chat label.ac-f em{font-style:normal;opacity:.7}
.asva-chat input[type=text],.asva-chat input[type=tel]{width:100%;height:46px;padding:0 14px;border-radius:12px;border:1px solid rgba(232,239,234,.24);background:#101814;color:#E8EFEA;font:inherit;font-size:16px}
.asva-chat input:focus-visible{outline:2px solid #F2B705;outline-offset:2px}
.asva-chat input[aria-invalid=true]{border-color:#F2B705}
.asva-chat fieldset{border:0;margin:0;padding:0;display:grid;gap:8px}
.asva-chat legend{padding:0;margin-bottom:8px;font-size:13.5px;color:#A3B5AA}
.asva-chat .ac-chips{display:flex;flex-wrap:wrap;gap:8px}
.asva-chat .ac-chip{position:relative;display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid rgba(232,239,234,.24);font-size:14.5px;cursor:pointer;user-select:none;transition:background .2s,border-color .2s,color .2s}
.asva-chat .ac-chip input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.asva-chat .ac-chip:hover{border-color:#7FD6A8}
.asva-chat .ac-chip:has(input:checked){background:#7FD6A8;border-color:#7FD6A8;color:#0B120E;font-weight:600}
.asva-chat .ac-chip:has(input:focus-visible){outline:2px solid #F2B705;outline-offset:2px}
.asva-chat .ac-err{min-height:1.2em;margin:-6px 0 0;color:#F2B705;font-size:14px}
.asva-chat .ac-go{display:flex;align-items:center;justify-content:center;gap:10px;height:54px;border:0;border-radius:999px;background:#F2B705;color:#14201B;font:inherit;font-size:17px;font-weight:700;cursor:pointer;transition:filter .2s,translate .2s}
.asva-chat .ac-go:hover{filter:brightness(1.06);translate:0 -1px}
.asva-chat .ac-foot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:-6px;font-size:13px;color:#7F9388}
.asva-chat .ac-foot a{color:#A3B5AA;text-underline-offset:3px}
@media (max-width:480px){.asva-chat form{padding:22px 18px 18px}.asva-chat .ac-row{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.asva-chat[open]{animation:none}}`;

  const chips = (name, list) => `<div class="ac-chips">${list.map(v => `<label class="ac-chip"><input type="radio" name="${name}" value="${v}"><span>${v}</span></label>`).join('')}</div>`;
  let dlg, lastHref, opener, intent;
  function build() {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    dlg = document.createElement('dialog'); dlg.className = 'asva-chat'; dlg.setAttribute('aria-labelledby', 'acTitle');
    dlg.innerHTML = `<form method="dialog" novalidate autocomplete="on">
  <div class="ac-top"><div><p class="ac-k">Before we chat · 30 seconds</p><h2 id="acTitle"></h2></div><button class="ac-x" type="button" aria-label="Close">&times;</button></div>
  <p class="ac-sub">Five quick answers. They go into your WhatsApp message, so we can set ASVA up for your books without asking twice.</p>
  <div class="ac-row">
    <label class="ac-f">Your name<input type="text" id="acName" autocomplete="name" maxlength="60"></label>
    <label class="ac-f">Mobile number<input type="tel" id="acMob" autocomplete="tel" inputmode="tel" maxlength="16" placeholder="98765 43210"></label>
  </div>
  <div class="ac-row">
    <label class="ac-f">Business name<input type="text" id="acBiz" autocomplete="organization" maxlength="80"></label>
    <label class="ac-f"><span>City <em>(optional)</em></span><input type="text" id="acCity" autocomplete="address-level2" maxlength="40"></label>
  </div>
  <fieldset><legend>How many customers owe you money?</legend>${chips('owe', OWE)}</fieldset>
  <fieldset><legend>Your accounts are in</legend>${chips('tally', TALLY)}</fieldset>
  <fieldset><legend>How do you remind them today?</legend>${chips('today', TODAY)}</fieldset>
  <p class="ac-err" role="alert"></p>
  <button class="ac-go" type="submit">Open WhatsApp with these answers <span aria-hidden="true">&rarr;</span></button>
  <p class="ac-foot"><span>Nothing is saved on this page. You see the message before you send it.</span><a href="#" class="ac-skip">Skip, just open WhatsApp</a></p>
</form>`;
    document.body.append(dlg);
    const err = dlg.querySelector('.ac-err');
    dlg.querySelector('.ac-x').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); // the backdrop
    dlg.addEventListener('close', () => opener && opener.focus && opener.focus());
    dlg.querySelector('.ac-skip').onclick = e => { e.preventDefault(); dlg.close(); window.open(lastHref, '_blank', 'noopener'); };
    dlg.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); err.textContent = ''; });
    dlg.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const v = id => dlg.querySelector('#' + id).value.trim(), pick = n => (dlg.querySelector(`input[name=${n}]:checked`) || {}).value;
      let d = v('acMob').replace(/\D/g, ''); if (d.length === 12 && d.startsWith('91')) d = d.slice(2); else if (d.length === 11 && d[0] === '0') d = d.slice(1);
      const miss = !v('acName') ? ['acName', 'Please add your name.'] : !/^[6-9]\d{9}$/.test(d) ? ['acMob', 'Please add a 10-digit mobile number.'] : !v('acBiz') ? ['acBiz', 'Please add your business name.']
        : !pick('owe') ? [null, 'Please pick how many customers owe you.'] : !pick('tally') ? [null, 'Please pick where your accounts are.'] : null;
      if (miss) { err.textContent = miss[1]; if (miss[0]) { const f = dlg.querySelector('#' + miss[0]); f.setAttribute('aria-invalid', 'true'); f.focus(); } return; }
      const lines = [`Hi ASVA, ${intent[1]}`, '', `Name: ${v('acName')}`, `Mobile: +91 ${d.slice(0, 5)} ${d.slice(5)}`, `Business: ${v('acBiz')}${v('acCity') ? ', ' + v('acCity') : ''}`,
        `Customers who owe me: ${pick('owe')}`, `Accounts in: ${pick('tally')}`];
      if (pick('today')) lines.push(`Reminders today: ${pick('today')}`);
      lines.push(`(from tryasva.com${/^\/(index(\.html)?)?$/.test(location.pathname) ? '' : location.pathname.replace(/\.html$/, '')})`);
      dlg.close();
      window.open(`https://wa.me/${NUM}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
  }

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest(`a[href^="https://wa.me/${NUM}"]`);
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    let text = ''; try { text = new URL(a.href).searchParams.get('text') || ''; } catch (_) { return; }
    const hit = INTENTS.find(([re]) => re.test(text)); if (!hit) return; // partners, corrections and the 404 note go straight through
    if (!window.HTMLDialogElement) return; // very old browsers: the plain link still works
    e.preventDefault(); if (!dlg) build();
    intent = hit; lastHref = a.href; opener = a;
    dlg.querySelector('#acTitle').textContent = hit[2];
    const owe = dlg.querySelector('input[name=owe][value="Over 500"]'); if (/custom|over 500/i.test(text) && owe) owe.checked = true;
    dlg.showModal(); dlg.querySelector('#acName').focus();
  });
})();
