/* ASVA site: menu, reveals, the Tally voice demo, the pay page demo, prices. No libraries. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function inr(n) { return 'Rs ' + Number(n).toLocaleString('en-IN'); }

  /* menu */
  var nav = $('.nav'), tog = $('.nav-toggle');
  if (nav && tog) {
    tog.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); tog.setAttribute('aria-expanded', 'false'); }); });
  }

  /* reveals */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* ---------- the Tally voice demo ---------- */
  var MODES = {
    bill: {
      kind: 'Sales', no: 'No. 1042', fields: [['Party A/c name', 'Gupta Stores']], cols: ['Name of item', 'Qty', 'Rate', 'Amount'],
      steps: [
        { say: 'Gupta Stores ka bill,', field: 0 },
        { say: ' 10 bag cement 350,', row: ['Cement 50 kg', '10 bag', '350.00', '3,500.00'] },
        { say: ' 5 rod 620', row: ['TMT rod 12 mm', '5 pcs', '620.00', '3,100.00'] },
        { say: ' ... bas', total: '6,600.00', done: 'Saved: Sales No. 1042' }
      ]
    },
    receipt: {
      kind: 'Receipt', no: 'No. 318', fields: [['Account', 'Cash'], ['Party', 'Sharma Traders']], cols: ['Particulars', 'Amount'],
      steps: [
        { say: 'Sharma se', field: 1 },
        { say: ' 5000 aaye', row: ['Sharma Traders', '5,000.00'] },
        { say: ' ... bas', total: '5,000.00', done: 'Saved: Receipt No. 318' }
      ]
    },
    dues: {
      kind: 'Ledger', no: 'Outstanding', fields: [['Ledger', 'Gupta Stores']], cols: ['Date', 'Bill', 'Pending'],
      steps: [
        { say: 'Gupta ka kitna baaki?', field: 0 },
        { say: '', row: ['14-Nov-26', 'Sales 981', '28,100.00'] },
        { say: '', row: ['2-Dec-26', 'Sales 1007', '14,200.00'] },
        { say: '', total: '42,300.00 Dr', done: 'Gupta Stores owes Rs 42,300' }
      ]
    }
  };
  var demo = $('#demo');
  if (demo) {
    var tw = $('.tw', demo), voiceEl = $('.voice', demo), said = $('.voice-text', demo), keys = $('.keys', demo);
    var timers = [], mode = 'bill', auto = true, visible = false, running = false;
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

    function frame(m) {
      $('.tw-kind', tw).textContent = m.kind;
      $('.tw-no', tw).textContent = m.no;
      $('.tw-fields', tw).innerHTML = m.fields.map(function (f, i) {
        var pre = m.steps.every(function (s) { return s.field !== i; });
        return '<div class="tw-field"><span>' + esc(f[0]) + '</span><b data-f="' + i + '">' + (pre ? esc(f[1]) : '') + '</b></div>';
      }).join('');
      $('thead tr', tw).innerHTML = m.cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('');
      $('tbody', tw).innerHTML = '';
      $('.tw-total b', tw).textContent = '';
      $('.tw-done', tw).classList.remove('on');
      said.innerHTML = '';
    }
    function apply(m, s, flash) {
      if (s.field !== undefined) { var b = $('[data-f="' + s.field + '"]', tw); b.textContent = m.fields[s.field][1]; if (flash) { b.classList.add('hi'); later(function () { b.classList.remove('hi'); }, 900); } }
      if (s.row) { var tr = document.createElement('tr'); if (flash) tr.className = 'new'; tr.innerHTML = s.row.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join(''); $('tbody', tw).appendChild(tr); }
      if (s.total) { var t = $('.tw-total b', tw); t.textContent = s.total; if (flash) { t.classList.add('hi'); later(function () { t.classList.remove('hi'); }, 900); } }
      if (s.done) { $('.tw-done span', tw).textContent = s.done; $('.tw-done', tw).classList.add('on'); }
    }
    function still(name) {
      var m = MODES[name]; frame(m);
      m.steps.forEach(function (s) { apply(m, s, false); });
      said.textContent = m.steps.map(function (s) { return s.say; }).join('');
    }
    function play(name) {
      clear(); mode = name; running = true;
      $$('.demo-tabs [data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === name ? 'true' : 'false'); });
      if (reduce) { still(name); running = false; return; }
      var m = MODES[name]; frame(m);
      var text = '', t = 350, typed = document.createTextNode('');
      said.textContent = ''; said.appendChild(typed); var caret = document.createElement('i'); caret.className = 'caret'; said.appendChild(caret);
      keys.classList.add('down'); later(function () { keys.classList.remove('down'); voiceEl.classList.add('live'); }, 300);
      m.steps.forEach(function (s) {
        for (var i = 0; i < s.say.length; i++) {
          (function (ch) { later(function () { text += ch; typed.data = text; }, t); })(s.say[i]);
          t += s.say[i] === ' ' ? 55 : 38;
        }
        t += 260;
        later(function () { apply(m, s, true); }, t);
        t += 520;
      });
      later(function () { voiceEl.classList.remove('live'); said.textContent = text; running = false; }, t);
      later(function () {
        if (!auto || !visible) return;
        var order = Object.keys(MODES); play(order[(order.indexOf(name) + 1) % order.length]);
      }, t + 2800);
    }
    $$('.demo-tabs [data-mode]').forEach(function (b) {
      b.addEventListener('click', function () { auto = false; play(b.dataset.mode); });
    });
    var again = $('[data-replay]', demo);
    if (again) again.addEventListener('click', function () { auto = false; play(mode); });

    still('bill');
    /* start on the visitor's first move (pointer, touch, scroll or key), so loading the page stays light */
    function watch() {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && !running && auto) play(mode);
        if (!visible) { clear(); running = false; still(mode); voiceEl.classList.remove('live'); }
      }, { threshold: .35 }).observe(demo);
    }
    if (!reduce && 'IntersectionObserver' in window) {
      var evs = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown'], started = false;
      var go = function () {
        if (started) return; started = true;
        evs.forEach(function (e) { window.removeEventListener(e, go, true); });
        watch();
      };
      evs.forEach(function (e) { window.addEventListener(e, go, { capture: true, passive: true }); });
    }

    /* gentle tilt that follows the pointer (mouse only) */
    var stage = $('.stage', demo), rig = $('.rig', demo);
    if (stage && !reduce && window.matchMedia('(pointer: fine)').matches) {
      var raf = 0;
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0; stage.classList.add('tilting');
          rig.style.setProperty('--ry', (-15 + x * 12).toFixed(2) + 'deg');
          rig.style.setProperty('--rx', (7 - y * 8).toFixed(2) + 'deg');
        });
      });
      stage.addEventListener('pointerleave', function () { stage.classList.remove('tilting'); rig.style.removeProperty('--ry'); rig.style.removeProperty('--rx'); });
    }
  }

  /* ---------- the pay page demo ---------- */
  var OWNER = {
    upi: ['Paid by UPI', '', 'The money goes straight to your bank account', 'Their UPI app opens with your account and the amount filled in. No one takes a cut.'],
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
        out.innerHTML = '<span class="fine">What you see in ASVA</span><span class="tag ' + o[1] + '">' + o[0] + '</span><h3>' + o[2] + '</h3><p>' + o[3] + '</p>';
      });
    });
  }

  /* ---------- prices: yearly or monthly toggle on plan cards ---------- */
  $$('.period[data-for]').forEach(function (g) {
    var target = $(g.dataset.for);
    $$('button', g).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('[data-y]', target).forEach(function (el) { el.dataset.show = b.dataset.p; el.textContent = el.dataset[b.dataset.p]; });
      });
    });
  });

  /* ---------- pricing page: live prices from the app, checkout summary ---------- */
  var f = $('#buy');
  if (f) {
    /* static fallback, replaced by https://app.tryasva.com/api/prices when it answers */
    var P = {
      starter: { label: 'Tally Voice', price: 2999, m: { price: 299 } },
      growth: { label: 'Voice + ASVA app', price: 4998, m: { price: 498 } }
    }, live = false, rate = 0;
    var show = function () {
      var v = (f.querySelector('input[name=plan]:checked') || {}).value || 'starter';
      var mo = (f.querySelector('input[name=period]:checked') || {}).value === 'monthly';
      var p = mo ? P[v].m : P[v];
      Object.keys(P).forEach(function (k) {
        var el = f.querySelector('.pk-price[data-plan="' + k + '"]');
        if (el) el.textContent = mo ? inr(P[k].m.price) + ' a month + GST' : inr(P[k].price) + ' a year + GST';
      });
      $('#o-plan').textContent = P[v].label + (mo ? ', 1 month' : ', 1 year');
      $('#o-price').textContent = inr(p.price);
      if (!live || p.total === undefined) {
        $('#o-gst').textContent = 'as applicable';
        $('#o-total').textContent = inr(p.price) + ' + GST';
        $('#o-btn').textContent = 'Continue to payment';
        return;
      }
      $('#o-gst-l').textContent = rate ? 'GST ' + rate + '%' : 'GST';
      $('#o-gst').textContent = rate ? inr(p.gst) : 'Not charged yet';
      $('#o-total').textContent = inr(p.total);
      $('#o-btn').textContent = 'Pay ' + inr(p.total) + ' by UPI';
    };
    f.addEventListener('change', show);
    show();
    if (window.fetch) {
      fetch('https://app.tryasva.com/api/prices').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (d) {
        (d.plans || []).forEach(function (x) {
          if (!P[x.plan]) return;
          P[x.plan] = { label: x.label || P[x.plan].label, price: x.price, gst: x.gst, total: x.total, m: x.monthly || P[x.plan].m };
          $$('[data-live="' + x.plan + '"]').forEach(function (el) {
            el.dataset.y = inr(x.price); if (x.monthly) el.dataset.m = inr(x.monthly.price);
            el.textContent = el.dataset[el.dataset.show || 'm'] || el.textContent;
          });
          $$('[data-label="' + x.plan + '"]').forEach(function (el) { if (x.label) el.textContent = x.label; });
        });
        if (P.starter.total !== undefined && P.growth.total !== undefined) $$('[data-live="addon"]').forEach(function (el) {
          el.dataset.y = inr(P.growth.price - P.starter.price); el.dataset.m = inr(P.growth.m.price - P.starter.m.price);
          el.textContent = el.dataset[el.dataset.show || 'm'];
        });
        (d.refills || []).forEach(function (r) { $$('[data-refill="' + r.item + '"]').forEach(function (el) { el.textContent = inr(r.price); }); });
        if (d.extra_salesman) $$('[data-salesman]').forEach(function (el) { el.textContent = inr(d.extra_salesman); });
        rate = Number(d.gst_rate_pct) || 0; live = true; show();
      }).catch(show);
    }
  }
})();
