// ---------------------------------------------------------
    // 1. DATA 36 ANGGOTA: ["Nama", "Jabatan", "Divisi"]
    // Foto: folder "anggota", nama file sesuai nomor urut:
    // anggota/1.jpg, anggota/2.jpg, ... anggota/36.jpg
    // Divisi: BPH, PDD, Acara, Humas, atau Logistik
    // ---------------------------------------------------------
const DAFTAR = [
  // Matematika (260601...)
  ["MUYASSAROH", "Mahasiswa", "Matematika"],
  ["NUR LAILATUL ULUL ILMI", "Mahasiswa", "Matematika"],
  ["LULUK ROUDHOTUL JANNAH", "Mahasiswa", "Matematika"],
  ["AFIFAH", "Mahasiswa", "Matematika"],
  ["HILMANIA RAHMA", "Mahasiswa", "Matematika"],

  // Biologi (260602...)
  ["SHERIN NUR GHINA KHALIDAH", "Mahasiswa", "Biologi"],
  ["JUANG RAGHIB ASHFAHANIY", "Mahasiswa", "Biologi"],
  ["ANITHOUSIYYU AUFA ALLABIBA", "Mahasiswa", "Biologi"],
  ["NAURAH FILZAH ZAFIRAH", "Mahasiswa", "Biologi"],

  // Kimia (260603...)
  ["NIL NA ELMINNAH", "Bendahara 2", "Kimia"],
  ["CITRA ANGGRAINI", "Mahasiswa", "Kimia"],
  ["LAILI ARIANA WAHIDA", "Mahasiswa", "Kimia"],
  ["NURUL FATIMAH AZZAHRA", "Mahasiswa", "Kimia"],
  ["NADIRA SYAWALIAH", "Mahasiswa", "Kimia"],
  ["DILLA ZAHRA DWI A", "Mahasiswa", "Kimia"],
  ["ANATASYA FEBRIANE PUTRI", "Mahasiswa", "Kimia"],
  ["TSANIYAH PUTRI AKMALIATUZ ZAHROH", "Mahasiswa", "Kimia"],

  // Informatika (260605...)
  ["ZIDDAN HUSNI ABDILLAH", "Mahasiswa", "Informatika"],
  ["MUHAMMAD WILDAN AL RASYID", "Wakil Ketua", "Informatika"],
  ["HILMI AHMAD", "Bendahara 1", "Informatika"],
  ["MUHAMMAD ZUKHRUFUSURUR", "Mahasiswa", "Informatika"],
  ["FAJRIN DIKSY SA'DILLAH", "Mahasiswa", "Informatika"],
  ["CINDY VARISSYAH", "Mahasiswa", "Informatika"],
  ["AHMAD NAJMI ALI NURDIN", "Mahasiswa", "Informatika"],
  ["MOHAMAD NABIL MUZAKKI", "Mahasiswa", "Informatika"],
  ["FIROOS FIKRI", "Mahasiswa", "Informatika"],
  ["MUHAMMAD FATHONI ABDILLAH", "Mahasiswa", "Informatika"],
  ["M. MAULANA ABYAN SYAHRIAL PUTERA", "Mahasiswa", "Informatika"],
  ["FAIZ IFYAN", "Mahasiswa", "Informatika"],
  ["AL FATH DAFFA JUMADI", "Mahasiswa", "Informatika"],
  ["MUHAMMAD ARIES HIDAYATULLOH", "Mahasiswa", "Informatika"],
  ["MUHAMMAD ZIDNI ILMAN NAFI'A", "Mahasiswa", "Informatika"],
  ["M. YASSIR ALI AZIZI", "Mahasiswa", "Informatika"],

  // Arsitektur (260606...)
  ["ACHMAD FAJRUL TRISNAWAN", "Mahasiswa", "Arsitektur"],

  // Perpustakaan & Sains Informasi / PSI (260607...)
  ["FATIYYAH NAJMA AZIMAH", "Mahasiswa", "PSI"],
  ["MUHAMMAD RIZKI ABDULLAH", "Ketua Kelas", "PSI"],
  ["SALWA KHANSA ULINNUHA", "Sekretaris", "PSI"],
  ["CLAIRINE DZAKIYAH SYAMMAJA PUTRI", "Mahasiswa", "PSI"],
];
const KODE = {
  Matematika: 'MAT',
  Biologi: 'BIO',
  Kimia: 'KIM',
  Informatika: 'TI',
  Arsitektur: 'ARS',
  PSI: 'PSI'
};
    const urut = {};
    const MEMBERS = DAFTAR.map(([name, role, div], i) => {
      urut[div] = (urut[div] || 0) + 1;
      return {
        id: i + 1, name, role, div,
        code: `${KODE[div]}-${String(urut[div]).padStart(2, '0')}`,
        initial: name.split(' ').slice(0, 2).map(k => k[0]).join('').toUpperCase(),
        foto: `anggota/${name.toLowerCase()}.jpg`,
        bio: `${name}, ${role}.`,
        tasks: []
      };
    });

    // Sesuaikan angka "15" di halaman dengan jumlah anggota
    document.querySelectorAll('p, span').forEach(el => {
      const t = el.textContent.trim();
      if (!el.children.length && (t === '15' || t === '15 Slot')) el.textContent = t.replace('15', MEMBERS.length);
    });

    const DIV_COLORS = {
       Matematika: 'starburst-matematika',
      Biologi: 'starburst-biologi',
      Kimia: 'starburst-kimia',
      Informatika: 'starburst-informatika',
      Arsitektur: 'starburst-arsitektur',
     PSI: 'starburst-psi'
    };

    // ---------------------------------------------------------
    // 2. DATA AGENDA / PROGRAM KERJA
    // ---------------------------------------------------------
    const PROGRAMS = [
      { num: '01', status: 'Berjalan', active: true, range: 'Fase 1 — 6', cat: 'Unggulan', title: 'Website & Identitas Digital Kelas', desc: 'Membangun portal profil resmi kelas untuk merangkum struktur, arsip materi, jadwal, serta galeri kebersamaan.' },
      { num: '02', status: 'Berjalan', active: true, range: 'Fase 1 — 2', cat: 'Akademik', title: 'Belajar Bareng & Bank Soal', desc: 'Sesi diskusi rutin menghadapi praktikum, kuis, UTS, dan UAS lengkap dengan catatan ringkas kolektif.' },
      { num: '03', status: 'Direncanakan', active: false, range: 'Fase 2 — 3', cat: 'Kreatif', title: 'Desain Atribut & PDH Kelas', desc: 'Penyusunan konsep visual, voting desain, dan produksi jaket/PDH sebagai identitas kebanggaan kelas.' },
      { num: '04', status: 'Direncanakan', active: false, range: 'Fase 3 — 4', cat: 'Portofolio', title: 'Mini Showcase Proyek Mahasiswa', desc: 'Wadah berbagi karya web, UI/UX, atau aplikasi kecil buatan teman sekelas untuk saling memberi masukan.' },
      { num: '05', status: 'Direncanakan', active: false, range: 'Fase 4 — 5', cat: 'Komunitas', title: 'Olahraga & Nongkrong Rutin', desc: 'Agenda santai di luar jam kuliah seperti futsal, lari pagi, atau ngopi bareng demi menjaga kekompakan.' },
      { num: '06', status: 'Direncanakan', active: false, range: 'Fase 6', cat: 'Kebersamaan', title: 'Malam Keakraban & Rekap Akhir', desc: 'Penutupan semester dengan sesi refleksi, pemutaran video rekap dokumentasi, dan makan bersama.' }
    ];

    // ---------------------------------------------------------
    // 3. DATA TIMELINE 6 FASE
    // ---------------------------------------------------------
    const TIMELINES = [
      { id: 'Mg 01', label: 'Fase 01', period: 'Agustus 2026', title: 'Adaptasi & Pembentukan Struktur', points: ['Pengenalan antar anggota kelas dan dosen wali', 'Pemilihan ketua, BPH, serta pembagian 5 divisi', 'Pembuatan grup komunikasi dan arsip materi'] },
      { id: 'Mg 02', label: 'Fase 02', period: 'September 2026', title: 'Peluncuran Website & Kas Kelas', points: ['Pengumpulan foto profil dan biodata singkat', 'Rilis perdana website kelas ke seluruh anggota', 'Mulai jadwal belajar bareng mata kuliah inti'] },
      { id: 'Mg 03', label: 'Fase 03', period: 'Oktober 2026', title: 'Persiapan UTS & Desain Atribut', points: ['Diskusi intensif serta berbagi rangkuman UTS', 'Open vote konsep warna dan logo PDH kelas', 'Dokumentasi kegiatan praktikum di lab'] },
      { id: 'Mg 04', label: 'Fase 04', period: 'November 2026', title: 'Proyek Kolaborasi & Olahraga', points: ['Sharing progress mini-project pemrograman', 'Agenda olahraga dan kumpul santai akhir pekan', 'Produksi serta distribusi atribut kelas'] },
      { id: 'Mg 05', label: 'Fase 05', period: 'Desember 2026', title: 'Evaluasi & Persiapan UAS', points: ['Klinik tugas besar dan presentasi kelompok', 'Update galeri arsip kegiatan di website', 'Finalisasi laporan kas semester'] },
      { id: 'Mg 06', label: 'Fase 06', period: 'Januari 2027', title: 'Makrab & Transisi Semester Baru', points: ['Malam keakraban dan foto formasi lengkap', 'Penayangan video rekap satu semester', 'Perencanaan target baru untuk semester depan'] }
    ];

    // ---------------------------------------------------------
    // 4. DATA JURNAL & POLAROID
    // ---------------------------------------------------------
    const POLAROIDS = [
      { tag: 'Sorotan 01', title: 'Foto Bersama Depan Rektorat', date: '2026 · Gedung Ir. Soekarno', desc: 'Momen foto bersama keluarga besar kelas ST-3 di pelataran Gedung DR (HC) Ir. H. Soekarno, UIN Malang.', img: 'images/depan rektor.jpg' },
      { tag: 'Sorotan 02', title: 'Semarak Hari Bahasa', date: '2026 · Aula Kampus', desc: 'Kebersamaan kelas ST-3 saat menghadiri dan memeriahkan rangkaian kegiatan Hari Bahasa.', img: 'images/hari bahasa.jpg' },
      { tag: 'Sorotan 03', title: 'Istighotsah Bersama', date: '2026 · Ruang Kelas', desc: 'Duduk melingkar berdoa dan istighotsah bersama demi kelancaran perkuliahan serta keberkahan ilmu.', img: 'images/istighotsah.jpg' },
      { tag: 'Sorotan 04', title: 'Anta Fest', date: '2026 · Tangga Gedung', desc: 'Tampil kompak serba hitam dan sorban saat ikut meramaikan kemeriahan acara Anta Fest.', img: 'images/anta fest.jpg' },
      { tag: 'Sorotan 05', title: 'Peringatan Hari Guru', date: 'November 2026 · Ruang Kelas', desc: 'Momen hangat memberi kejutan kue dan kenang-kenangan sebagai bentuk terima kasih kepada dosen pembimbing.', img: 'images/hari guru.jpg' },
      { tag: 'Sorotan 06', title: 'Foto Akhir Semester', date: 'Desember 2026 · Language Center', desc: 'Potret penutupan semester dengan jas almamater di depan papan Pusat Pengembangan Bahasa UIN Malang.', img: 'images/akhir semester.jpg' }
    ];

    const JOURNAL_ITEMS = [
      { id: 1, cat: 'Kebersamaan', date: '2026', title: 'Foto Bersama Depan Rektorat', desc: 'Foto bersama kelas ST-3 di depan Gedung DR (HC) Ir. H. Soekarno, UIN Malang.', img: 'images/depan rektor.jpg', placeholder: false },
      { id: 2, cat: 'Acara', date: '2026', title: 'Semarak Hari Bahasa', desc: 'Dokumentasi partisipasi ST-3 dalam kegiatan Hari Bahasa di aula kampus.', img: 'images/hari bahasa.jpg', placeholder: false },
      { id: 3, cat: 'Keagamaan', date: '2026', title: 'Istighotsah Bersama', desc: 'Sesi doa dan istighotsah bersama seluruh anggota kelas di ruang belajar.', img: 'images/istighotsah.jpg', placeholder: false },
      { id: 4, cat: 'Acara', date: '2026', title: 'Anta Fest', desc: 'Pose kompak serba hitam bersama kelas ST-3 di sela acara Anta Fest.', img: 'images/anta fest.jpg', placeholder: false },
      { id: 5, cat: 'Kebersamaan', date: 'Nov 2026', title: 'Peringatan Hari Guru', desc: 'Perayaan Hari Guru sederhana bersama dosen dengan kue dan hadiah kecil.', img: 'images/hari guru.jpg', placeholder: false },
      { id: 6, cat: 'Akademik', date: 'Des 2026', title: 'Foto Akhir Semester', desc: 'Dokumentasi resmi penutupan semester di depan Pusat Pengembangan Bahasa.', img: 'images/akhir semester.jpg', placeholder: false }
    ];

    /* ==================================================
   GALERI FOTO ARSIP KEGIATAN ST-3
   ================================================== */

const albumST3 = {

  // 1. Foto Bersama Depan Rektorat
  1: ['rektorat', 7],

  // 2. Semarak Hari Bahasa
  2: ['haribahasa', 4],

  // 3. Istighotsah Bersama
  3: ['istighotsah', 4],

  // 4. Anta Fest
  4: [
    'antafest',
    [
      'IMG20261125071223.jpg',
      'IMG20261125071225.jpg',
      'IMG20261125071302.jpg',
      'IMG20261125071320.jpg',
      'IMG20261125071348_01.jpg',
      'IMG20261125071419.jpg',
      'IMG20261125071604.jpg'
    ]
  ],

  // 5. Peringatan Hari Guru
  5: ['hariguru', 2],

  // 6. Foto Akhir Semester
  6: ['akhirsemester', 7]

};


/* Menghubungkan setiap kegiatan dengan folder */

JOURNAL_ITEMS.forEach(item => {

  const album = albumST3[item.id];

  if (!album) return;

  const [folder, isi] = album;

  const daftarFoto = Array.isArray(isi)

    ? isi

    : Array.from(
        { length: isi },
        (_, i) => `${i + 1}.jpg`
      );

  item.galeri = daftarFoto.map(
    foto => `images/galeri/${folder}/${foto}`
  );

});

    [
      { id: 1, cat: 'Akademik', date: 'Agu 2026', title: 'Pertemuan Perdana & Pembentukan Tim', desc: 'Sesi perkenalan bersama dan penyusunan kesepakatan belajar selama satu semester.', img: 'images/gambar-1.jpg', placeholder: false },
      { id: 2, cat: 'Proker', date: 'Sep 2026', title: 'Perancangan Website & Branding', desc: 'Menentukan konsep desain, tata letak, dan fitur penting untuk portal informasi kelas.', img: 'images/gambar-2.jpg', placeholder: false },
      { id: 3, cat: 'Komunitas', date: 'Sep 2026', title: 'Sesi Diskusi Identitas Visual', desc: 'Pengembangan palet warna dan ilustrasi utama agar konsisten di website maupun media sosial.', img: 'images/gambar-3.jpg', placeholder: false },
      { id: 4, cat: 'Akademik', date: 'Okt 2026', title: 'Belajar Bareng Persiapan UTS', desc: 'Dokumentasi sesi belajar kolektif akan tampil di slot ini.', img: '', placeholder: true },
      { id: 5, cat: 'Proker', date: 'Nov 2026', title: 'Mini Showcase & Foto PDH', desc: 'Slot arsip untuk memajang foto jaket/PDH kelas dan karya terbaik mahasiswa.', img: '', placeholder: true },
      { id: 6, cat: 'Kebersamaan', date: 'Jan 2027', title: 'Malam Keakraban & Penutupan', desc: 'Slot arsip dokumentasi makrab akhir semester.', img: '', placeholder: true }
    ];

    // ---------------------------------------------------------
    // UTILITY: Toast & Safe Clipboard
    // ---------------------------------------------------------
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      document.getElementById('toastText').textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2400);
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Email disalin: ' + text)).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Email disalin: ' + text);
      } catch (e) {
        showToast('Salin manual: ' + text);
      }
      document.body.removeChild(ta);
    }

    // ---------------------------------------------------------
    // PRELOADER
    // ---------------------------------------------------------
    const preloader = document.getElementById('preloader');
    const preloaderBar = document.getElementById('preloaderBar');
    function hidePreloader() {
      setTimeout(() => preloader.classList.add('hidden-splash'), 1200);
    }
    function replayPreloader() {
      preloader.classList.remove('hidden-splash');
      preloaderBar.classList.remove('animate-loadbar');
      void preloaderBar.offsetWidth;
      preloaderBar.classList.add('animate-loadbar');
      hidePreloader();
    }
    document.getElementById('replayIntroBtn').addEventListener('click', replayPreloader);
    document.getElementById('replayIntroMobile').addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.add('hidden');
      replayPreloader();
    });

    // ---------------------------------------------------------
    // MOBILE MENU
    // ---------------------------------------------------------
    const mobileMenu = document.getElementById('mobileMenu');
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    // ---------------------------------------------------------
    // HERO 3D EXPLODE
    // ---------------------------------------------------------
    const heroStage = document.getElementById('heroStage');
    const toggle3DLabel = document.getElementById('toggle3DLabel');
    document.getElementById('toggle3DBtn').addEventListener('click', () => {
      const exploded = heroStage.classList.toggle('exploded');
      toggle3DLabel.textContent = exploded ? 'Satukan Kembali' : 'Urai Kedalaman 3D';
    });

    // ---------------------------------------------------------
    // SCROLL REVEAL TEXT (Filosofi)
    // ---------------------------------------------------------
    const revealEl = document.getElementById('scrollRevealText');
    const rawWords = revealEl.textContent.trim().split(/\s+/);
    revealEl.innerHTML = rawWords.map(w => `<span class="reveal-word">${w}</span>`).join(' ');
    const wordSpans = Array.from(revealEl.querySelectorAll('.reveal-word'));

    function updateScrollEffects() {
      const scrollTop = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, (scrollTop / docH) * 100);
      document.getElementById('scrollProgress').style.width = pct + '%';

      const nav = document.getElementById('navbar');
      nav.classList.toggle('scrolled', scrollTop > 24);

      // Word reveal calculation
      const rect = revealEl.getBoundingClientRect();
      const winH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (winH * 0.85 - rect.top) / (winH * 0.55 + rect.height * 0.35)));
      const litCount = Math.round(progress * wordSpans.length);
      wordSpans.forEach((s, i) => s.classList.toggle('lit', i < litCount));

      // Active section detection for nav & vertical dots
      const sectionIds = ['hero', 'filosofi', 'anggota', 'program', 'jurnal', 'lokasi'];
      let activeId = 'hero';
      for (const id of sectionIds) {
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= winH * 0.38) {
          activeId = id;
        }
      }
      document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.section === activeId));
      document.querySelectorAll('.dot-nav-btn').forEach(d => d.classList.toggle('active', d.dataset.dot === activeId));
    }
    window.addEventListener('scroll', updateScrollEffects, { passive: true });

    // ---------------------------------------------------------
    // INTERACTIVE PHILOSOPHY LOGO
    // ---------------------------------------------------------
    const layerIds = ['gunung', 'sirkuit', 'fondasi', 'lingkaran'];
    function selectLogoLayer(layer) {
      document.querySelectorAll('.logo-tab').forEach(btn => {
        const isActive = btn.dataset.layer === layer;
        btn.classList.toggle('bg-forest', isActive);
        btn.classList.toggle('text-cream', isActive);
        btn.classList.toggle('bg-cream', !isActive);
        btn.classList.toggle('text-forest', !isActive);
        btn.classList.toggle('border', !isActive);
      });
      document.querySelectorAll('.logo-desc-card').forEach(card => {
        const active = layer !== 'all' && card.dataset.selectLayer === layer;
        card.classList.toggle('border-gold', active);
        card.classList.toggle('ring-1', active);
        card.classList.toggle('ring-gold/40', active);
      });
      layerIds.forEach(id => {
        const g = document.getElementById('svg-' + id);
        g.classList.remove('logo-dim', 'logo-focus');
        if (layer !== 'all') {
          g.classList.add(id === layer ? 'logo-focus' : 'logo-dim');
        }
      });
    }
    document.querySelectorAll('.logo-tab').forEach(btn => btn.addEventListener('click', () => selectLogoLayer(btn.dataset.layer)));
    document.querySelectorAll('.logo-desc-card').forEach(card => card.addEventListener('click', () => selectLogoLayer(card.dataset.selectLayer)));

    // ---------------------------------------------------------
    // DIVISI & ANGGOTA (Trading Card + Filter + Glossy + Modal)
    // ---------------------------------------------------------
    let currentDiv = 'Semua';
    let filteredMembers = [...MEMBERS];
    let activeMemberIdx = 0;
    let isGlossy = false;

    const divisions = ['Semua', 'Matematika', 'Biologi', 'Kimia', 'Informatika', 'Arsitektur', 'PSI'];

    function renderDivFilters() {
      const wrap = document.getElementById('divisionFilters');
      wrap.innerHTML = divisions.map(d => {
        const count = d === 'Semua' ? MEMBERS.length : MEMBERS.filter(m => m.div === d).length;
        const active = currentDiv === d;
        return `
          <button type="button" data-div="${d}" class="div-filter-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${active ? 'bg-forest text-cream border-forest shadow-sm' : 'bg-white text-forest/75 border-forest/15 hover:border-gold'}">
            <span>${d}</span>
            <span class="font-mono text-[11px] opacity-75">${String(count).padStart(2, '0')}</span>
          </button>
        `;
      }).join('');
      wrap.querySelectorAll('.div-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          currentDiv = btn.dataset.div;
          filteredMembers = currentDiv === 'Semua' ? [...MEMBERS] : MEMBERS.filter(m => m.div === currentDiv);
          activeMemberIdx = 0;
          renderDivFilters();
          renderMemberGrid();
          updatePreviewCard();
        });
      });
    }

    function updatePreviewCard() {
      const m = filteredMembers[activeMemberIdx] || MEMBERS[0];
      const card = document.getElementById('previewCardWrap');
      card.className = `preview-tilt relative rounded-2xl overflow-hidden aspect-[4/5] p-5 flex flex-col justify-between text-white shadow-lg ${DIV_COLORS[m.div]} ${isGlossy ? 'card-glossy' : ''}`;
      document.getElementById('prevBadge').textContent = `${m.div} · ${m.code.split('-')[1]}`;
      document.getElementById('prevInitial').textContent = m.initial;
      card.querySelector('.foto-anggota')?.remove();
      const img = new Image();
      img.className = 'foto-anggota absolute inset-0 w-full h-full object-cover object-top';
      img.alt = m.name;
      img.onload = () => document.getElementById('prevInitial').parentElement.parentElement.style.visibility = 'hidden';
      img.onerror = () => img.remove();
      document.getElementById('prevInitial').parentElement.parentElement.style.visibility = '';
      img.src = m.foto;
      card.prepend(img);
      document.getElementById('prevName').textContent = m.name;
      document.getElementById('prevRole').textContent = m.role;
      document.getElementById('memberCounter').textContent = `${String(activeMemberIdx + 1).padStart(2, '0')} / ${String(filteredMembers.length).padStart(2, '0')}`;
    }

    function renderMemberGrid() {
      const grid = document.getElementById('memberGrid');
      grid.innerHTML = filteredMembers.map((m, idx) => {
        const selected = idx === activeMemberIdx;
        return `
          <button type="button" data-idx="${idx}" class="member-tile text-left rounded-2xl overflow-hidden border transition-all bg-white group ${selected ? 'border-gold ring-2 ring-gold/40 shadow-md -translate-y-0.5' : 'border-forest/10 hover:border-forest/30'}">
            <div class="${DIV_COLORS[m.div]} aspect-[4/3] p-3 flex flex-col justify-between text-white relative">
              <img src="${m.foto}" alt="${m.name}" onload="this.parentElement.children[2].remove()" onerror="this.remove()" class="absolute inset-0 w-full h-full object-cover object-top" />
              <div class="relative flex items-center justify-between">
                <span class="font-mono text-[9.5px] bg-black/25 px-2 py-0.5 rounded-full uppercase">${m.div}</span>
                <span class="font-mono text-[9.5px] opacity-80">${m.code}</span>
              </div>
              <div class="text-center font-mono text-xl font-semibold tracking-tight drop-shadow-sm">${m.initial}</div>
              <div class="h-1"></div>
            </div>
            <div class="p-3">
              <p class="text-xs sm:text-sm font-bold text-forest truncate">${m.name}</p>
              <p class="text-[11px] text-forest/65 truncate mt-0.5">${m.role}</p>
            </div>
          </button>
        `;
      }).join('');
      grid.querySelectorAll('.member-tile').forEach(btn => {
        btn.addEventListener('click', () => {
          activeMemberIdx = Number(btn.dataset.idx);
          renderMemberGrid();
          updatePreviewCard();
        });
      });
    }

    document.getElementById('prevMemberBtn').addEventListener('click', () => {
      activeMemberIdx = (activeMemberIdx - 1 + filteredMembers.length) % filteredMembers.length;
      renderMemberGrid();
      updatePreviewCard();
    });
    document.getElementById('nextMemberBtn').addEventListener('click', () => {
      activeMemberIdx = (activeMemberIdx + 1) % filteredMembers.length;
      renderMemberGrid();
      updatePreviewCard();
    });
    document.getElementById('glossyToggleBtn').addEventListener('click', (e) => {
      isGlossy = !isGlossy;
      e.currentTarget.classList.toggle('bg-gold', isGlossy);
      e.currentTarget.classList.toggle('text-cream', isGlossy);
      e.currentTarget.classList.toggle('border-gold', isGlossy);
      updatePreviewCard();
    });

    // Subtle 3D tilt on preview card
    const previewCard = document.getElementById('previewCardWrap');
    previewCard.addEventListener('mousemove', (e) => {
      const r = previewCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * 10;
      const ry = (x - 0.5) * 10;
      previewCard.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    previewCard.addEventListener('mouseleave', () => {
      previewCard.style.transform = '';
    });

    // Member Detail Modal
    const memberModal = document.getElementById('memberModal');
    document.getElementById('memberDetailBtn').addEventListener('click', () => {
      const m = filteredMembers[activeMemberIdx] || MEMBERS[0];
      document.getElementById('modalBanner').className = `h-32 p-5 flex items-start justify-between text-white ${DIV_COLORS[m.div]}`;
      document.getElementById('modalDivBadge').textContent = `${m.div} · ${m.code}`;
      document.getElementById('modalInitial').textContent = m.initial;
      document.getElementById('modalName').textContent = m.name;
      document.getElementById('modalRole').textContent = m.role;
      document.getElementById('modalBio').textContent = m.bio;
      document.getElementById('modalTasks').innerHTML = m.tasks.map(t => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0"></span><span>${t}</span></li>`).join('');
      memberModal.classList.add('open');
    });
    document.getElementById('closeMemberModal').addEventListener('click', () => memberModal.classList.remove('open'));
    memberModal.addEventListener('click', (e) => { if (e.target === memberModal) memberModal.classList.remove('open'); });

    // ---------------------------------------------------------
    // PROGRAM / AGENDA HORIZONTAL TRACK & TIMELINE
    // ---------------------------------------------------------
    const progTrack = document.getElementById('programTrack');
    progTrack.innerHTML = PROGRAMS.map(p => `
      <article class="snap-start shrink-0 w-[84%] sm:w-[360px] lg:w-[390px] rounded-3xl bg-white border border-forest/10 p-7 flex flex-col justify-between shadow-sm hover:border-gold transition-colors">
        <div>
          <div class="flex items-center justify-between mb-6">
            <span class="font-mono text-4xl font-semibold text-forest/15">${p.num}</span>
            <span class="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full ${p.active ? 'bg-emeraldDeep/10 text-emeraldDeep' : 'bg-creamSoft text-forest/65'}">
              <span class="w-1.5 h-1.5 rounded-full ${p.active ? 'bg-emeraldDeep' : 'bg-forest/40'}"></span>
              ${p.status}
            </span>
          </div>
          <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-goldDeep mb-2">${p.cat} · ${p.range}</p>
          <h3 class="text-xl font-bold text-forest leading-snug mb-3">${p.title}</h3>
          <p class="text-sm text-forest/70 leading-relaxed">${p.desc}</p>
        </div>
      </article>
    `).join('');

    let progIndex = 0;
    function updateProgCounter() {
      document.getElementById('programCounter').textContent = `${String(progIndex + 1).padStart(2, '0')} / ${String(PROGRAMS.length).padStart(2, '0')}`;
    }
    document.getElementById('progNext').addEventListener('click', () => {
      progIndex = Math.min(PROGRAMS.length - 1, progIndex + 1);
      progTrack.scrollBy({ left: 380, behavior: 'smooth' });
      updateProgCounter();
    });
    document.getElementById('progPrev').addEventListener('click', () => {
      progIndex = Math.max(0, progIndex - 1);
      progTrack.scrollBy({ left: -380, behavior: 'smooth' });
      updateProgCounter();
    });
    progTrack.addEventListener('scroll', () => {
      const idx = Math.round(progTrack.scrollLeft / 360);
      progIndex = Math.max(0, Math.min(PROGRAMS.length - 1, idx));
      updateProgCounter();
    }, { passive: true });

    let activeTimeline = 0;
    function renderTimeline() {
      const tabs = document.getElementById('timelineTabs');
      tabs.innerHTML = TIMELINES.map((t, i) => `
        <button type="button" data-tl="${i}" class="tl-tab rounded-2xl p-3 text-left border transition-all ${i === activeTimeline ? 'bg-forest text-cream border-forest shadow-sm' : 'bg-white text-forest/75 border-forest/10 hover:border-gold'}">
          <p class="font-mono text-[10.5px] opacity-75">${t.id}</p>
          <p class="text-xs font-semibold mt-0.5 truncate">${t.period.split(' ')[0]}</p>
        </button>
      `).join('');
      tabs.querySelectorAll('.tl-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTimeline = Number(btn.dataset.tl);
          renderTimeline();
        });
      });

      const cur = TIMELINES[activeTimeline];
      document.getElementById('timelineDetail').innerHTML = `
        <div class="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <p class="font-mono text-xs text-goldDeep uppercase tracking-[0.18em] mb-1">${cur.label} · ${cur.period}</p>
            <h4 class="text-2xl font-bold text-forest">${cur.title}</h4>
          </div>
          <ul class="space-y-2 md:max-w-md w-full">
            ${cur.points.map(pt => `<li class="flex items-start gap-2.5 text-sm text-forest/80"><span class="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0"></span><span>${pt}</span></li>`).join('')}
          </ul>
        </div>
      `;
    }

    // ---------------------------------------------------------
    // JURNAL: POLAROID STACK & ARSIP FILTER
    // ---------------------------------------------------------
    let polIdx = 0;
    function renderPolaroids() {
      const stack = document.getElementById('polaroidStack');
      stack.innerHTML = POLAROIDS.map((p, i) => {
        const offset = (i - polIdx + POLAROIDS.length) % POLAROIDS.length;
        let transform = '';
        let z = 0;
        let opacity = 1;
        if (offset === 0) { transform = 'rotate(-1deg) scale(1) translate(0px, 0px)'; z = 30; }
        else if (offset === 1) { transform = 'rotate(4deg) scale(0.95) translate(16px, 8px)'; z = 20; opacity = 0.88; }
        else if (offset === 2) { transform = 'rotate(-5deg) scale(0.91) translate(-16px, 14px)'; z = 10; opacity = 0.65; }
        else { transform = 'rotate(2deg) scale(0.86) translate(0px, 22px)'; z = 5; opacity = 0; }
        return `
          <div class="polaroid-card absolute inset-0 rounded-2xl bg-white p-3.5 pb-11 shadow-xl border border-forest/10" style="transform:${transform}; z-index:${z}; opacity:${opacity}">
            <div class="w-full h-full rounded-xl overflow-hidden bg-creamSoft">
              <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover" />
            </div>
            <p class="font-mono text-[11px] text-forest/60 mt-2.5 px-1 flex justify-between">
              <span>${p.tag}</span>
              <span>${p.date.split('·')[0].trim()}</span>
            </p>
          </div>
        `;
      }).join('');

      const cur = POLAROIDS[polIdx];
      document.getElementById('polTag').textContent = cur.tag;
      document.getElementById('polTitle').textContent = cur.title;
      document.getElementById('polDate').textContent = cur.date;
      document.getElementById('polDesc').textContent = cur.desc;
      document.getElementById('polCounter').textContent = `${String(polIdx + 1).padStart(2, '0')} / ${String(POLAROIDS.length).padStart(2, '0')}`;
    }
    document.getElementById('polNextBtn').addEventListener('click', () => { polIdx = (polIdx + 1) % POLAROIDS.length; renderPolaroids(); });
    document.getElementById('polPrevBtn').addEventListener('click', () => { polIdx = (polIdx - 1 + POLAROIDS.length) % POLAROIDS.length; renderPolaroids(); });

    const journalCats = ['Semua', 'Akademik', 'Acara', 'Keagamaan', 'Kebersamaan'];
    let activeJCat = 'Semua';
    const journalModal = document.getElementById('journalModal');

    function renderJournalSection() {
      const filters = document.getElementById('journalFilters');
      filters.innerHTML = journalCats.map(c => `
        <button type="button" data-jcat="${c}" class="jcat-btn rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${activeJCat === c ? 'bg-forest text-cream border-forest' : 'bg-white text-forest/75 border-forest/15 hover:border-gold'}">${c}</button>
      `).join('');
      filters.querySelectorAll('.jcat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeJCat = btn.dataset.jcat;
          renderJournalSection();
        });
      });

      const list = activeJCat === 'Semua' ? JOURNAL_ITEMS : JOURNAL_ITEMS.filter(x => x.cat === activeJCat);
      const grid = document.getElementById('journalGrid');
      grid.innerHTML = list.map(item => {
        if (item.placeholder) {
          return `
            <div class="rounded-3xl border border-dashed border-forest/25 bg-cream/60 p-6 flex flex-col justify-between min-h-[250px]">
              <div class="w-11 h-11 rounded-2xl bg-forest/5 flex items-center justify-center text-forest/45">
                <i data-lucide="camera" class="w-5 h-5"></i>
              </div>
              <div>
                <p class="font-mono text-[11px] text-forest/50 uppercase tracking-[0.14em]">${item.cat} · ${item.date}</p>
                <h4 class="text-lg font-bold text-forest/75 mt-1">${item.title}</h4>
                <p class="text-xs text-forest/55 mt-1.5">${item.desc}</p>
              </div>
            </div>
          `;
        }
        return `
          <button type="button" data-jid="${item.id}" class="journal-card text-left rounded-3xl overflow-hidden bg-white border border-forest/10 hover:border-gold hover:shadow-md transition-all group">
            <div class="relative aspect-[16/10] overflow-hidden bg-creamSoft">

          <div class="album-photo-count">

          <i data-lucide="images" class="w-4 h-4"></i>

            <span>${item.galeri?.length || 1} Foto</span>

           </div>
              <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-5">
              <p class="font-mono text-[11px] text-goldDeep uppercase tracking-[0.14em]">${item.cat} · ${item.date}</p>
              <h4 class="text-base sm:text-lg font-bold text-forest mt-1 group-hover:text-emeraldDeep transition-colors">${item.title}</h4>
            </div>
          </button>
        `;
      }).join('');

      if (window.lucide) lucide.createIcons();

grid.querySelectorAll('.journal-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = JOURNAL_ITEMS.find(x => x.id === Number(btn.dataset.jid));
          if (!item) return;
          activeMediaList = (item.galeri && item.galeri.length) ? item.galeri : [item.img];
          activeMediaIdx = 0;
          activeMediaTitle = item.title;
          renderJournalMedia();
          document.getElementById('jmCat').textContent = item.cat;
          document.getElementById('jmDate').textContent = item.date;
          document.getElementById('jmTitle').textContent = item.title;
          document.getElementById('jmDesc').textContent = item.desc;
          journalModal.classList.add('open');
        });
      });
    }

    /* ==================================================
   ST-3 INTERACTIVE PHOTO GALLERY
   AURORA GRADIENT × LIQUID GLASS
   ================================================== */

let activeMediaList = [];
let activeMediaIdx = 0;
let activeMediaTitle = '';

let galleryRequest = 0;
let galleryAnimation = null;

const jmImage = document.getElementById('jmImage');
const jmVideo = document.getElementById('jmVideo');
const jmPrev = document.getElementById('jmPrev');
const jmNext = document.getElementById('jmNext');
const jmCounter = document.getElementById('jmCounter');

const jmClose = document.getElementById(
  'closeJournalModal'
);

const jmStage = jmImage.parentElement;

const reduceGalleryMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);


/* ==================================================
   INDIKATOR LOADING
   ================================================== */

const galleryLoading = document.createElement('div');

galleryLoading.className = 'gallery-loading';

galleryLoading.innerHTML = `
  <div class="gallery-spinner"></div>
  <span>Memuat foto...</span>
`;

galleryLoading.hidden = true;

jmStage.appendChild(galleryLoading);


/* ==================================================
   MENAMPILKAN FOTO
   ================================================== */

function renderJournalMedia(direction = 0) {

  if (!activeMediaList.length) return;

  const requestId = ++galleryRequest;

  const src = activeMediaList[activeMediaIdx];

  const total = activeMediaList.length;

  const isVideo = /\.(mp4|webm|mov)$/i.test(src);

  if (galleryAnimation) {
    galleryAnimation.cancel();
  }

  jmVideo.pause();

  jmPrev.classList.toggle('hidden', total <= 1);
  jmNext.classList.toggle('hidden', total <= 1);
  jmCounter.classList.toggle('hidden', total <= 1);

  jmCounter.textContent =
    `${String(activeMediaIdx + 1).padStart(2, '0')} / ` +
    `${String(total).padStart(2, '0')}`;

  galleryLoading.hidden = true;

  jmStage.querySelector('.gallery-error')?.remove();

  // Mendukung video jika ditambahkan nanti

  if (isVideo) {

    jmImage.classList.add('hidden');

    jmVideo.classList.remove('hidden');

    jmVideo.src = src;

    jmVideo.load();

    return;
  }

  jmVideo.classList.add('hidden');

  jmVideo.removeAttribute('src');

  // Sembunyikan foto lama saat membuka album berbeda

  if (direction === 0) {
    jmImage.classList.add('hidden');
  }

  galleryLoading.hidden = false;

  const fotoBaru = new Image();

  fotoBaru.onload = () => {

    // Mencegah foto tertukar ketika tombol diklik cepat

    if (requestId !== galleryRequest) return;

    galleryLoading.hidden = true;

    jmImage.classList.remove('hidden');

    jmImage.src = src;

    jmImage.alt =
      `${activeMediaTitle} - Foto ${activeMediaIdx + 1}`;

    // Animasi perpindahan foto

    if (!reduceGalleryMotion.matches) {

      const posisiAwal =
        direction === 0 ? 0 : direction * 65;

      galleryAnimation = jmImage.animate(

        [
          {
            opacity: 0,
            transform:
              `translateX(${posisiAwal}px) scale(0.96)`,
            filter: 'blur(5px)'
          },

          {
            opacity: 0.85,
            filter: 'blur(1px)',
            offset: 0.55
          },

          {
            opacity: 1,
            transform: 'translateX(0) scale(1)',
            filter: 'blur(0px)'
          }
        ],

        {
          duration: 480,

          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        }

      );
    }

    // Memuat foto berikutnya lebih awal

    if (total > 1) {

      const nextIndex = (activeMediaIdx + 1) % total;

      const nextSrc = activeMediaList[nextIndex];

      if (!/\.(mp4|webm|mov)$/i.test(nextSrc)) {

        const preload = new Image();

        preload.src = nextSrc;
      }
    }

  };


  /* Jika foto tidak ditemukan */

  fotoBaru.onerror = () => {

    if (requestId !== galleryRequest) return;

    galleryLoading.hidden = true;

    jmImage.classList.add('hidden');

    const error = document.createElement('div');

    error.className = 'gallery-error';

    error.textContent = 'Foto tidak dapat dimuat.';

    jmStage.appendChild(error);

    console.error('Foto tidak ditemukan:', src);
  };

  fotoBaru.src = src;
}


/* ==================================================
   FOTO BERIKUTNYA
   ================================================== */

function nextGalleryPhoto() {

  if (activeMediaList.length <= 1) return;

  activeMediaIdx =
    (activeMediaIdx + 1) % activeMediaList.length;

  renderJournalMedia(1);
}


/* ==================================================
   FOTO SEBELUMNYA
   ================================================== */

function prevGalleryPhoto() {

  if (activeMediaList.length <= 1) return;

  activeMediaIdx =

    (activeMediaIdx - 1 + activeMediaList.length)

    % activeMediaList.length;

  renderJournalMedia(-1);
}


/* ==================================================
   MENUTUP GALERI
   ================================================== */

function closeJM() {

  galleryRequest++;

  if (galleryAnimation) {
    galleryAnimation.cancel();
  }

  jmVideo.pause();

  galleryLoading.hidden = true;

  journalModal.classList.remove('open');
}


/* ==================================================
   TOMBOL NAVIGASI
   ================================================== */

jmPrev.addEventListener('click', prevGalleryPhoto);

jmNext.addEventListener('click', nextGalleryPhoto);

jmClose.addEventListener('click', closeJM);


/* Klik di luar popup untuk menutup */

journalModal.addEventListener('click', (e) => {

  if (e.target === journalModal) {
    closeJM();
  }

});


/* ==================================================
   NAVIGASI KEYBOARD LAPTOP
   ================================================== */

document.addEventListener('keydown', (e) => {

  if (!journalModal.classList.contains('open')) return;

  if (e.key === 'Escape') {

    closeJM();

    return;
  }

  if (e.target === jmVideo) return;

  if (e.key === 'ArrowRight') {

    e.preventDefault();

    nextGalleryPhoto();
  }

  if (e.key === 'ArrowLeft') {

    e.preventDefault();

    prevGalleryPhoto();
  }

});


/* ==================================================
   SWIPE FOTO PADA HP
   ================================================== */

let galleryTouchStart = null;

jmStage.addEventListener('touchstart', (e) => {

  galleryTouchStart = null;

  if (e.touches.length !== 1) return;

  if (e.target.closest('button, video')) return;

  galleryTouchStart = {

    x: e.touches[0].clientX,

    y: e.touches[0].clientY

  };

}, { passive: true });


jmStage.addEventListener('touchend', (e) => {

  if (!galleryTouchStart) return;

  const touch = e.changedTouches[0];

  const jarakX = touch.clientX - galleryTouchStart.x;

  const jarakY = touch.clientY - galleryTouchStart.y;

  galleryTouchStart = null;

  // Hanya mendeteksi geseran horizontal

  if (Math.abs(jarakX) < 45) return;

  if (Math.abs(jarakX) < Math.abs(jarakY) * 1.3) return;

  if (jarakX < 0) {

    nextGalleryPhoto();

  } else {

    prevGalleryPhoto();

  }

}, { passive: true });


jmStage.addEventListener('touchcancel', () => {

  galleryTouchStart = null;

}, { passive: true });

    // ---------------------------------------------------------
    // COPY EMAIL BUTTON
    // ---------------------------------------------------------

    // ---------------------------------------------------------
    // LEAFLET MAP (ArcGIS Tiles — tanpa API Key)
    // ---------------------------------------------------------
    let mapInstance = null;
    let satLayer = null;
    let streetLayer = null;
    let mapLocked = true;

    function initMap() {
      const coords = [
      -7.950603547264642,
       112.60687631511038
      ]; // Gedung Fakultas Saintek UIN Malang
      try {
        if (typeof L === 'undefined') return;
        mapInstance = L.map('map', {
          center: coords,
          zoom: 18,
          scrollWheelZoom: false
        });
        satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Tiles © Esri',
          maxZoom: 19
        });
        streetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Tiles © Esri',
          maxZoom: 19
        });
        satLayer.addTo(mapInstance);

        L.circleMarker(coords, {
          radius: 10,
          color: '#FFFFFF',
          weight: 3,
          fillColor: '#C78306',
          fillOpacity: 1
        }).addTo(mapInstance).bindPopup(`
        <strong>Fakultas Sains dan Teknologi</strong>
         <br>
           Gedung B.J. Habibie
         <br>
          UIN Maulana Malik Ibrahim Malang
         <br>
         Jl. Gajayana No. 50, Dinoyo
          `);
      } catch (e) {
        document.getElementById('map').innerHTML = '<div class="w-full h-full flex items-center justify-center text-sm text-forest/70 p-6 text-center">Peta interaktif tidak dapat dimuat saat ini. Gunakan tombol Google Maps di bawah untuk membuka lokasi.</div>';
      }
    }

    document.querySelectorAll('.map-style-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const style = btn.dataset.mapstyle;
        document.querySelectorAll('.map-style-btn').forEach(b => {
          const active = b.dataset.mapstyle === style;
          b.classList.toggle('bg-forest', active);
          b.classList.toggle('text-cream', active);
          b.classList.toggle('text-forest/70', !active);
        });
        if (!mapInstance) return;
        if (style === 'satelit') {
          if (mapInstance.hasLayer(streetLayer)) mapInstance.removeLayer(streetLayer);
          satLayer.addTo(mapInstance);
        } else {
          if (mapInstance.hasLayer(satLayer)) mapInstance.removeLayer(satLayer);
          streetLayer.addTo(mapInstance);
        }
      });
    });

    document.querySelectorAll('.map-zoom-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const z = btn.dataset.mapzoom;
        document.querySelectorAll('.map-zoom-btn').forEach(b => {
          const active = b.dataset.mapzoom === z;
          b.classList.toggle('bg-forest', active);
          b.classList.toggle('text-cream', active);
          b.classList.toggle('text-forest/70', !active);
        });
        if (!mapInstance) return;
        mapInstance.flyTo(
        [-7.950603547264642, 112.60687631511038],
        z === 'kampus' ? 18 : 13,
             { duration: 1.2 }
       );
      });
    });

    document.getElementById('toggleMapLockBtn').addEventListener('click', () => {
      mapLocked = !mapLocked;
      document.getElementById('map').classList.toggle('map-locked', mapLocked);
      document.getElementById('mapLockLabel').textContent = mapLocked ? 'Geser Peta' : 'Kunci Peta';
      showToast(mapLocked ? 'Interaksi peta dikunci' : 'Peta siap digeser');
    });

    // ---------------------------------------------------------
    // INIT
    // ---------------------------------------------------------
    window.addEventListener('DOMContentLoaded', () => {
      renderDivFilters();
      renderMemberGrid();
      updatePreviewCard();
      renderTimeline();
      renderPolaroids();
      renderJournalSection();
      updateScrollEffects();
      initMap();
      if (window.lucide) lucide.createIcons();
      hidePreloader();
    });