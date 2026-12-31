// Animasi balik kertas + geser untuk foto Jurnal
(() => {
  const stack = document.getElementById('polaroidStack');
  const next = document.getElementById('polNextBtn');
  const prev = document.getElementById('polPrevBtn');
  if (!stack || !next || !prev) return;

  stack.style.perspective = '1400px';
  stack.style.cursor = 'grab';
  stack.style.touchAction = 'pan-y';   // HP tetap bisa scroll atas-bawah
  stack.style.userSelect = 'none';
  stack.addEventListener('dragstart', e => e.preventDefault());

  const atas = () => [...stack.querySelectorAll('.polaroid-card:not(.salinan)')]
    .find(c => c.style.zIndex === '30');
  const terbalik = 'translateX(-30px) rotateY(-135deg) rotate(-6deg)';
  const opsi = { duration: 1000, easing: 'cubic-bezier(.45,.05,.25,1)' };
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // dipasang dengan "true" agar jalan sebelum foto diganti
  next.addEventListener('click', () => {
    const lama = atas();
    if (!lama || tenang) return;
    const salinan = lama.cloneNode(true);
    salinan.classList.add('salinan');
    Object.assign(salinan.style, { zIndex: 40, transition: 'none', pointerEvents: 'none', transformOrigin: 'left center' });
    setTimeout(() => {
      stack.append(salinan);
      salinan.animate([
        { transform: salinan.style.transform, opacity: 1 },
        { opacity: 1, offset: 0.6 },
        { transform: terbalik, opacity: 0 }
      ], { ...opsi, fill: 'forwards' }).onfinish = () => salinan.remove();
    });
  }, true);

  prev.addEventListener('click', () => {
    if (tenang) return;
    setTimeout(() => {
      const baru = atas();
      if (!baru) return;
      baru.style.transformOrigin = 'left center';
      baru.animate([
        { transform: terbalik, opacity: 0 },
        { opacity: 1, offset: 0.4 },
        { transform: baru.style.transform, opacity: 1 }
      ], opsi);
    });
  }, true);

  // geser dengan mouse atau jari
  let mulai = null, kartu = null, asal = '';
  stack.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    kartu = atas();
    if (!kartu) return;
    mulai = e.clientX;
    asal = kartu.style.transform;
    kartu.style.transition = 'none';
    kartu.style.transformOrigin = 'left center';
    stack.setPointerCapture(e.pointerId);
    stack.style.cursor = 'grabbing';
  });
  stack.addEventListener('pointermove', e => {
    if (mulai === null) return;
    const dx = e.clientX - mulai;
    const putar = Math.max(-60, Math.min(0, dx / 4));
    kartu.style.transform = `${asal} translateX(${dx / 5}px) rotateY(${putar}deg)`;
  });
  function lepas(e) {
    if (mulai === null) return;
    const dx = e.type === 'pointercancel' ? 0 : e.clientX - mulai;
    mulai = null;
    stack.style.cursor = 'grab';
    if (dx < -60) next.click();
    kartu.style.transition = '';
    kartu.style.transform = asal;
    if (dx > 60) prev.click();
  }
  stack.addEventListener('pointerup', lepas);
  stack.addEventListener('pointercancel', lepas);
})();
