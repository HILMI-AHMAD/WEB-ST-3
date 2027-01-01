// Naga air khusus perangkat dengan mouse

(() => {

  if (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(max-width: 767px)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const UKURAN = 0.5;
  const N = 30;       // panjang badan
  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9999';
  document.body.append(c);
  const g = c.getContext('2d');
  function atur() {
    const r = Math.min(window.devicePixelRatio || 1, 1.25);
    c.width = innerWidth * r; c.height = innerHeight * r;
    g.setTransform(r, 0, 0, r, 0, 0);
  }
  atur(); addEventListener('resize', atur);

  const tujuan = { x: innerWidth * 0.7, y: innerHeight * 0.4 };
  const badan = Array.from({ length: N }, (_, i) => ({ x: tujuan.x + i * 6, y: tujuan.y }));
  const air = [];
  let running = false;
  let lastMove = performance.now();
  const ikut = e => {
    tujuan.x = e.clientX;
    tujuan.y = e.clientY;
    lastMove = performance.now();
    if (!running) {
      running = true;
      requestAnimationFrame(gambar);
    }
  };
  addEventListener('pointermove', ikut);
  addEventListener('pointerdown', ikut);
  addEventListener('touchmove', e => ikut(e.touches[0]), { passive: true });

  const bulat = (x, y, r, warna) => { g.fillStyle = warna; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const garis = (titik, lebar, warna) => {
    g.strokeStyle = warna; g.lineWidth = lebar; g.beginPath();
    titik.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
    g.stroke();
  };

  // Membatasi animasi mendekati 60 FPS
    const FPS = 60;
    const frameInterval = 1000 / FPS;
    let lastFrame = 0;

  function gambar(t) {
  const elapsed = t - lastFrame;

  if (elapsed < frameInterval - 0.5) {
    requestAnimationFrame(gambar);
    return;
  }

  lastFrame = elapsed > frameInterval * 2
    ? t
    : lastFrame + frameInterval;
    g.clearRect(0, 0, innerWidth, innerHeight);
    g.lineCap = g.lineJoin = 'round';
    const kepala = badan[0];
    // saat mouse diam, naga berenang pelan di sekitarnya
    kepala.x += (tujuan.x + Math.cos(t / 600) * 22 - kepala.x) * 0.09;
    kepala.y += (tujuan.y + Math.sin(t / 400) * 16 - kepala.y) * 0.09;
    for (let i = 1; i < N; i++) {
      const a = badan[i - 1], b = badan[i];
      const s = Math.atan2(b.y - a.y, b.x - a.x);
      b.x = a.x + Math.cos(s) * 6 * UKURAN;
      b.y = a.y + Math.sin(s) * 6 * UKURAN;
    }
    // liukan badan
    const bentuk = badan.map((p, i) => {
      const a = badan[Math.max(i - 1, 0)], b = badan[Math.min(i + 1, N - 1)];
      const s = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;
      const liuk = Math.sin(t / 170 - i * 0.42) * Math.min(i / 6, 1) * 7 * UKURAN;
      return { x: p.x + Math.cos(s) * liuk, y: p.y + Math.sin(s) * liuk, s };
    });

    // air dari ekor
    const ujung = bentuk[N - 1];
    for (let i = 0; i < 1; i++) air.push({
      x: ujung.x, y: ujung.y, vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.3) * 1.4, r: 2 + Math.random() * 3.5, umur: 1 });
    for (let i = air.length - 1; i >= 0; i--) {
      const d = air[i];
      d.x += d.vx; d.y += d.vy; d.vy += 0.02; d.umur -= 0.018;
      if (d.umur <= 0) { air.splice(i, 1); continue; }
      bulat(d.x, d.y, d.r * d.umur * UKURAN, `rgba(56,150,255,${d.umur * 0.55})`);
    }
    // pita air mengalir di belakang badan
    [-1, 0, 1].forEach(k => {
      const pita = bentuk.slice(18).map((p, i) => {
        const o = k * i * 0.8 + Math.sin(t / 130 - i * 0.6 + k * 2) * i * 0.35;
        return { x: p.x + Math.cos(p.s) * o * UKURAN, y: p.y + Math.sin(p.s) * o * UKURAN };
      });
      garis(pita, 3 * UKURAN, 'rgba(90,180,255,.35)');
    });

    g.shadowColor = '#2f8bff';
    g.shadowBlur = 7;
    // badan, dari ekor ke kepala
    for (let i = N - 1; i > 0; i--) {
      const p = bentuk[i], r = (11 * (1 - i / N) + 1.5) * UKURAN;
      bulat(p.x, p.y, r, `hsl(${215 - i},90%,${42 + i}%)`);
      if (i % 4 === 2) bulat(p.x + Math.cos(p.s) * r, p.y + Math.sin(p.s) * r, r * 0.4, '#8fe3ff'); // sirip
    }
    g.shadowBlur = 0;

    // kepala menghadap arah gerak
    g.save();
    g.translate(bentuk[0].x, bentuk[0].y);
    g.rotate(Math.atan2(kepala.y - badan[2].y, kepala.x - badan[2].x));
    g.scale(UKURAN, UKURAN);
    [-1, 1].forEach(k => {
      garis([{ x: -4, y: k * 8 }, { x: -16, y: k * 17 }, { x: -27, y: k * 16 }], 3, '#c9f2ff'); // tanduk
      garis([{ x: 17, y: k * 5 }, { x: 24, y: k * 14 }, { x: 14 + Math.sin(t / 150) * 3, y: k * 22 }], 1.5, '#7fd4ff'); // kumis
    });
    g.fillStyle = '#1757d6';
    g.beginPath(); g.ellipse(4, 0, 17, 12, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(17, 0, 9, 7, 0, 0, 7); g.fill();
    [-1, 1].forEach(k => { bulat(6, k * 6, 3.8, '#fff'); bulat(7.5, k * 6, 2, '#06153a'); });
    g.restore();
    running = t - lastMove < 1000;
    if (running) requestAnimationFrame(gambar);
  }
  running = true;
  requestAnimationFrame(gambar);
})();
