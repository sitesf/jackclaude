// Secțiunea Proiecte de pe nexas.ro: o mână de 10 cărți de joc.
// window.nexasCards(element) o montează și întoarce funcția de curățare.
window.nexasCards = root => {
  const base = root.dataset.img || '/catalog/';
  // categoria dă semnul, culoarea cărții și culoarea mesei
  const suits = {
    Auto: ['#00707f', '#00535e', '<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="12" cy="12" r="3"/><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" stroke="currentColor" stroke-width="1.8"/>'],
    Servicii: ['#5b34b8', '#3d2191', '<path d="M14 1 4 14h6l-2 9L20 9h-7z"/>'],
    Medical: ['#a00093', '#74006b', '<path d="M8.5 2h7v6.5H22v7h-6.5V22h-7v-6.5H2v-7h6.5z"/>'],
    Beauty: ['#c2410c', '#8f2f0a', '<path d="M7 2 13.5 13M17 2 10.5 13" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="7.5" cy="17.5" r="3.8"/><circle cx="16.5" cy="17.5" r="3.8"/></g>'],
  };
  const projects = [
    ['electric', 'Service Electric', 'Auto', 'Mașină 3D pe care clientul o vede piesă cu piesă, până la baterie.'],
    ['detailing', 'Detailing Auto', 'Auto', 'Clientul apasă pe mașină și vede ce faci acolo, cât durează și cât costă.'],
    ['curatenie', 'Curățenie', 'Servicii', 'Clientul scrie suprafața și vede pe loc prețul estimat.'],
    ['dentist', 'Stomatologie', 'Medical', 'Cerere de programare pe zi și oră, tarife și articole pentru pacienți.'],
    ['service', 'Service Auto', 'Auto', 'Vopsitorie și tinichigerie, cu prețuri orientative, galerie și programare.'],
    ['electrician', 'Electrician', 'Servicii', 'Cerere de ofertă online și o lumină care urmărește cursorul prin atelier.'],
    ['itp', 'ITP', 'Auto', 'Clientul scrie numărul mașinii și alege prima oră liberă.'],
    ['barber', 'BarberShop', 'Beauty', 'Programări online, cu panou unde vezi rezervările pe zile.'],
    ['deratizare', 'Deratizare', 'Servicii', 'Clientul alege serviciul și suprafața și vede pe loc costul estimat.'],
    ['salon', 'Salon de înfrumusețare', 'Beauty', 'Clienta alege serviciul, ziua și ora și vede prețul înainte de programare.'],
  ];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  root.classList.add('nx-cards');
  root.innerHTML = '<h2>Proiecte</h2><button class="nx-mix" type="button">Amestecă</button><div class="nx-hand">' + projects.map(([slug, name, cat, text], i) => {
    const [ink, , icon] = suits[cat];
    const corner = `<div class="nx-cor" aria-hidden="true">${i ? i + 1 : 'A'}<svg viewBox="0 0 24 24" fill="currentColor">${icon}</svg></div>`;
    return `<div class="nx-card back" tabindex="0" role="group" aria-label="${name}" style="--k:${ink}"><div class="nx-in"><div class="nx-face">${corner}${corner}<div class="nx-mid"><img src="${base}${slug}.webp" alt="" width="760" height="425" draggable="false" decoding="async"><h3>${name}</h3><p>${text}</p><a href="https://${slug}.nexas.ro/" target="_blank" rel="noopener noreferrer" draggable="false">Intră pe site</a></div></div><div class="nx-rear" aria-hidden="true"><span>NEXAS</span></div></div></div>`;
  }).join('') + '</div>';

  const hand = root.querySelector('.nx-hand'), cards = [...hand.children];
  let order = projects.map((_, i) => i), active = 0, peek = -1, busy = true, dealt = false, press = null;
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, calm ? 0 : ms); timers.add(t); };
  const phone = () => root.clientWidth <= 700;
  const topY = () => phone() ? 76 : Math.max(52, root.clientHeight * .09);

  function geometry() {
    const W = root.clientWidth, H = root.clientHeight, ch = cards[0].offsetHeight, cw = cards[0].offsetWidth, small = phone();
    const scale = small ? .4 : .44, room = Math.min(W - cw * scale - (small ? 40 : 28), cw * scale * 6.2);
    return { W, H, ch, scale, small, step: room / 9 };
  }
  function layout(pile) {
    const g = geometry();
    order.forEach((id, k) => {
      const el = cards[id], o = k - 4.5, on = id === active && !pile;
      if (pile) el.style.transform = `translate3d(${(id % 3 - 1) * 5}px,${g.H * .48 - g.ch / 2}px,0) rotate(${id * 37 % 13 - 6}deg) scale(.72)`;
      else if (on) el.style.transform = `translate3d(0,${topY()}px,0) rotate(-1.5deg)`;
      else {
        const lift = id === peek ? g.ch * .13 : 0;
        const y = g.H - g.ch * (.5 + g.scale * (g.small ? .26 : .34)) + o * o * (g.small ? 1.3 : 2.6) - lift;
        el.style.transform = `translate3d(${o * g.step}px,${y}px,0) rotate(${o * (g.small ? 2.6 : 3.6)}deg) scale(${lift ? g.scale * 1.12 : g.scale})`;
      }
      el.style.zIndex = on ? 30 : id === peek ? 25 : k + 1;
      el.classList.toggle('act', on);
      el.classList.toggle('back', !!pile);
    });
    root.style.setProperty('--felt', suits[projects[active][2]][1]);
  }
  const play = id => { if (busy) return; active = id; peek = -1; layout(); };
  const step = d => play(order[(order.indexOf(active) + d + 10) % 10]);
  function deal() {
    order.forEach((id, k) => { cards[id].style.transitionDelay = calm ? '' : k * 45 + 'ms'; });
    layout();
    later(() => { cards.forEach(c => { c.style.transitionDelay = ''; }); busy = false; }, 950);
  }
  function shuffle() {
    if (busy) return;
    busy = true; layout(true);
    later(() => {
      for (let i = 9; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      let n; do n = Math.floor(Math.random() * 10); while (n === active);
      active = n; deal();
    }, 700);
  }
  // cartea din mână de sub deget
  const under = x => {
    const r = root.getBoundingClientRect(), g = geometry();
    const k = Math.max(0, Math.min(9, Math.round((x - r.left - g.W / 2) / g.step + 4.5)));
    if (order[k] !== active) return order[k];
    return order[k + ((x - r.left - g.W / 2) / g.step + 4.5 > k ? 1 : -1)] ?? order[k ? k - 1 : 1];
  };

  // Degetul pe cartea mare o dă la o parte; degetul pe mână plimbă selecția.
  // Mișcarea verticală rămâne scroll de pagină (touch-action: pan-y), iar atunci browserul trimite pointercancel.
  hand.onpointerdown = e => {
    const el = e.target.closest('.nx-card');
    if (busy || !el || e.button || e.target.closest('a')) return;
    const big = cards.indexOf(el) === active;
    press = { id: e.pointerId, big, x: e.clientX, dx: 0 };
    if (!big) { peek = cards.indexOf(el); layout(); }
    hand.setPointerCapture(e.pointerId);
  };
  hand.onpointermove = e => {
    if (!press || e.pointerId !== press.id) return;
    press.dx = e.clientX - press.x;
    if (press.big) {
      cards[active].classList.add('drag');
      cards[active].style.transform = `translate3d(${press.dx}px,${topY()}px,0) rotate(${press.dx * .05 - 1.5}deg)`;
    } else if (Math.abs(press.dx) > 8) {
      const id = under(e.clientX);
      if (id !== peek) { peek = id; layout(); }
    }
  };
  hand.onpointerup = hand.onpointercancel = e => {
    if (!press || e.pointerId !== press.id) return;
    const p = press; press = null;
    cards[active].classList.remove('drag');
    if (e.type === 'pointercancel') { peek = -1; layout(); }
    else if (p.big) Math.abs(p.dx) > 60 ? step(p.dx < 0 ? 1 : -1) : layout();
    else play(peek);
  };
  hand.onkeydown = e => {
    const id = cards.indexOf(e.target);
    if (id >= 0 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); play(id); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
  };
  root.querySelector('.nx-mix').onclick = shuffle;

  // Cărțile se împart prima dată când secțiunea ajunge pe ecran.
  layout(true);
  const seen = new IntersectionObserver(es => {
    if (es.some(x => x.isIntersecting)) { seen.disconnect(); dealt = true; later(deal, 250); }
  }, { threshold: .35 });
  seen.observe(root);
  const size = new ResizeObserver(() => { if (!press) layout(!dealt); });
  size.observe(root);
  return () => { seen.disconnect(); size.disconnect(); timers.forEach(clearTimeout); root.innerHTML = ''; };
};
