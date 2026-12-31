// TABEL UANG KAS. Tempel ID Google Sheet di bawah ini.
const SHEET_ID = "10eVN48raZ2M7_5CQO9gtyRo4Nv7X_W-aK3JNgEjbytM";
const NAMA_TAB = "Kas";

(() => {
  const BULAN = ["Agustus", "September", "Oktober", "November", "Desember", "Januari"];
  const NAMA = ["Muyassaroh", "Nur Lailatul Ulul Ilmi", "Luluk Roudhotul Jannah", "Afifah", "Hilmania Rahma", "Sherin Nur Ghina Khalidah", "Juang Raghib Ashfahaniy", "Anithousiyyu Aufa Allabiba", "Naurah Filzah Zafirah", "Nil Na Elminnah", "Citra Anggraini", "Laili Ariana Wahida", "Nurul Fatimah Azzahra", "Nadira Syawaliah", "Dilla Zahra Dwi A", "Anatasya Febriane Putri", "Tsaniyah Putri Akmaliatuz Zahroh", "Ziddan Husni Abdillah", "Muhammad Wildan Al Rasyid", "Hilmi Ahmad", "Muhammad Zukhrufusurur", "Fajrin Diksy Sa'dillah", "Cindy Varissyah", "Ahmad Najmi Ali Nurdin", "Mohamad Nabil Muzakki", "Firoos Fikri", "Muhammad Fathoni Abdillah", "M. Maulana Abyan Syahrial Putera", "Faiz Ifyan", "Al Fath Daffa Jumadi", "Muhammad Aries Hidayatulloh", "Muhammad Zidni Ilman Nafi'a", "M. Yassir Ali Azizi", "Achmad Fajrul Trisnawan", "Fatiyyah Najma Azimah", "Muhammad Rizki Abdullah", "Salwa Khansa Ulinnuha", "Clairine Dzakiyah Syammaja Putri"];
  const bagian = document.getElementById('program');
  if (!bagian) return;

  // sembunyikan isi agenda lama, ganti label menu
  [...bagian.children].forEach(el => el.style.display = 'none');
  document.querySelectorAll('a[href="#program"]').forEach(a => {
    if (a.textContent.trim() === 'Agenda') a.textContent = 'Uang Kas';
  });

  const gaya = document.createElement('style');
  gaya.textContent = `
    #kas{max-width:80rem;margin:auto;color:#0b2416}
    #kas h2{font-size:clamp(2rem,4vw,3.5rem);font-weight:700;line-height:1.1}
    #kas .total{font-size:2rem;font-weight:700;color:#0d4f2e;margin:.5rem 0}
    #kas input{width:100%;max-width:320px;padding:.6rem 1rem;border:1px solid #cbd5cd;border-radius:99px;margin:1rem 0}
    #kas .kotak{max-height:70vh;overflow:auto;overscroll-behavior:contain;background:#fff;border-radius:1rem;border:1px solid #e3e6df}
    #kas table{width:100%;border-collapse:collapse;font-size:.9rem;white-space:nowrap}
    #kas th,#kas td{padding:.7rem 1rem;border-bottom:1px solid #eef0ea;text-align:left}
    #kas th{position:sticky;top:0;z-index:2;background:#0b2416;color:#fff}
    #kas .bayar{background:#e2f2e7;color:#0d4f2e;padding:.2rem .6rem;border-radius:99px;font-weight:600}
    #kas tbody tr.masuk{animation:masuk .45s ease both}
    @keyframes masuk{from{opacity:0;transform:translateY(14px)}}
    @media(prefers-reduced-motion:reduce){#kas tr{animation:none!important}}`;
  document.head.append(gaya);

  const kas = document.createElement('div');
  kas.id = 'kas';
  kas.innerHTML = `<h2>Uang kas kelas.</h2><div class="total">Rp 0</div><p class="info"></p>
    <input placeholder="Cari nama..." aria-label="Cari nama">
    <div class="kotak"><table><thead></thead><tbody></tbody></table></div>`;
  bagian.append(kas);
  const $ = s => kas.querySelector(s);
  const aman = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const rupiah = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
  let kolom = ['No', 'Nama', ...BULAN];
  let data = NAMA.map((n, i) => [i + 1, n, ...BULAN.map(() => '')]);
  let total = 0, sidik = '', terlihat = false;

  function hitung(tujuan) {
    const awal = total, mulai = performance.now();
    total = tujuan;
    const langkah = t => {
      const p = Math.min((t - mulai) / 900, 1);
      $('.total').textContent = rupiah(awal + (tujuan - awal) * Math.max(p, 0));
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  }

  function tampil(animasi) {
    const cari = $('input').value.toLowerCase();
    $('thead').innerHTML = `<tr>${kolom.map(k => `<th>${aman(k)}</th>`).join('')}</tr>`;
    $('tbody').innerHTML = data.filter(r => String(r[1]).toLowerCase().includes(cari)).map((r, i) =>
      `<tr class="${animasi ? 'masuk' : ''}" style="animation-delay:${i * 30}ms">${r.map((v, k) =>
        `<td>${k < 2 ? aman(v) : v === '' ? '–' : `<span class="bayar">${typeof v === 'number' ? rupiah(v) : aman(v)}</span>`}</td>`).join('')}</tr>`).join('');
  }
  $('input').oninput = () => tampil(false);

  // data dari Google Sheets
  window.terimaKas = res => {
    if (res.status === 'error') { $('.info').textContent = 'Sheet tidak bisa dibaca. Cek ID, nama tab, dan akses berbagi.'; return; }
    // kolom tanpa judul tidak ditampilkan
    const pakai = res.table.cols.map((c, i) => c.label ? i : -1).filter(i => i >= 0);
    const kepala = pakai.map(i => res.table.cols[i].label);
    const isi = res.table.rows.map(r => pakai.map(i => r.c[i]?.v ?? ''));
    const baru = JSON.stringify([kepala, isi]);
    $('.info').textContent = 'Diperbarui ' + new Date().toLocaleTimeString('id-ID');
    if (baru === sidik) return;
    sidik = baru; kolom = kepala; data = isi;
    tampil(terlihat);
    hitung(data.reduce((s, r) => s + r.slice(2).reduce((a, v) => a + (typeof v === 'number' ? v : 0), 0), 0));
  };
  function ambil() {
    const s = document.createElement('script');
    s.src = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=responseHandler:terimaKas&headers=1&sheet=${encodeURIComponent(NAMA_TAB)}&_=${Date.now()}`;
    s.onload = () => s.remove();
    s.onerror = () => { s.remove(); $('.info').textContent = 'Gagal mengambil data. Cek internet dan akses sheet.'; };
    document.body.append(s);
  }

  tampil(false);
  new IntersectionObserver((e, o) => {
    if (e[0].isIntersecting) { terlihat = true; tampil(true); o.disconnect(); }
  }).observe($('.kotak'));
  if (SHEET_ID) { ambil(); setInterval(ambil, 30000); }
  else $('.info').textContent = 'Database belum disambungkan.';
})();
