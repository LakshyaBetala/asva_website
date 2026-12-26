/* ASVA site: the live Tally stage, the pay page sample, live prices, checkout. No libraries. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function inr(n) { return 'Rs\u00a0' + Number(n).toLocaleString('en-IN'); }

  /* ---------- the stage: one step counter drives the spoken words and the Tally fields ---------- */
  var MODES = {
    bill: {
      kind: 'Sales', no: 'No. 1042', field: ['Party A/c name', ''], cols: ['Name of item', 'Qty', 'Rate', 'Amount'],
      steps: [
        { say: 'Gupta Stores ka bill,', put: [['f', 'Gupta Stores']] },
        { say: '10 pankhe 1200 ke,', put: [['r0c0', 'Ceiling fan 1200 mm'], ['r0c1', '10 nos'], ['r0c2', '1,200.00'], ['r0c3', '12,000.00']] },
        { say: '20 LED bulb 95 ke.', put: [['r1c0', 'LED bulb 9 W'], ['r1c1', '20 nos'], ['r1c2', '95.00'], ['r1c3', '1,900.00']] },
        { say: 'Bas.', put: [['total', '13,900.00']], done: 'Saved: Sales No. 1042' }
      ],
      sr: 'Sample: the owner presses Ctrl and Space and says: Gupta Stores ka bill, 10 pankhe 1200 ke, 20 LED bulb 95 ke. Bas. The sales bill fills in on the Tally screen: party Gupta Stores, 10 ceiling fans at 1,200, 20 LED bulbs at 95, total 13,900. Then it is saved.'
    },
    receipt: {
      kind: 'Receipt', no: 'No. 318', field: ['Account', 'Cash'], cols: ['Particulars', '', '', 'Amount'],
      steps: [
        { say: 'Sharma se', put: [['r0c0', 'Sharma Traders']] },
        { say: '5000 aaye.', put: [['r0c3', '5,000.00']] },
        { say: 'Bas.', put: [['total', '5,000.00']], done: 'Saved: Receipt No. 318' }
      ],
      sr: 'Sample: the owner says: Sharma se 5000 aaye. Bas. A receipt of 5,000 from Sharma Traders into Cash is filled in and saved.'
    },
    dues: {
      kind: 'Ledger', no: 'Outstanding', field: ['Ledger', ''], cols: ['Date', 'Bill', '', 'Pending'],
      steps: [
        { say: 'Gupta ka kitna baaki?', put: [['f', 'Gupta Stores']] },
        { say: '', put: [['r0c0', '14-Nov-26'], ['r0c1', 'Sales 981'], ['r0c3', '28,100.00']] },
        { say: '', put: [['r1c0', '2-Dec-26'], ['r1c1', 'Sales 1007'], ['r1c3', '14,200.00']] },
        { say: '', put: [['total', '42,300.00 Dr']], done: 'Gupta Stores owes Rs 42,300' }
      ],
      sr: 'Sample: the owner asks: Gupta ka kitna baaki? Tally shows two pending bills for Gupta Stores, 28,100 and 14,200, a total of 42,300 due.'
    }
  };

  var stage = $('[data-stage]');
  if (stage) {
    var said = $('.say-text', stage), status = $('.tally-status', stage), statusText = $('.tally-status span', stage), live = $('.sr', stage);
    var timers = [], mode = 'bill', auto = true, visible = false, running = false, first = true;
    var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var clear = function () { timers.forEach(clearTimeout); timers = []; };
    var cell = function (k) {
      if (k === 'f') return $('.tally-field b', stage);
      if (k === 'total') return $('.tally-total b', stage);
      return $('tbody tr:nth-child(' + (+k[1] + 1) + ') td:nth-child(' + (+k[3] + 1) + ') span', stage);
    };
    var frame = function (m) {
      $('[data-kind]', stage).textContent = m.kind;
      $('[data-no]', stage).textContent = m.no;
      $('.tally-field span', stage).textContent = m.field[0];
      cell('f').textContent = m.field[1];
      $$('thead th', stage).forEach(function (th, i) { th.textContent = m.cols[i]; });
      $$('tbody span', stage).forEach(function (s) { s.textContent = ''; s.classList.remove('fill'); });
      cell('total').textContent = '';
      status.classList.remove('saved');
      statusText.textContent = 'Listening\u2026';
      said.textContent = '';
      m.steps.forEach(function (s, i) {
        s.say.split(' ').filter(Boolean).forEach(function (w) {
          var sp = document.createElement('span'); sp.className = 'w'; sp.dataset.s = i; sp.textContent = w;
          said.appendChild(sp); said.appendChild(document.createTextNode(' '));
        });
      });
    };
    var still = function (name) {
      var m = MODES[name]; frame(m);
      stage.classList.remove('playing', 'live', 'down');
      m.steps.forEach(function (s) { s.put.forEach(function (p) { cell(p[0]).textContent = p[1]; }); });
      status.classList.add('saved'); statusText.textContent = m.steps[m.steps.length - 1].done;
    };
    var play = function (name) {
      clear(); mode = name; running = true;
      $$('.stage-tabs [data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === name ? 'true' : 'false'); });
      var m = MODES[name];
      if (reduce) { still(name); running = false; return; }
      frame(m);
      stage.classList.add('playing', 'down');
      later(function () { stage.classList.remove('down'); stage.classList.add('live'); }, 260);
      var t = 420;
      m.steps.forEach(function (s, i) {
        if (s.done && name !== 'dues') later(function () { statusText.textContent = 'Check it. Say bas to save.'; }, t);
        $$('.w[data-s="' + i + '"]', said).forEach(function (w) { later(function () { w.classList.add('on'); }, t); t += 150; });
        t += 180;
        s.put.forEach(function (p) {
          var el = cell(p[0]), txt = p[1];
          later(function () { el.textContent = ''; el.classList.add('fill'); if (!s.done) statusText.textContent = 'Typing into Tally\u2026'; }, t);
          for (var c = 1; c <= txt.length; c++) (function (c) { later(function () { el.textContent = txt.slice(0, c); }, t + c * 26); })(c);
          t += txt.length * 26 + 60;
          later(function () { el.classList.remove('fill'); }, t + 700);
        });
        if (s.done) later(function () { stage.classList.remove('live'); status.classList.add('saved'); statusText.textContent = s.done; running = false; }, t + 120);
        t += 460;
      });
      later(function () {
        if (!auto || !visible) return;
        var order = Object.keys(MODES); play(order[(order.indexOf(name) + 1) % order.length]);
      }, t + 3200);
    };
    $$('.stage-tabs [data-mode]').forEach(function (b) {
      b.addEventListener('click', function () { auto = false; if (live) live.textContent = MODES[b.dataset.mode].sr; play(b.dataset.mode); });
    });
    var again = $('[data-replay]', stage);
    if (again) again.addEventListener('click', function () { auto = false; play(mode); });

    if (!reduce && 'IntersectionObserver' in window) {
      var start = function () {
        new IntersectionObserver(function (es) {
          visible = es[0].isIntersecting;
          /* the saved bill is the first frame; the loop starts with the next sample */
          if (visible && !running && auto) { running = true; later(function () { var o = Object.keys(MODES); play(o[(o.indexOf(mode) + 1) % o.length]); }, first ? 2600 : 600); first = false; }
          if (!visible && running) { clear(); running = false; still(mode); }
        }, { threshold: .4 }).observe(stage);
      };
      /* after the page has loaded, so the first paint stays light */
      if (document.readyState === 'complete') setTimeout(start, 500);
      else window.addEventListener('load', function () { setTimeout(start, 500); });
    }
  }

  /* ---------- the pay page sample ---------- */
  var OWNER = {
    upi: ['Paid by UPI', '', 'The money goes straight to your bank', 'Their UPI app opens with your account and the amount filled in. ASVA takes no cut.'],
    paid: ['Says paid', 'warn', 'Gupta Stores says they already paid', 'You see it at once and check your bank, instead of sending one more reminder.'],
    date: ['Promise: 28 Dec', 'warn', 'Gupta Stores will pay on 28 Dec', 'You see the date they promised, so you know when to expect the money and who needs a call.'],
    wrong: ['Amount is not right', 'dis', 'Gupta Stores says the amount is wrong', 'You see the dispute and can sort it out with a call, before it turns into silence.']
  };
  var pd = $('#paydemo');
  if (pd) {
    var out = $('.owner', pd);
    $$('[data-pay]', pd).forEach(function (b) {
      b.addEventListener('click', function () {
        var o = OWNER[b.dataset.pay];
        $$('[data-pay]', pd).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        out.innerHTML = '<span class="micro">What you see in ASVA</span><span class="tag ' + o[1] + '">' + o[0] + '</span><h3>' + o[2] + '</h3><p>' + o[3] + '</p>';
      });
    });
  }

  /* ---------- the closing tick draws itself once it is on screen ---------- */
  var bas = $('.bas');
  if (bas) {
    if (reduce || !('IntersectionObserver' in window)) bas.classList.add('in');
    else new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { bas.classList.add('in'); o.disconnect(); } }, { threshold: .6 }).observe(bas);
  }

  /* ---------- prices: static numbers in the HTML, replaced by https://app.tryasva.com/api/prices ---------- */
  var PR = { starter: { m: 299, y: 2999 }, growth: { m: 498, y: 4998 }, addon: { m: 199, y: 1999 }, voice: 159, messages: 199, messages_2000: 749, salesman: 99 };
  function paint() {
    $$('[data-price]').forEach(function (el) {
      var g = el.closest('[data-period]'), k = el.dataset.price.split('.'), v = PR[k[0]];
      if (v && typeof v === 'object') v = v[k[1] || (g ? g.dataset.period : 'm')];
      if (v !== undefined) el.textContent = inr(v);
    });
    $$('[data-per]').forEach(function (el) { var g = el.closest('[data-period]'); el.textContent = el.dataset[g ? g.dataset.period : 'm']; });
  }
  $$('.period[data-for]').forEach(function (g) {
    var target = $(g.dataset.for);
    $$('button', g).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        target.dataset.period = b.dataset.p; paint();
      });
    });
  });

  var f = $('#buy'), P = {
    starter: { label: 'Tally Voice', price: 2999, m: { price: 299 } },
    growth: { label: 'Voice + ASVA app', price: 4998, m: { price: 498 } }
  }, isLive = false, rate = 0;
  function show() {
    if (!f) return;
    var v = (f.querySelector('input[name=plan]:checked') || {}).value || 'starter';
    var mo = (f.querySelector('input[name=period]:checked') || {}).value === 'monthly';
    var p = mo ? P[v].m : P[v];
    Object.keys(P).forEach(function (k) {
      var el = f.querySelector('.pk-price[data-plan="' + k + '"]');
      if (el) el.textContent = mo ? inr(P[k].m.price) + ' a month + GST' : inr(P[k].price) + ' a year + GST';
    });
    $('#o-plan').textContent = P[v].label + (mo ? ', 1 month' : ', 1 year');
    $('#o-price').textContent = inr(p.price);
    if (!isLive || p.total === undefined) {
      $('#o-gst').textContent = 'as applicable';
      $('#o-total').textContent = inr(p.price) + ' + GST';
      $('#o-btn').textContent = 'Continue to payment';
      return;
    }
    $('#o-gst-l').textContent = rate ? 'GST ' + rate + '%' : 'GST';
    $('#o-gst').textContent = rate ? inr(p.gst) : 'Not charged yet';
    $('#o-total').textContent = inr(p.total);
    $('#o-btn').textContent = 'Pay ' + inr(p.total) + ' by UPI';
  }
  if (f) { f.addEventListener('change', show); show(); }

  if (window.fetch && (f || $('[data-price]'))) {
    fetch('https://app.tryasva.com/api/prices').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (d) {
      (d.plans || []).forEach(function (x) {
        if (!P[x.plan]) return;
        P[x.plan] = { label: x.label || P[x.plan].label, price: x.price, gst: x.gst, total: x.total, m: x.monthly || P[x.plan].m };
        PR[x.plan] = { y: x.price, m: (x.monthly || {}).price };
        $$('[data-label="' + x.plan + '"]').forEach(function (el) { if (x.label) el.textContent = x.label; });
      });
      if (PR.starter.m && PR.growth.m) PR.addon = { m: PR.growth.m - PR.starter.m, y: PR.growth.y - PR.starter.y };
      (d.refills || []).forEach(function (r) { PR[r.item] = r.price; });
      if (d.extra_salesman) PR.salesman = d.extra_salesman;
      rate = Number(d.gst_rate_pct) || 0; isLive = true;
      paint(); show();
    }).catch(function () {});
  }
})();
