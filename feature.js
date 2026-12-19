/* Egyptian Soul - "Plan your Marsa Alam week": pick stay dates and trips, get a day-by-day plan, send it as one request. */
window.FEATURE = (() => {
 const st = { start: '', nights: 7, pax: 2, picked: new Set(['abu', 'quad', 'dolphin']) };
 const L = {
  ar: { kick: 'ميزة جديدة', title: 'خطط أسبوعك في مرسى علم <em>في دقيقة.</em>', sub: 'قل لنا متى تصل وكم ليلة، واختر الرحلات. نرتبها لك يومًا بيوم مع أيام راحة بينها، وترسل الخطة بضغطة.', arr: 'يوم الوصول', nights: 'عدد الليالي', pax: 'عدد الأشخاص', trips: 'الرحلات', plan: 'خطتك', d: 'اليوم', arrive: 'الوصول والراحة', rest: 'يوم حر على الشاطئ', leave: 'السفر', pick: 'استلام من الفندق', send: 'أرسل الخطة لنا', sent: 'وصلت الخطة! رقم الطلب', many: 'رحلات كثيرة على عدد الأيام. قلل الرحلات أو زد الليالي.', hotel: 'اسم الفندق', name: 'الاسم', phone: 'واتساب', need: 'اكتب الاسم والرقم والفندق' },
  en: { kick: 'New', title: 'Plan your Marsa Alam week <em>in a minute.</em>', sub: 'Tell us when you arrive and for how many nights, then pick trips. We lay them out day by day with rest days between, and you send the plan in one tap.', arr: 'Arrival day', nights: 'Nights', pax: 'People', trips: 'Trips', plan: 'Your plan', d: 'Day', arrive: 'Arrival & rest', rest: 'Free beach day', leave: 'Departure', pick: 'Hotel pickup', send: 'Send us the plan', sent: 'Plan received! Request no.', many: 'Too many trips for your days. Remove one or add nights.', hotel: 'Hotel', name: 'Name', phone: 'WhatsApp', need: 'Add name, number and hotel' }
 };
 let X;
 function plan(ctx) {
  const N = +st.nights, trips = ctx.C.services.filter(s => st.picked.has(s.id) && s.type !== 'free');
  const days = Array.from({ length: N + 1 }, (_, i) => ({ i, items: [] }));
  // spread trips over days 1..N-1, alternating sea and desert, keeping a gap when possible
  const free = days.slice(1, N).map(d => d.i);
  const order = [...trips].sort((a, b) => (a.type === b.type ? 0 : a.type === 'sea' ? -1 : 1));
  const alt = []; const sea = order.filter(t => t.type === 'sea'), land = order.filter(t => t.type !== 'sea');
  while (sea.length || land.length) { if (sea.length) alt.push(sea.shift()); if (land.length) alt.push(land.shift()); }
  const step = Math.max(1, Math.floor(free.length / Math.max(1, alt.length)));
  let over = false;
  alt.forEach((t, k) => { const idx = Math.min(free.length - 1, k * step); const d = free[idx]; if (d === undefined || days[d].items.length) { const any = free.find(x => !days[x].items.length); if (any === undefined) over = true; else days[any].items.push(t); } else days[d].items.push(t); });
  return { days, over, N };
 }
 const dt = (s, n, lang) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return { iso: d.toISOString().slice(0, 10), txt: d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) }; };
 function draw(ctx) {
  const l = L[ctx.lang], p = plan(ctx);
  ctx.$('#fpPlan').innerHTML = p.days.map(d => { const D = dt(st.start, d.i, ctx.lang); const body = d.i === 0 ? `<span class="fp-rest">${l.arrive}</span>` : d.i === p.N ? `<span class="fp-rest">${l.leave}</span>` : d.items.length ? d.items.map(t => `<div class="fp-trip"><img src="${t.img || 'media/v/' + t.v + '.jpg'}" alt=""><span><b>${ctx.nm(t)}</b>${t.pickup ? `<small>${l.pick} ${t.pickup}</small>` : ''}</span></div>`).join('') : `<span class="fp-rest">${l.rest}</span>`; return `<li class="${d.items.length ? 'has' : ''}"><div class="fp-d"><b>${l.d} ${d.i + 1}</b><small>${D.txt}</small></div><div class="fp-b">${body}</div></li>`; }).join('');
  ctx.$('#fpOver').hidden = !p.over;
 }
 return {
  render(ctx) {
   X = ctx; const l = L[ctx.lang];
   if (!st.start) st.start = ctx.DB.off(2);
   return `<div class="feat fp">
    <div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
    <div class="fp-grid">
     <div class="fp-in">
      <div class="fp-row"><label><span>${l.arr}</span><input type="date" id="fpStart" value="${st.start}" min="${ctx.DB.off(0)}"></label><label><span>${l.nights}</span><select id="fpN">${[3, 4, 5, 6, 7, 8, 10, 14].map(n => `<option ${n == st.nights ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label><span>${l.pax}</span><input type="number" id="fpPax" min="1" value="${st.pax}" dir="ltr"></label></div>
      <p class="fp-lab">${l.trips}</p>
      <div class="fp-trips">${ctx.C.services.filter(s => s.type !== 'free').map(s => `<button type="button" class="fp-t ${st.picked.has(s.id) ? 'on' : ''}" data-fp="${s.id}"><img src="${s.img || 'media/v/' + s.v + '.jpg'}" alt="" loading="lazy"><span>${ctx.nm(s)}</span><i>✓</i></button>`).join('')}</div>
      <div class="fp-row fp-who"><label><span>${l.name}</span><input id="fpName"></label><label><span>${l.phone}</span><input id="fpPhone" inputmode="tel" dir="ltr"></label><label><span>${l.hotel}</span><input id="fpHotel"></label></div>
      <button type="button" class="btn pri wide" id="fpSend">${l.send}</button>
      <p class="err" id="fpErr" hidden>${l.need}</p><p class="fp-ok" id="fpOk" hidden></p>
     </div>
     <div class="fp-out"><p class="fp-lab">${l.plan}</p><ol class="fp-plan" id="fpPlan"></ol><p class="err" id="fpOver" hidden>${l.many}</p></div>
    </div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   $('#fpStart').onchange = e => { st.start = e.target.value; draw(ctx); };
   $('#fpN').onchange = e => { st.nights = +e.target.value; draw(ctx); };
   $('#fpPax').oninput = e => { st.pax = +e.target.value || 1; };
   ctx.$$('[data-fp]').forEach(b => b.onclick = () => { const id = b.dataset.fp; st.picked.has(id) ? st.picked.delete(id) : st.picked.add(id); b.classList.toggle('on'); draw(ctx); });
   $('#fpSend').onclick = () => {
    const l = L[ctx.lang], n = $('#fpName').value.trim(), ph = $('#fpPhone').value.replace(/\D/g, ''), h = $('#fpHotel').value.trim();
    if (n.length < 2 || ph.length < 8 || !h) { $('#fpErr').hidden = false; return; }
    $('#fpErr').hidden = true;
    const p = plan(ctx), lines = p.days.filter(d => d.items.length).map(d => dt(st.start, d.i, 'en').iso + ': ' + d.items.map(t => t.en).join(', '));
    const first = p.days.find(d => d.items.length);
    const it = ctx.DB.add({ name: n, phone: ph, hotel: h, pax: st.pax, services: [...st.picked], date: first ? dt(st.start, first.i, 'en').iso : st.start, time: first ? first.items[0].pickup : '', source: 'website', lang: ctx.lang === 'ar' ? 'ar' : 'en', notes: 'Week plan (' + st.nights + ' nights):\n' + lines.join('\n') });
    $('#fpOk').hidden = false; $('#fpOk').innerHTML = `✓ ${l.sent} <b>${it.id}</b>`;
   };
  }
 };
})();
