// TABEL UANG KAS. Tempel ID Google Sheet di bawah ini.
const SHEET_ID = '10eVN48raZ2M7_5CQO9gtyRo4Nv7X_W-aK3JNgEjbytM';
const NAMA_TAB = 'Kas';

(() => {
  const BULAN = ['Agustus', 'September', 'Oktober', 'November', 'Desember', 'Januari'];
  // Pertahankan kapitalisasi nama yang diterima formulir kas.
  const NAMA = MEMBERS.map(({ name }) =>
    name.toLowerCase().replace(/(^|\s)[a-z]/g, (huruf) => huruf.toUpperCase()),
  );
  const bagian = document.getElementById('program');
  if (!bagian) return;

  const kas = document.createElement('div');
  kas.id = 'kas';
  kas.innerHTML = `<h2>Uang kas kelas.</h2><div class="total">Rp 0</div><p class="info"></p>
    <input placeholder="Cari nama..." aria-label="Cari nama">
    <div class="kotak"><table><thead></thead><tbody></tbody></table></div>`;
  bagian.append(kas);

  /* ==========================================
   PEMBAYARAN KAS ST-3
   ========================================== */

  const panel = document.createElement('div');

  panel.className = 'kas-actions';

  panel.innerHTML = `
  <button type="button">
    Bayar QRIS
  </button>

  <button type="button">
    Upload Bukti
  </button>
`;

  kas.querySelector('.info').after(panel);

  /* POPUP PEMBAYARAN */

  const popup = document.createElement('dialog');

  popup.id = 'kasPopup';

  popup.innerHTML = `

  <button type="button" class="tutup-kas" aria-label="Tutup">
    ✕
  </button>

  <section>

    <h3>Pembayaran Kas</h3>

    <p>Scan QRIS untuk melakukan pembayaran.</p>

    <img src="./qris.jpg" alt="QRIS Kas ST3, Service">

    <a href="./qris.jpg" download>
      Unduh QRIS
    </a>

  </section>

  <form method="post" target="_blank" rel="noopener">

    <h3>Upload Bukti Pembayaran</h3>

<div class="pilih-anggota">

  <input
    type="text"
    id="cariAnggotaKas"
    name="nama"
    placeholder="🔍 Cari nama anggota..."
    autocomplete="off"
    required
  >

  <div id="daftarAnggotaKas" hidden></div>

</div>

    <input
      name="kode"
      type="password"
      placeholder="Kode kelas"
      required
    >

    <input
      type="file"
      accept="image/jpeg,image/png"
      required
    >

    <input type="hidden" name="foto">

    <img hidden alt="Preview bukti pembayaran">

    <p role="status">
      JPG atau PNG • Maksimal 5 MB
    </p>

    <button type="submit" disabled>
      Kirim Bukti
    </button>

  </form>

`;

  document.body.append(popup);

  /* GOOGLE APPS SCRIPT */

  const formKas = popup.querySelector('form');

  formKas.action =
    'https://script.google.com/macros/s/AKfycbzLuy6RpfBqUQaaZm2KOZ2VVGNnsSYmv0rG5xyBb3TzGE7zvDSX2mATDA_A_DBlTTXz/exec';

  /* MENGAMBIL NAMA ANGGOTA OTOMATIS */

  const cariAnggota = document.getElementById('cariAnggotaKas');

  const daftarAnggota = document.getElementById('daftarAnggotaKas');

  function tampilkanAnggota() {
    const kata = cariAnggota.value.toLowerCase();

    daftarAnggota.innerHTML = '';

    const hasil = NAMA.filter((nama) => nama.toLowerCase().includes(kata));

    hasil.forEach((nama) => {
      const item = document.createElement('button');

      item.type = 'button';

      item.textContent = nama;

      item.onclick = () => {
        cariAnggota.value = nama;

        cariAnggota.setCustomValidity('');

        daftarAnggota.hidden = true;
      };

      daftarAnggota.appendChild(item);
    });

    if (!hasil.length) {
      daftarAnggota.textContent = 'Nama tidak ditemukan';
    }

    daftarAnggota.hidden = false;
  }

  cariAnggota.addEventListener('focus', tampilkanAnggota);

  cariAnggota.addEventListener('click', tampilkanAnggota);

  cariAnggota.addEventListener('input', () => {
    cariAnggota.setCustomValidity(NAMA.includes(cariAnggota.value) ? '' : 'Pilih nama anggota dari daftar.');

    tampilkanAnggota();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.pilih-anggota')) {
      daftarAnggota.hidden = true;
    }
  });

  /* MEMBUKA POPUP */

  panel.onclick = (e) => {
    if (!e.target.matches('button')) return;

    formKas.hidden = e.target === panel.firstElementChild;

    popup.querySelector('section').hidden = !formKas.hidden;

    popup.showModal();
  };

  /* MENUTUP POPUP */

  popup.querySelector('.tutup-kas').onclick = () => {
    popup.close();
  };

  /* PREVIEW FOTO */

  const pilih = formKas.querySelector('[type=file]');
  const preview = formKas.querySelector('img');
  const pesan = formKas.querySelector('p');
  const kirim = formKas.querySelector('button[type=submit]');

  pilih.onchange = () => {
    const f = pilih.files[0];

    kirim.disabled = true;
    preview.hidden = true;
    formKas.elements.foto.value = '';

    pesan.textContent = 'Pilih JPG atau PNG maksimal 5 MB';

    if (!f) return;

    if (!['image/jpeg', 'image/png'].includes(f.type)) {
      return;
    }

    if (f.size > 5242880) return;

    const reader = new FileReader();

    reader.onload = () => {
      if (pilih.files[0] !== f) return;

      preview.src = reader.result;

      preview.hidden = false;

      formKas.elements.foto.value = reader.result.split(',')[1];

      pesan.textContent = 'Periksa nama dan foto sebelum dikirim.';

      kirim.disabled = false;
    };

    reader.readAsDataURL(f);
  };

  /* MENGIRIM BUKTI */

  formKas.onsubmit = (e) => {
    if (!formKas.elements.foto.value || kirim.disabled) {
      return e.preventDefault();
    }

    kirim.disabled = true;

    pesan.textContent = 'Mengirim... cek hasil di tab baru.';

    setTimeout(() => {
      kirim.disabled = false;
    }, 5000);
  };

  const $ = (s) => kas.querySelector(s);
  const aman = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
  let kolom = ['No', 'Nama', ...BULAN];
  let data = NAMA.map((n, i) => [i + 1, n, ...BULAN.map(() => '')]);
  let total = 0,
    sidik = '',
    terlihat = false;

  function hitung(tujuan) {
    const awal = total,
      mulai = performance.now();
    total = tujuan;
    const langkah = (t) => {
      const p = Math.min((t - mulai) / 900, 1);
      $('.total').textContent = rupiah(awal + (tujuan - awal) * Math.max(p, 0));
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  }

  function tampil(animasi) {
    const cari = $('input').value.toLowerCase();
    $('thead').innerHTML = `<tr>${kolom.map((k) => `<th>${aman(k)}</th>`).join('')}</tr>`;
    $('tbody').innerHTML = data
      .filter((r) => String(r[1]).toLowerCase().includes(cari))
      .map(
        (r, i) =>
          `<tr class="${animasi ? 'masuk' : ''}" style="animation-delay:${i * 30}ms">${r
            .map(
              (v, k) =>
                `<td>${k < 2 ? aman(v) : v === '' ? '–' : `<span class="bayar">${typeof v === 'number' ? rupiah(v) : aman(v)}</span>`}</td>`,
            )
            .join('')}</tr>`,
      )
      .join('');
  }
  $('input').oninput = () => tampil(false);

  // data dari Google Sheets
  window.terimaKas = (res) => {
    if (res.status === 'error') {
      $('.info').textContent = 'Sheet tidak bisa dibaca. Cek ID, nama tab, dan akses berbagi.';
      return;
    }
    // kolom tanpa judul tidak ditampilkan
    const pakai = res.table.cols.map((c, i) => (c.label ? i : -1)).filter((i) => i >= 0);
    const kepala = pakai.map((i) => res.table.cols[i].label);
    const isi = res.table.rows.map((r) => pakai.map((i) => r.c[i]?.v ?? ''));
    const baru = JSON.stringify([kepala, isi]);
    $('.info').textContent = 'Diperbarui ' + new Date().toLocaleTimeString('id-ID');
    if (baru === sidik) return;
    sidik = baru;
    kolom = kepala;
    data = isi;
    tampil(terlihat);
    hitung(data.reduce((s, r) => s + r.slice(2).reduce((a, v) => a + (typeof v === 'number' ? v : 0), 0), 0));
  };
  function ambil() {
    const s = document.createElement('script');
    s.src = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=responseHandler:terimaKas&headers=1&sheet=${encodeURIComponent(NAMA_TAB)}&_=${Date.now()}`;
    s.onload = () => s.remove();
    s.onerror = () => {
      s.remove();
      $('.info').textContent = 'Gagal mengambil data. Cek internet dan akses sheet.';
    };
    document.body.append(s);
  }

  tampil(false);
  new IntersectionObserver((e, o) => {
    if (e[0].isIntersecting) {
      terlihat = true;
      tampil(true);
      o.disconnect();
    }
  }).observe($('.kotak'));
  if (SHEET_ID) {
    ambil();
    setInterval(ambil, 30000);
  } else $('.info').textContent = 'Database belum disambungkan.';
})();
