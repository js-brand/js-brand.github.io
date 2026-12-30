/* J'S — المنتجات الجديدة: هيرو الكريسماس، الدببة، الفرن، الباندلز، فورم الطلب الخاص، التتبع. من غير مكتبات. */
document.addEventListener('jsapp:ready', () => {
  const { C, $, $$, esc, nm, byId, canBuy, priceLabel, reduced, track, WA, cityAr, phoneRule, normPhone, isNum } = window.JSApp;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- الموسم: بيختفي لوحده بعد الميعاد ---------- */
  const sec = $('[data-season]'), S = C.season || {};
  const seasonOn = !!sec && (!S.until || new Date() < new Date(S.until)) && canBuy(byId(S.product));
  if (sec && !seasonOn) sec.remove();

  /* ---------- تسلسل فتح البوكس مع السكرول ---------- */
  if (seasonOn) {
    const N = 25, cv = $('#xmasCv'), ctx = cv.getContext('2d'), dir = innerWidth <= 820 ? 480 : 760, img = [];
    cv.width = dir; cv.height = Math.round(dir * 900 / 760);
    const url = i => `assets/drops/seq/${dir}/${String(i).padStart(2, '0')}.webp`;
    let want = 0, shown = -1;
    const ready = i => img[i] && img[i].complete && img[i].naturalWidth;
    const paint = () => { let i = want; while (i > 0 && !ready(i)) i--; if (i === shown || !ready(i)) return; shown = i; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(img[i], 0, 0, cv.width, cv.height); };
    const load = i => { if (img[i]) return; const m = img[i] = new Image(); m.decoding = 'async'; m.onload = paint; m.src = url(i); };
    if (reduced) { want = N - 1; load(N - 1); }
    else {
      load(0);
      const rest = () => { for (let i = 1; i < N; i++) load(i); };
      document.readyState === 'complete' ? rest() : addEventListener('load', rest, { once: true });
      let intro = 0, t0 = null, tick = false; const INTRO = .5;            // بيفتح لوحده لحد النص، والسكرول بيكمّل
      const upd = () => {
        tick = false; const r = sec.getBoundingClientRect(), span = r.height - innerHeight, p = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
        const v = clamp(Math.max(intro * INTRO, INTRO * intro + p * (1 - INTRO) * 1.15), 0, 1);
        want = Math.round(v * (N - 1)); sec.style.setProperty('--p', (.2 + v * .8).toFixed(3)); sec.classList.toggle('scrolled', p > .04); paint();
      };
      const ask = () => { if (!tick) { tick = true; requestAnimationFrame(upd); } };
      addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
      const play = now => { if (t0 === null) t0 = now + 500; const k = clamp((now - t0) / 1900, 0, 1); intro = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; upd(); if (k < 1) requestAnimationFrame(play); };
      requestAnimationFrame(play);
    }
  }

  /* ---------- أسعار الكروت من config.js ---------- */
  $$('[data-price]').forEach(el => { const p = byId(el.dataset.price); el.textContent = p ? priceLabel(p) : ''; });
  $$('.dcard [data-add]').forEach(b => { if (!canBuy(byId(b.dataset.add))) { b.disabled = true; b.textContent = 'مش متاح دلوقتي'; } });

  /* ---------- عمق بسيط لصورة الكارت ---------- */
  if (!reduced && matchMedia('(hover:hover)').matches) $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5) * -16 + 'px'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5) * -16 + 'px'); });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--mx', '0px'); c.style.setProperty('--my', '0px'); });
  });

  /* ---------- الدببة ---------- */
  const SAY = ['مبسوط: «المحاضرة اتلغت.»', 'بيدلّع: «شيّرلي حتة… عشان خاطري.»', 'قافش: «مين خد آخر رول؟»', 'مالوش مود: «عندي امتحان بكرة.»'];
  const say = $('#bearSay'), bears = $$('[data-bear]');
  const pick = (i, wig) => { bears.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); say.textContent = SAY[i]; if (wig && !reduced) { const b = bears[i]; b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); } };
  bears.forEach((b, i) => b.addEventListener('click', () => pick(i, true))); if (say) pick(1);

  /* ---------- الفرن: نَيّة ← مخبوزة ---------- */
  (() => {
    const host = $('#bakeFrames'), range = $('#bakeScrub'), tag = $('#bakeTag'), oven = host && host.closest('.oven'); if (!host) return;
    const N = 9; let imgs = [], raf = null;
    const paint = () => {
      const v = Number(range.value) / 100, a = Math.floor(v), t = v - a, q = v / (N - 1);
      imgs.forEach((im, k) => { im.style.opacity = k === a ? 1 : k === a + 1 ? t : 0; });
      range.style.setProperty('--p', q * 100 + '%'); oven.style.setProperty('--b', q); oven.style.setProperty('--heat', clamp(1 - Math.abs(q - .5) * 2, 0, 1));
      const s = q < .16 ? 'نَيّة' : q < .45 ? 'بتنفش' : q < .8 ? 'بتاخد لون' : 'جاهزة للتغميس'; if (tag.textContent !== s) tag.textContent = s; range.setAttribute('aria-valuetext', s);
    };
    const load = () => { if (imgs.length) return; host.innerHTML = Array.from({ length: N }, (_, i) => `<img src="assets/frames/bake-${i}.webp" alt="" width="640" height="640" draggable="false">`).join(''); imgs = $$('img', host); paint(); };
    const play = () => { const s = performance.now(), d = 4200, st = now => { const k = clamp((now - s) / d, 0, 1); range.value = k * (N - 1) * 100; paint(); if (k < 1) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); };
    range.addEventListener('input', () => { load(); cancelAnimationFrame(raf); paint(); });
    if (!('IntersectionObserver' in window)) { load(); return; }
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { load(); o.disconnect(); } }, { rootMargin: '700px' }).observe(host);
    if (reduced) range.value = 800;
    else new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { play(); o.disconnect(); } }, { threshold: .55 }).observe(host);
  })();

  /* ---------- الباندلز ---------- */
  const bg = $('#bundleGrid');
  if (bg) {
    const list = (C.bundles || []).map(b => Object.assign({ p: b.items.map(byId) }, b)).filter(b => b.p.every(canBuy));
    bg.innerHTML = list.map(b => {
      const priced = b.p.every(p => isNum(p.price)), sum = b.p.reduce((s, p) => s + (p.price || 0), 0);
      return `<article class="bundle"><div class="duo"><img src="${esc(b.p[0].thumb || 'assets/drops/thumb-classic.webp')}" alt="" width="240" height="240" loading="lazy">+<img src="${esc(b.p[1].thumb || 'assets/drops/thumb-classic.webp')}" alt="" width="240" height="240" loading="lazy"></div><h3>${esc(b.title)}</h3><p>${esc(b.line)}</p><p class="what">${b.p.map(p => esc(nm(p))).join(' + ')}${priced ? ` · ${sum} جنيه` : ''}</p><button type="button" class="btn bur" data-bundle="${esc(b.id)}">ضيف الاتنين</button></article>`;
    }).join('');
    if (!list.length) $('#bundles').hidden = true;
  }

  /* ---------- التخزين والخَبز: من config.js بس، من غير تخمين ---------- */
  const B = C.bake || {}, WITH = "J'S بتبعتهالك مكتوبة مع عرض السعر.";
  const bf = $('#bakeFacts');
  if (bf) bf.innerHTML = [['التخزين', B.storage || WITH], ['التخمير قبل الفرن', B.proof || WITH], ['الحرارة والوقت', B.oven || WITH], ['مهم', 'العجينة النيّة ماتتاكلش. اخبزها لحد ما تستوي من جوه، واغسل إيدك والأسطح بعد ما تلمسها.']].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

  /* ---------- فورم الطلب الخاص ---------- */
  const f = $('#bakeForm');
  if (f) {
    const min = isNum(B.minQty) && B.minQty > 0 ? B.minQty : 1, d0 = new Date(); d0.setDate(d0.getDate() + (isNum(B.leadDays) ? B.leadDays : 0));
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, minD = iso(d0);
    f.elements.qty.min = min; f.elements.date.min = minD;
    $('#bh-qty').textContent = min > 1 ? `أقل طلب ${min} رول.` : 'اكتب العدد التقريبي.';
    $('#bh-date').textContent = isNum(B.leadDays) ? `بنحتاج ${B.leadDays} يوم على الأقل.` : "الميعاد بيتأكد مع J'S.";
    if (B.sizes && B.sizes.length) { const s = $('#bakeSizes'); s.hidden = false; s.innerHTML = `<label for="b-size">المقاس</label><select id="b-size" name="size">${B.sizes.map(x => `<option>${esc(x)}</option>`).join('')}</select>`; }
    const R = {
      name: v => v.trim().length >= 2 ? '' : 'اكتب اسمك.', phone: phoneRule,
      qty: v => { const n = Number(v); return Number.isInteger(n) && n >= min && n <= 500 ? '' : `اكتب عدد من ${min} لـ 500.`; },
      date: v => !v ? 'اختار اليوم.' : v < minD ? 'اختار يوم جاي.' : '',
      area: v => v.trim().length >= 2 ? '' : 'اكتب منطقتك.'
    };
    const check = k => { const m = R[k](f.elements[k].value); f.elements[k].setAttribute('aria-invalid', m ? 'true' : 'false'); $('#be-' + k).textContent = m; return !m; };
    f.addEventListener('input', e => { if (R[e.target.name] && e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
    f.addEventListener('submit', e => {
      e.preventDefault(); const ok = Object.keys(R).map(check).every(Boolean); $('#bakeErr').textContent = ok ? '' : 'صلّح الخانات اللي باللون الأحمر.';
      if (!ok) { $('[aria-invalid=true]', f).focus(); return; }
      const v = k => f.elements[k] ? f.elements[k].value.trim().replace(/\s*\n\s*/g, '، ') : '';
      const msg = ["طلب خاص من موقع J'S — رول نَيّة للخبز في البيت", '', 'الاسم: ' + v('name'), 'رقم الموبايل: ' + normPhone(v('phone')), 'العدد: ' + v('qty') + ' رول', ...(v('size') ? ['المقاس: ' + v('size')] : []), 'اليوم المطلوب: ' + v('date'), `المنطقة: ${v('area')} — ${cityAr}`, 'طلبات زيادة: ' + (v('notes') || 'مفيش'), '', 'ياريت عرض السعر والميعاد وتعليمات التخزين والخَبز.'].join('\n');
      const u = WA + '?text=' + encodeURIComponent(msg); $('#bakeLink').href = u; $('#bakeSent').hidden = false;
      track('generate_lead', { ids: ['bake-at-home'], quantity: Number(v('qty')) }); window.open(u, '_blank', 'noopener');
    });
    const q = $('[data-bake-wa]'); if (q) q.href = WA + '?text=' + encodeURIComponent("أهلًا J'S! عايز أسأل عن الرول النيّة للخبز في البيت.");
  }

  /* ---------- التتبع: بيتحمّل بس لو في أرقام في config.js ---------- */
  const A = C.analytics || {}, add = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };
  if (A.ga4) { window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', A.ga4); add('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(A.ga4)); }
  if (A.metaPixel) { const n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = []; add('https://connect.facebook.net/en_US/fbevents.js'); fbq('init', A.metaPixel); fbq('track', 'PageView'); }
});
