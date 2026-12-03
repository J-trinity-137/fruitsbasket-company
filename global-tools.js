(function () {
  var I18N = window.__FB_I18N || {};
  var FX = I18N.currency || { symbol: '$', perKrw: 1 / 1380, decimals: 2, roundInt: false };

  function parseNum(v) {
    return Math.max(0, parseInt(String(v || '').replace(/[^0-9]/g, ''), 10) || 0);
  }
  function fmt(n) {
    return Number(n || 0).toLocaleString('en-US');
  }
  function fmtFx(krw) {
    var val = Math.abs(krw) * FX.perKrw;
    if (FX.roundInt) {
      return FX.symbol + Math.round(val).toLocaleString('en-US');
    }
    return FX.symbol + val.toFixed(FX.decimals || 2);
  }
  function tpl(str, vars) {
    return String(str || '').replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined ? String(vars[k]) : '';
    });
  }

  // 2026 Korean Immediate VAT Tax-Refund brackets (15,000 ~ 1,000,000 KRW)
  function calcKoreaTaxRefund(total) {
    if (total < 15000) return 0;
    var capped = Math.min(total, 1000000);
    if (capped < 30000) return 1000;
    if (capped < 50000) return 2000;
    if (capped < 75000) return 3000;
    if (capped < 100000) return 5000;
    if (capped < 125000) return 7000;
    if (capped < 150000) return 8000;
    if (capped < 175000) return 10000;
    if (capped < 200000) return 12000;
    return Math.round((capped * 0.068) / 1000) * 1000;
  }

  // 1. Instant Tax Refund Calculator
  var TAX_T = (I18N.calc && I18N.calc.tax) || {};
  document.querySelectorAll('[data-tool="tax"]').forEach(function (card) {
    var inp = card.querySelector('[data-tax-input]');
    var out = card.querySelector('[data-tax-refund]');
    var fxEl = card.querySelector('[data-tax-usd]');
    var sub = card.querySelector('[data-tax-sub]');
    if (!inp || !out) return;
    function update() {
      var v = parseNum(inp.value);
      var refund = calcKoreaTaxRefund(v);
      var pay = Math.max(0, v - refund);
      out.textContent = '₩' + fmt(refund);
      if (fxEl) fxEl.textContent = '≈ ' + fmtFx(refund);
      if (sub) {
        sub.textContent =
          v < 15000
            ? TAX_T.minWarn || 'Min ₩15,000'
            : tpl(TAX_T.payFmt || 'Pay ₩{pay}', { pay: fmt(pay) });
      }
    }
    inp.addEventListener('input', function () {
      var raw = parseNum(inp.value);
      inp.value = raw > 0 ? fmt(raw) : '';
      update();
    });
    update();
  });

  // 2. Budget Splitter
  var SPL_T = (I18N.calc && I18N.calc.split) || {};
  document.querySelectorAll('[data-tool="split"]').forEach(function (card) {
    var totalEl = card.querySelector('[data-split-total]');
    var peopleEl = card.querySelector('[data-split-people]');
    var perEl = card.querySelector('[data-split-per]');
    var fxEl = card.querySelector('[data-split-usd]');
    var subEl = card.querySelector('[data-split-sub]');
    if (!totalEl || !peopleEl || !perEl) return;
    function update() {
      var total = parseNum(totalEl.value);
      var people = Math.max(1, parseInt(peopleEl.value, 10) || 2);
      var per = Math.round(total / people);
      perEl.textContent = '₩' + fmt(per);
      if (fxEl) fxEl.textContent = '≈ ' + fmtFx(per);
      if (subEl) subEl.textContent = tpl(SPL_T.subFmt || '₩{t} / {n}', { t: fmt(total), n: people });
    }
    totalEl.addEventListener('input', function () {
      var raw = parseNum(totalEl.value);
      totalEl.value = raw > 0 ? fmt(raw) : '';
      update();
    });
    peopleEl.addEventListener('change', update);
    update();
  });

  // 3. Korean Size Converter
  var SIZE_T = (I18N.calc && I18N.calc.size) || {};
  var CLOTH_OUT = {
    '44': 'US 0–2 · UK 4–6 · EU 32–34',
    '55': 'US 4 · UK 8 · EU 36',
    '55.5': 'US 4–6 · UK 8–10 · EU 36–38',
    '66': 'US 6–8 · UK 10–12 · EU 38–40',
    '77': 'US 10 · UK 14 · EU 42',
    '88': 'US 12–14 · UK 16–18 · EU 44–46',
    free: 'US 2–6 · UK 6–10 · EU 34–38',
  };
  var SHOE_MAP = {
    220: { w: '5', m: '4', eu: '35', uk: '3' },
    225: { w: '5.5', m: '4.5', eu: '35.5', uk: '3.5' },
    230: { w: '6', m: '5', eu: '36', uk: '4' },
    235: { w: '6.5', m: '5.5', eu: '37', uk: '4.5' },
    240: { w: '7', m: '6', eu: '38', uk: '5' },
    245: { w: '7.5', m: '6.5', eu: '38.5', uk: '5.5' },
    250: { w: '8', m: '7', eu: '39', uk: '6' },
    255: { w: '8.5', m: '7.5', eu: '40', uk: '6.5' },
    260: { w: '9', m: '8', eu: '41', uk: '7' },
    265: { w: '9.5', m: '8.5', eu: '41.5', uk: '7.5' },
    270: { w: '10', m: '9', eu: '42.5', uk: '8' },
    275: { w: '10.5', m: '9.5', eu: '43', uk: '8.5' },
    280: { w: '11', m: '10', eu: '44', uk: '9' },
    285: { w: '11.5', m: '10.5', eu: '44.5', uk: '9.5' },
    290: { w: '12', m: '11', eu: '45', uk: '10' },
  };
  var RING_MAP = {
    7: { mm: 50, us: '5.25' },
    9: { mm: 52, us: '6' },
    11: { mm: 54, us: '6.75' },
    13: { mm: 56, us: '7.5' },
    15: { mm: 58, us: '8.25' },
    17: { mm: 60, us: '9' },
    19: { mm: 62, us: '9.75' },
    21: { mm: 64, us: '10.5' },
    23: { mm: 66, us: '11.25' },
  };
  document.querySelectorAll('[data-tool="size"]').forEach(function (card) {
    var cEl = card.querySelector('[data-size-cloth]');
    var cOut = card.querySelector('[data-size-cloth-out]');
    var cSub = card.querySelector('[data-size-cloth-sub]');
    var sEl = card.querySelector('[data-size-shoe]');
    var sOut = card.querySelector('[data-size-shoe-out]');
    var sSub = card.querySelector('[data-size-shoe-sub]');
    var rEl = card.querySelector('[data-size-ring]');
    var rOut = card.querySelector('[data-size-ring-out]');
    if (!cEl || !sEl || !rEl) return;
    function update() {
      var ck = cEl.value || '55';
      if (cOut) cOut.textContent = CLOTH_OUT[ck] || CLOTH_OUT['55'];
      if (cSub) cSub.textContent = (SIZE_T.clothDescs && SIZE_T.clothDescs[ck]) || '';
      var mm = parseInt(sEl.value, 10) || 240;
      var s = SHOE_MAP[mm] || SHOE_MAP[240];
      if (sOut) sOut.textContent = 'US W ' + s.w + ' · US M ' + s.m + ' · EU ' + s.eu;
      if (sSub) sSub.textContent = 'UK ' + s.uk + ' · ' + (SIZE_T.footLen || 'Foot') + ' ' + (mm / 10).toFixed(1) + ' cm';
      var rk = parseInt(rEl.value, 10) || 11;
      var r = RING_MAP[rk] || RING_MAP[11];
      if (rOut) rOut.textContent = tpl(SIZE_T.ringFmt || 'KR {r} = {mm}mm · US {us}', { r: rk, mm: r.mm, us: r.us });
    }
    [cEl, sEl, rEl].forEach(function (el) { el.addEventListener('change', update); });
    update();
  });

  // 4. Seoul Climate Card vs T-money (2026 official fares)
  var CL_T = (I18N.calc && I18N.calc.climate) || {};
  var CLIMATE_PRICES = { 1: 5000, 2: 8000, 3: 10000, 5: 15000, 7: 20000 };
  document.querySelectorAll('[data-tool="climate"]').forEach(function (card) {
    var dEl = card.querySelector('[data-cl-days]');
    var rEl = card.querySelector('[data-cl-rides]');
    var aEl = card.querySelector('[data-cl-airport]');
    var cEl = card.querySelector('[data-cl-card]');
    var vEl = card.querySelector('[data-cl-verdict]');
    var diffEl = card.querySelector('[data-cl-diff]');
    var fxEl = card.querySelector('[data-cl-usd]');
    var subEl = card.querySelector('[data-cl-sub]');
    if (!dEl || !rEl) return;
    function update() {
      var days = parseInt(dEl.value, 10) || 3;
      var ridesPerDay = Math.max(1, Math.min(15, parseInt(rEl.value, 10) || 4));
      var passPrice = CLIMATE_PRICES[days] || 10000;
      var cardFee = cEl && cEl.checked ? 3000 : 0;
      var airportDrop = aEl && aEl.checked ? 4750 : 0;
      var climateTotal = passPrice + cardFee;
      var totalRides = days * ridesPerDay;
      var tmoneyTotal = totalRides * 1550 + airportDrop;
      var saved = tmoneyTotal - climateTotal;
      var absSaved = Math.abs(saved);
      if (saved > 0) {
        if (vEl) vEl.textContent = tpl(CL_T.winVerdict || 'Climate Card {days}-Day wins', { days: days });
        if (diffEl) diffEl.textContent = '+₩' + fmt(saved);
      } else if (saved < 0) {
        if (vEl) vEl.textContent = CL_T.loseVerdict || 'T-money is cheaper';
        if (diffEl) diffEl.textContent = '-₩' + fmt(absSaved);
      } else {
        if (vEl) vEl.textContent = CL_T.tieVerdict || 'Break-even';
        if (diffEl) diffEl.textContent = '₩0';
      }
      if (fxEl) {
        fxEl.textContent = (saved >= 0 ? (CL_T.saveLabel || 'Save ≈') : (CL_T.diffLabel || 'Diff ≈')) + ' ' + fmtFx(absSaved);
      }
      if (subEl) {
        subEl.textContent = tpl(CL_T.subFmt || 'Climate ₩{c} vs T-money ₩{t}', {
          c: fmt(climateTotal),
          t: fmt(tmoneyTotal),
          n: totalRides,
          ap: airportDrop ? (CL_T.apTag || ' + ICN') : '',
        });
      }
    }
    [dEl, rEl, aEl, cEl].forEach(function (el) {
      if (!el) return;
      el.addEventListener('change', update);
      el.addEventListener('input', update);
    });
    update();
  });

  // 5. Incheon Airport T1/T2 -> Seoul Calculator (2026 official fares)
  var AP_T = (I18N.calc && I18N.calc.airport) || {};
  var AP_DATA = {
    t1: {
      hongdae: { allStop: 4650, allMin: 52, express: 12550, expMin: 62, direct: false, limo: 17000, limoMin: 65, taxi: 58000, taxiMin: 55 },
      seoul: { allStop: 4750, allMin: 59, express: 11000, expMin: 43, direct: true, limo: 17000, limoMin: 70, taxi: 66000, taxiMin: 60 },
      gangnam: { allStop: 5050, allMin: 82, express: 12550, expMin: 74, direct: false, limo: 17000, limoMin: 80, taxi: 78000, taxiMin: 70 },
    },
    t2: {
      hongdae: { allStop: 5250, allMin: 59, express: 12550, expMin: 70, direct: false, limo: 17000, limoMin: 78, taxi: 64000, taxiMin: 62 },
      seoul: { allStop: 5350, allMin: 66, express: 11000, expMin: 51, direct: true, limo: 17000, limoMin: 85, taxi: 72000, taxiMin: 68 },
      gangnam: { allStop: 5650, allMin: 89, express: 12550, expMin: 82, direct: false, limo: 17000, limoMin: 95, taxi: 84000, taxiMin: 78 },
    },
  };
  document.querySelectorAll('[data-tool="airport"]').forEach(function (card) {
    var tEl = card.querySelector('[data-ap-term]');
    var dEl = card.querySelector('[data-ap-dest]');
    var pEl = card.querySelector('[data-ap-ppl]');
    var nEl = card.querySelector('[data-ap-night]');
    var lblEl = card.querySelector('[data-ap-rec-lbl]');
    var titleEl = card.querySelector('[data-ap-rec-title]');
    var subEl = card.querySelector('[data-ap-rec-sub]');
    var listEl = card.querySelector('[data-ap-list]');
    if (!tEl || !dEl || !pEl || !nEl) return;
    function update() {
      var term = tEl.value === 't2' ? 't2' : 't1';
      var dest = AP_DATA[term][dEl.value] ? dEl.value : 'seoul';
      var ppl = Math.max(1, Math.min(4, parseInt(pEl.value, 10) || 2));
      var isNight = nEl.value === 'night';
      var cfg = AP_DATA[term][dest];
      var toll = 3200;
      var taxiBase = cfg.taxi - toll;
      var taxiTotal = isNight ? Math.round((taxiBase * 1.3) / 1000) * 1000 + toll : cfg.taxi;
      var rows = [
        {
          id: 'allstop',
          name: AP_T.allStop || 'AREX All-Stop',
          meta: tpl(isNight ? AP_T.metaAllNight : AP_T.metaAllDay, { m: cfg.allMin }),
          total: cfg.allStop * ppl,
          per: cfg.allStop,
        },
        {
          id: 'express',
          name: AP_T.express || 'AREX Express',
          meta: tpl(cfg.direct ? AP_T.metaExpDirect : AP_T.metaExpXfer, { m: cfg.expMin }),
          total: cfg.express * ppl,
          per: cfg.express,
        },
        {
          id: 'limo',
          name: AP_T.limo || 'Airport Limousine',
          meta: tpl(isNight ? AP_T.metaLimoNight : AP_T.metaLimoDay, { m: cfg.limoMin }),
          total: cfg.limo * ppl,
          per: cfg.limo,
        },
        {
          id: 'taxi',
          name: isNight ? AP_T.taxiNight || 'Taxi (Night)' : AP_T.taxiDay || 'Taxi',
          meta: tpl(AP_T.metaTaxi, { m: cfg.taxiMin }),
          total: taxiTotal,
          per: Math.round(taxiTotal / ppl),
        },
      ];
      var bestId = 'allstop';
      if (isNight) bestId = ppl >= 3 ? 'taxi' : 'limo';
      else if (ppl >= 3 && taxiTotal <= cfg.limo * ppl + 18000) bestId = 'taxi';
      else if (dest === 'gangnam' && ppl === 1) bestId = 'limo';
      var best = rows.find(function (r) { return r.id === bestId; }) || rows[0];
      if (lblEl) {
        lblEl.textContent = isNight
          ? AP_T.bestNight || 'Best Night'
          : ppl >= 3
            ? tpl(AP_T.bestGroup || 'Best for {n}', { n: ppl })
            : AP_T.bestSolo || 'Best Value';
      }
      if (titleEl) titleEl.textContent = best.name + ' · ₩' + fmt(best.total);
      if (subEl) subEl.textContent = tpl(AP_T.subFmt, { p: fmt(best.per), fx: '≈ ' + fmtFx(best.per), meta: best.meta });
      if (listEl) {
        listEl.innerHTML = rows
          .map(function (r) {
            return (
              '<div class="tool-cmp-row' + (r.id === bestId ? ' tool-cmp-row--best' : '') + '">' +
              '<div><span class="tool-cmp-name">' + r.name + '</span><span class="tool-cmp-meta">' + r.meta + '</span></div>' +
              '<div class="tool-cmp-val">₩' + fmt(r.total) + '<span class="tool-cmp-meta">' + tpl(AP_T.perFmt || '₩{p}/ea', { p: fmt(r.per) }) + '</span></div>' +
              '</div>'
            );
          })
          .join('');
      }
    }
    [tEl, dEl, pEl, nEl].forEach(function (el) { el.addEventListener('change', update); });
    update();
  });

  // 6. Intercity KTX · SRT · Express Bus Calculator (2026 official integrated fares)
  var IC_T = (I18N.calc && I18N.calc.intercity) || {};
  var IC_DATA = {
    busan: { ktxStd: 54400, ktxFirst: 77000, ktxMin: '2h 30m', srtStd: 52600, srtFirst: 76400, srtMin: '2h 25m', busStd: 39000, busFirst: 49000, busMin: '4h 15m' },
    gangneung: { ktxStd: 27600, ktxFirst: 38600, ktxMin: '2h 00m', srtStd: 0, srtFirst: 0, srtMin: '', busStd: 23000, busFirst: 30000, busMin: '2h 50m' },
    gyeongju: { ktxStd: 49300, ktxFirst: 69000, ktxMin: '2h 10m', srtStd: 44600, srtFirst: 64700, srtMin: '2h 00m', busStd: 33600, busFirst: 43600, busMin: '3h 30m' },
    jeonju: { ktxStd: 34400, ktxFirst: 48200, ktxMin: '1h 40m', srtStd: 0, srtFirst: 0, srtMin: '', busStd: 22000, busFirst: 28000, busMin: '2h 50m' },
    daegu: { ktxStd: 43500, ktxFirst: 60900, ktxMin: '1h 45m', srtStd: 38900, srtFirst: 56400, srtMin: '1h 40m', busStd: 30000, busFirst: 39000, busMin: '3h 30m' },
    yeosu: { ktxStd: 47200, ktxFirst: 66000, ktxMin: '2h 50m', srtStd: 41600, srtFirst: 60300, srtMin: '2h 40m', busStd: 32000, busFirst: 42000, busMin: '4h 05m' },
  };
  document.querySelectorAll('[data-tool="intercity"]').forEach(function (card) {
    var cEl = card.querySelector('[data-ic-city]');
    var pEl = card.querySelector('[data-ic-ppl]');
    var clsEl = card.querySelector('[data-ic-cls]');
    var rtEl = card.querySelector('[data-ic-rt]');
    var lblEl = card.querySelector('[data-ic-rec-lbl]');
    var titleEl = card.querySelector('[data-ic-rec-title]');
    var subEl = card.querySelector('[data-ic-rec-sub]');
    var listEl = card.querySelector('[data-ic-list]');
    if (!cEl || !pEl || !clsEl) return;
    function update() {
      var city = IC_DATA[cEl.value] ? cEl.value : 'busan';
      var cfg = IC_DATA[city];
      var ppl = Math.max(1, Math.min(6, parseInt(pEl.value, 10) || 2));
      var isFirst = clsEl.value === 'first';
      var mult = rtEl && rtEl.checked ? 2 : 1;
      var ktxPer = (isFirst ? cfg.ktxFirst : cfg.ktxStd) * mult;
      var srtPer = cfg.srtStd ? (isFirst ? cfg.srtFirst : cfg.srtStd) * mult : 0;
      var busPer = (isFirst ? cfg.busFirst : cfg.busStd) * mult;
      var rows = [
        { id: 'ktx', name: IC_T.ktx || 'KTX', meta: cfg.ktxMin, per: ktxPer, total: ktxPer * ppl, avail: true },
        { id: 'srt', name: IC_T.srt || 'SRT', meta: cfg.srtStd ? cfg.srtMin : IC_T.noSrt || 'N/A', per: srtPer, total: srtPer * ppl, avail: Boolean(cfg.srtStd) },
        { id: 'bus', name: IC_T.bus || 'Express Bus', meta: cfg.busMin, per: busPer, total: busPer * ppl, avail: true },
      ];
      var bestId = cfg.srtStd ? 'srt' : 'ktx';
      var best = rows.find(function (r) { return r.id === bestId; }) || rows[0];
      if (lblEl) lblEl.textContent = IC_T.bestLabel || 'Recommended';
      if (titleEl) titleEl.textContent = best.name + ' · ₩' + fmt(best.total);
      if (subEl) {
        subEl.textContent = tpl(IC_T.subFmt, {
          trip: mult === 2 ? IC_T.roundTrip || 'RT' : IC_T.oneWay || '1-way',
          p: fmt(best.per),
          fx: '≈ ' + fmtFx(best.per),
          meta: best.meta,
        });
      }
      if (listEl) {
        listEl.innerHTML = rows
          .map(function (r) {
            if (!r.avail) {
              return '<div class="tool-cmp-row"><div><span class="tool-cmp-name">' + r.name + '</span><span class="tool-cmp-meta">' + r.meta + '</span></div><div class="tool-cmp-val">—</div></div>';
            }
            return (
              '<div class="tool-cmp-row' + (r.id === bestId ? ' tool-cmp-row--best' : '') + '">' +
              '<div><span class="tool-cmp-name">' + r.name + '</span><span class="tool-cmp-meta">' + r.meta + '</span></div>' +
              '<div class="tool-cmp-val">₩' + fmt(r.total) + '<span class="tool-cmp-meta">' + tpl(IC_T.perFmt || '₩{p}/ea', { p: fmt(r.per) }) + '</span></div>' +
              '</div>'
            );
          })
          .join('');
      }
    }
    [cEl, pEl, clsEl, rtEl].forEach(function (el) { if (el) el.addEventListener('change', update); });
    update();
  });

  // 7. Olive Young Tax-Free Bag Estimator
  var bagBox = document.querySelector('[data-oy-bag]');
  if (bagBox) {
    var picked = new Map();
    var bagOut = bagBox.querySelector('[data-oy-bag-out]');
    var bagBtns = document.querySelectorAll('[data-oy-pick]');
    function renderBag() {
      var sum = 0;
      picked.forEach(function (p) { sum += p; });
      if (!bagOut) return;
      if (sum === 0) {
        bagOut.textContent = I18N.oyBagEmpty || '';
        return;
      }
      var refund = calcKoreaTaxRefund(sum);
      var pay = Math.max(0, sum - refund);
      bagOut.textContent = '₩' + fmt(sum) + ' → -₩' + fmt(refund) + ' Tax-Free = ₩' + fmt(pay) + ' (≈ ' + fmtFx(pay) + ')';
    }
    bagBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-oy-pick');
        var price = parseNum(btn.getAttribute('data-oy-price'));
        if (picked.has(id)) {
          picked.delete(id);
          btn.classList.remove('is-picked');
          btn.textContent = I18N.oyAddBag || '+ Add';
        } else {
          picked.set(id, price);
          btn.classList.add('is-picked');
          btn.textContent = I18N.oyAddedBag || '✓ Added';
        }
        renderBag();
      });
    });
    renderBag();
  }

  // 8. Copy-to-Clipboard buttons (Korean phrase cards & share link)
  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var txt = btn.getAttribute('data-copy-text') || '';
      if (!txt || !navigator.clipboard) return;
      navigator.clipboard.writeText(txt).then(function () {
        var orig = btn.innerHTML;
        btn.textContent = '✓ ' + (I18N.copied || 'Copied');
        setTimeout(function () { btn.innerHTML = orig; }, 1600);
      }).catch(function () {});
    });
  });

  // Close language dropdown when clicking outside
  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.lang-dd[open]').forEach(function (dd) {
      if (!dd.contains(e.target)) dd.removeAttribute('open');
    });
  });
})();
