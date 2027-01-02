// Nama, jabatan, dan prodi. Foto mengikuti nama lengkap dalam huruf kecil di anggota/.
const DAFTAR = [
  // Matematika (260601...)
  ['MUYASSAROH', 'Mahasiswa', 'Matematika'],
  ['NUR LAILATUL ULUL ILMI', 'Mahasiswa', 'Matematika'],
  ['LULUK ROUDHOTUL JANNAH', 'Mahasiswa', 'Matematika'],
  ['AFIFAH', 'Mahasiswa', 'Matematika'],
  ['HILMANIA RAHMA', 'Mahasiswa', 'Matematika'],

  // Biologi (260602...)
  ['SHERIN NUR GHINA KHALIDAH', 'Mahasiswa', 'Biologi'],
  ['JUANG RAGHIB ASHFAHANIY', 'Mahasiswa', 'Biologi'],
  ['ANITHOUSIYYU AUFA ALLABIBA', 'Mahasiswa', 'Biologi'],
  ['NAURAH FILZAH ZAFIRAH', 'Mahasiswa', 'Biologi'],

  // Kimia (260603...)
  ['NIL NA ELMINNAH', 'Bendahara 2', 'Kimia'],
  ['CITRA ANGGRAINI', 'Mahasiswa', 'Kimia'],
  ['LAILI ARIANA WAHIDA', 'Mahasiswa', 'Kimia'],
  ['NURUL FATIMAH AZZAHRA', 'Mahasiswa', 'Kimia'],
  ['NADIRA SYAWALIAH', 'Mahasiswa', 'Kimia'],
  ['DILLA ZAHRA DWI A', 'Mahasiswa', 'Kimia'],
  ['ANATASYA FEBRIANE PUTRI', 'Mahasiswa', 'Kimia'],
  ['TSANIYAH PUTRI AKMALIATUZ ZAHROH', 'Mahasiswa', 'Kimia'],

  // Informatika (260605...)
  ['ZIDDAN HUSNI ABDILLAH', 'Mahasiswa', 'Informatika'],
  ['MUHAMMAD WILDAN AL RASYID', 'Wakil Ketua', 'Informatika'],
  ['HILMI AHMAD', 'Bendahara 1', 'Informatika'],
  ['MUHAMMAD ZUKHRUFUSURUR', 'Mahasiswa', 'Informatika'],
  ["FAJRIN DIKSY SA'DILLAH", 'Mahasiswa', 'Informatika'],
  ['CINDY VARISSYAH', 'Mahasiswa', 'Informatika'],
  ['AHMAD NAJMI ALI NURDIN', 'Mahasiswa', 'Informatika'],
  ['MOHAMAD NABIL MUZAKKI', 'Mahasiswa', 'Informatika'],
  ['FIROOS FIKRI', 'Mahasiswa', 'Informatika'],
  ['MUHAMMAD FATHONI ABDILLAH', 'Mahasiswa', 'Informatika'],
  ['M. MAULANA ABYAN SYAHRIAL PUTERA', 'Mahasiswa', 'Informatika'],
  ['FAIZ IFYAN', 'Mahasiswa', 'Informatika'],
  ['AL FATH DAFFA JUMADI', 'Mahasiswa', 'Informatika'],
  ['MUHAMMAD ARIES HIDAYATULLOH', 'Mahasiswa', 'Informatika'],
  ["MUHAMMAD ZIDNI ILMAN NAFI'A", 'Mahasiswa', 'Informatika'],
  ['M. YASSIR ALI AZIZI', 'Mahasiswa', 'Informatika'],

  // Arsitektur (260606...)
  ['ACHMAD FAJRUL TRISNAWAN', 'Mahasiswa', 'Arsitektur'],

  // Perpustakaan & Sains Informasi / PSI (260607...)
  ['FATIYYAH NAJMA AZIMAH', 'Mahasiswa', 'PSI'],
  ['MUHAMMAD RIZKI ABDULLAH', 'Ketua Kelas', 'PSI'],
  ['SALWA KHANSA ULINNUHA', 'Sekretaris', 'PSI'],
  ['CLAIRINE DZAKIYAH SYAMMAJA PUTRI', 'Mahasiswa', 'PSI'],
];
const KODE = {
  Matematika: 'MAT',
  Biologi: 'BIO',
  Kimia: 'KIM',
  Informatika: 'TI',
  Arsitektur: 'ARS',
  PSI: 'PSI',
};
const urut = {};
// Daftar foto anggota yang tersedia
const fotoTersedia = new Set([
  'hilmi ahmad',
  'm. yassir ali azizi',
  'muhammad rizki abdullah',
  'muhammad wildan al rasyid',
  'muhammad zukhrufusurur'
]);

// Foto masih tersimpan di laptop
const fotoLokal = ['localhost', '127.0.0.1'].includes(
  window.location.hostname
);
const MEMBERS = DAFTAR.map(([name, role, div]) => {
  urut[div] = (urut[div] || 0) + 1;
  return {
    name,
    role,
    div,
    code: `${KODE[div]}-${String(urut[div]).padStart(2, '0')}`,
    initial: name
      .split(' ')
      .slice(0, 2)
      .map((k) => k[0])
      .join('')
      .toUpperCase(),
    foto: fotoLokal && fotoTersedia.has(name.toLowerCase())
  ? `anggota/${name.toLowerCase()}.jpg`
  : null,
  };
});

// Sinkronisasi jumlah anggota otomatis
document.querySelectorAll('[data-total-anggota]').forEach((el) => {
  el.textContent = MEMBERS.length;
});

// Setiap kegiatan menyimpan data sorotan, arsip, dan album di satu tempat.
// files berupa jumlah foto bernomor 1.jpg dst. atau daftar nama file khusus.
const JOURNAL_ITEMS = [
  {
    id: 1,
    cat: 'Kebersamaan',
    date: '2026',
    title: 'Foto Bersama Depan Rektorat',
    desc: 'Foto bersama kelas ST-3 di depan Gedung DR (HC) Ir. H. Soekarno, UIN Malang.',
    img: 'images/depan rektor.jpg',
    spotDate: '2026 · Gedung Ir. Soekarno',
    spotDesc:
      'Momen foto bersama keluarga besar kelas ST-3 di pelataran Gedung DR (HC) Ir. H. Soekarno, UIN Malang.',
    folder: 'rektorat',
    files: 7,
  },
  {
    id: 2,
    cat: 'Acara',
    date: '2026',
    title: 'Semarak Hari Bahasa',
    desc: 'Dokumentasi partisipasi ST-3 dalam kegiatan Hari Bahasa di aula kampus.',
    img: 'images/hari bahasa.jpg',
    spotDate: '2026 · Aula Kampus',
    spotDesc: 'Kebersamaan kelas ST-3 saat menghadiri dan memeriahkan rangkaian kegiatan Hari Bahasa.',
    folder: 'haribahasa',
    files: 4,
  },
  {
    id: 3,
    cat: 'Keagamaan',
    date: '2026',
    title: 'Istighotsah Bersama',
    desc: 'Sesi doa dan istighotsah bersama seluruh anggota kelas di ruang belajar.',
    img: 'images/istighotsah.jpg',
    spotDate: '2026 · Ruang Kelas',
    spotDesc:
      'Duduk melingkar berdoa dan istighotsah bersama demi kelancaran perkuliahan serta keberkahan ilmu.',
    folder: 'istighotsah',
    files: 4,
  },
  {
    id: 4,
    cat: 'Acara',
    date: '2026',
    title: 'Anta Fest',
    desc: 'Pose kompak serba hitam bersama kelas ST-3 di sela acara Anta Fest.',
    img: 'images/anta fest.jpg',
    spotDate: '2026 · Tangga Gedung',
    spotDesc: 'Tampil kompak serba hitam dan sorban saat ikut meramaikan kemeriahan acara Anta Fest.',
    folder: 'antafest',
    files: [
      'IMG20261125071223.jpg',
      'IMG20261125071225.jpg',
      'IMG20261125071302.jpg',
      'IMG20261125071320.jpg',
      'IMG20261125071348_01.jpg',
      'IMG20261125071419.jpg',
      'IMG20261125071604.jpg',
    ],
  },
  {
    id: 5,
    cat: 'Kebersamaan',
    date: 'Nov 2026',
    title: 'Peringatan Hari Guru',
    desc: 'Perayaan Hari Guru sederhana bersama dosen dengan kue dan hadiah kecil.',
    img: 'images/hari guru.jpg',
    spotDate: 'November 2026 · Ruang Kelas',
    spotDesc:
      'Momen hangat memberi kejutan kue dan kenang-kenangan sebagai bentuk terima kasih kepada dosen pembimbing.',
    folder: 'hariguru',
    files: 2,
  },
  {
    id: 6,
    cat: 'Akademik',
    date: 'Des 2026',
    title: 'Foto Akhir Semester',
    desc: 'Dokumentasi resmi penutupan semester di depan Pusat Pengembangan Bahasa.',
    img: 'images/akhir semester.jpg',
    spotDate: 'Desember 2026 · Language Center',
    spotDesc:
      'Potret penutupan semester dengan jas almamater di depan papan Pusat Pengembangan Bahasa UIN Malang.',
    folder: 'akhirsemester',
    files: 7,
  },
].map(({ folder, files, ...item }) => {
  const photos = Array.isArray(files) ? files : Array.from({ length: files }, (_, i) => `${i + 1}.jpg`);
  return { ...item, galeri: photos.map((file) => `images/galeri/${folder}/${file}`) };
});

const POLAROIDS = JOURNAL_ITEMS.map(({ id, title, img, spotDate, spotDesc }) => ({
  tag: `Sorotan ${String(id).padStart(2, '0')}`,
  title,
  img,
  date: spotDate,
  desc: spotDesc,
}));

// Notifikasi peta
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

// ---------------------------------------------------------
// MOBILE MENU
// ---------------------------------------------------------
const mobileMenu = document.getElementById('mobileMenu');
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ---------------------------------------------------------
// SCROLL REVEAL TEXT (Filosofi)
// ---------------------------------------------------------
const revealEl = document.getElementById('scrollRevealText');
const rawWords = revealEl.textContent.trim().split(/\s+/);
revealEl.innerHTML = rawWords.map((w) => `<span class="reveal-word">${w}</span>`).join(' ');
const wordSpans = Array.from(revealEl.querySelectorAll('.reveal-word'));

let previousCount = -1;
let previousSection;
// ==========================================
// OPTIMASI SCROLL WEBSITE ST-3
// ==========================================

const scrollProgress = document.getElementById('scrollProgress');
const navbar = document.getElementById('navbar');

const navLinks = document.querySelectorAll('.nav-link');
const navDots = document.querySelectorAll('.dot-nav-btn');

const scrollSections = [
  'hero',
  'filosofi',
  'anggota',
  'program',
  'jurnal',
  'lokasi'
].map(id => document.getElementById(id)).filter(Boolean);

let scrollPending = false;

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const winH = window.innerHeight;

  const docHeight = Math.max(
    1,
    document.documentElement.scrollHeight - winH
  );

  // Menghitung progres halaman
  const progress = Math.max(
    0,
    Math.min(1, scrollTop / docHeight)
  );

  // Membaca posisi teks filosofi
  const rect = revealEl.getBoundingClientRect();

  const revealProgress = Math.max(
    0,
    Math.min(
      1,
      (winH * 0.85 - rect.top) /
      (winH * 0.55 + rect.height * 0.35)
    )
  );

  const litCount = Math.round(
    revealProgress * wordSpans.length
  );

  // Mendeteksi bagian yang sedang aktif
  let activeId = 'hero';

  for (const section of scrollSections) {
    if (section.getBoundingClientRect().top <= winH * 0.38) {
      activeId = section.id;
    }
  }

  // Memperbarui garis progres
  scrollProgress.style.transform = `scaleX(${progress})`;

  // Memperbarui navbar
  navbar.classList.toggle('scrolled', scrollTop > 24);

  // Memperbarui teks yang berubah saja
  if (litCount !== previousCount) {
    const start = Math.max(
      0,
      Math.min(previousCount, litCount)
    );

    const end = Math.max(previousCount, litCount);

    for (let i = start; i < end; i++) {
      wordSpans[i].classList.toggle('lit', i < litCount);
    }

    previousCount = litCount;
  }

  // Memperbarui navigasi ketika berpindah bagian
  if (activeId !== previousSection) {
    previousSection = activeId;

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.dataset.section === activeId
      );
    });

    navDots.forEach(dot => {
      dot.classList.toggle(
        'active',
        dot.dataset.dot === activeId
      );
    });
  }
}

// Menjadwalkan pembaruan tampilan
function scheduleScrollUpdate() {
  if (scrollPending) return;

  scrollPending = true;

  requestAnimationFrame(() => {
    scrollPending = false;
    updateScrollEffects();
  });
}

// Event scroll
window.addEventListener(
  'scroll',
  scheduleScrollUpdate,
  { passive: true }
);

// Ketika ukuran layar berubah
window.addEventListener(
  'resize',
  scheduleScrollUpdate
);

// Ketika seluruh aset selesai dimuat
window.addEventListener(
  'load',
  scheduleScrollUpdate
);

// ---------------------------------------------------------
// PRODI & ANGGOTA (Trading Card + Filter + Glossy + Modal)
// ---------------------------------------------------------
let currentDiv = 'Semua';
let filteredMembers = [...MEMBERS];
let activeMemberIdx = 0;
let isGlossy = false;

const divisions = ['Semua', ...Object.keys(KODE)];

function renderDivFilters() {
  const wrap = document.getElementById('divisionFilters');
  wrap.innerHTML = divisions
    .map((d) => {
      const count = d === 'Semua' ? MEMBERS.length : MEMBERS.filter((m) => m.div === d).length;
      const active = currentDiv === d;
      return `
          <button type="button" data-div="${d}" class="div-filter-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${active ? 'bg-forest text-cream border-forest shadow-sm' : 'bg-white text-forest/75 border-forest/15 hover:border-gold'}">
            <span>${d}</span>
            <span class="font-mono text-[11px] opacity-75">${String(count).padStart(2, '0')}</span>
          </button>
        `;
    })
    .join('');
  wrap.querySelectorAll('.div-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentDiv = btn.dataset.div;
      filteredMembers = currentDiv === 'Semua' ? [...MEMBERS] : MEMBERS.filter((m) => m.div === currentDiv);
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
  card.className = `preview-tilt relative rounded-2xl overflow-hidden aspect-[4/5] p-5 flex flex-col justify-between text-white shadow-lg starburst-${m.div.toLowerCase()} ${isGlossy ? 'card-glossy' : ''}`;
  document.getElementById('prevBadge').textContent = `${m.div} · ${m.code.split('-')[1]}`;
  document.getElementById('prevInitial').textContent = m.initial;
  card.querySelector('.foto-anggota')?.remove();
  const img = new Image();
  img.className = 'foto-anggota absolute inset-0 w-full h-full object-cover object-top';
  img.alt = m.name;
  img.onload = () => {
    if (img.parentElement === card)
      document.getElementById('prevInitial').parentElement.parentElement.style.visibility = 'hidden';
  };
  img.onerror = () => img.remove();
  document.getElementById('prevInitial').parentElement.parentElement.style.visibility = '';
  if (m.foto) {
  img.src = m.foto;
  card.prepend(img);
  }
  document.getElementById('prevName').textContent = m.name;
  document.getElementById('prevRole').textContent = m.role;
  document.getElementById('memberCounter').textContent =
    `${String(activeMemberIdx + 1).padStart(2, '0')} / ${String(filteredMembers.length).padStart(2, '0')}`;
}

function renderMemberGrid() {
  const grid = document.getElementById('memberGrid');
  grid.innerHTML = filteredMembers
    .map((m, idx) => {
      const selected = idx === activeMemberIdx;
      return `
          <button type="button" data-idx="${idx}" class="member-tile text-left rounded-2xl overflow-hidden border transition-all bg-white group ${selected ? 'border-gold ring-2 ring-gold/40 shadow-md -translate-y-0.5' : 'border-forest/10 hover:border-forest/30'}">
            <div class="starburst-${m.div.toLowerCase()} aspect-[4/3] p-3 flex flex-col justify-between text-white relative">
              ${m.foto ? `
              <img
               loading="lazy"
               decoding="async"
               src="${m.foto}"
               alt="${m.name}"
               onload="this.parentElement.children[2].remove()"
               onerror="this.remove()"
               class="absolute inset-0 w-full h-full object-cover object-top"
                  />
              ` : ''}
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
    })
    .join('');
}

// ==========================================
// OPTIMASI PERGANTIAN KARTU ANGGOTA
// ==========================================

const memberGrid = document.getElementById('memberGrid');

// Mengubah tampilan kartu aktif
function setMemberState(card, selected) {
  if (!card) return;

  card.classList.toggle('border-gold', selected);
  card.classList.toggle('ring-2', selected);
  card.classList.toggle('ring-gold/40', selected);
  card.classList.toggle('shadow-md', selected);
  card.classList.toggle('-translate-y-0.5', selected);

  card.classList.toggle('border-forest/10', !selected);
  card.classList.toggle('hover:border-forest/30', !selected);
}

// Memperbarui anggota yang dipilih
function selectMember(index) {
  if (!filteredMembers.length) return;
  if (index === activeMemberIdx) return;

  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= filteredMembers.length
  ) return;

  const previousCard = memberGrid.children[activeMemberIdx];
  const nextCard = memberGrid.children[index];

  setMemberState(previousCard, false);
  setMemberState(nextCard, true);

  activeMemberIdx = index;

  updatePreviewCard();
}

// Satu event untuk seluruh kartu anggota
memberGrid.addEventListener('click', (event) => {
  const card = event.target.closest('.member-tile');

  if (!card) return;

  selectMember(Number(card.dataset.idx));
});

// Tombol sebelumnya
document.getElementById('prevMemberBtn')
  .addEventListener('click', () => {
    const total = filteredMembers.length;

    if (!total) return;

    selectMember(
      (activeMemberIdx - 1 + total) % total
    );
  });

// Tombol berikutnya
document.getElementById('nextMemberBtn')
  .addEventListener('click', () => {
    const total = filteredMembers.length;

    if (!total) return;

    selectMember(
      (activeMemberIdx + 1) % total
    );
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
  document.getElementById('modalBanner').className =
    `h-32 p-5 flex items-start justify-between text-white starburst-${m.div.toLowerCase()}`;
  document.getElementById('modalDivBadge').textContent = `${m.div} · ${m.code}`;
  document.getElementById('modalInitial').textContent = m.initial;
  document.getElementById('modalName').textContent = m.name;
  document.getElementById('modalRole').textContent = m.role;
  memberModal.classList.add('open');
});
document
  .getElementById('closeMemberModal')
  .addEventListener('click', () => memberModal.classList.remove('open'));
memberModal.addEventListener('click', (e) => {
  if (e.target === memberModal) memberModal.classList.remove('open');
});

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
    if (offset === 0) {
      transform = 'rotate(-1deg) scale(1) translate(0px, 0px)';
      z = 30;
    } else if (offset === 1) {
      transform = 'rotate(4deg) scale(0.95) translate(16px, 8px)';
      z = 20;
      opacity = 0.88;
    } else if (offset === 2) {
      transform = 'rotate(-5deg) scale(0.91) translate(-16px, 14px)';
      z = 10;
      opacity = 0.65;
    } else {
      transform = 'rotate(2deg) scale(0.86) translate(0px, 22px)';
      z = 5;
      opacity = 0;
    }
    return `
          <div class="polaroid-card absolute inset-0 rounded-2xl bg-white p-3.5 pb-11 shadow-xl border border-forest/10" style="transform:${transform}; z-index:${z}; opacity:${opacity}">
            <div class="w-full h-full rounded-xl overflow-hidden bg-creamSoft">
              <img loading="lazy" decoding="async" src="${p.img}" alt="${p.title}" class="w-full h-full object-cover" />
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
  document.getElementById('polCounter').textContent =
    `${String(polIdx + 1).padStart(2, '0')} / ${String(POLAROIDS.length).padStart(2, '0')}`;
}
document.getElementById('polNextBtn').addEventListener('click', () => {
  polIdx = (polIdx + 1) % POLAROIDS.length;
  renderPolaroids();
});
document.getElementById('polPrevBtn').addEventListener('click', () => {
  polIdx = (polIdx - 1 + POLAROIDS.length) % POLAROIDS.length;
  renderPolaroids();
});

const journalCats = ['Semua', ...new Set(JOURNAL_ITEMS.map((item) => item.cat).sort())];
let activeJCat = 'Semua';
const journalModal = document.getElementById('journalModal');

function renderJournalSection() {
  const filters = document.getElementById('journalFilters');
  filters.innerHTML = journalCats
    .map(
      (c) => `
        <button type="button" data-jcat="${c}" class="jcat-btn rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${activeJCat === c ? 'bg-forest text-cream border-forest' : 'bg-white text-forest/75 border-forest/15 hover:border-gold'}">${c}</button>
      `,
    )
    .join('');
  filters.querySelectorAll('.jcat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeJCat = btn.dataset.jcat;
      renderJournalSection();
    });
  });

  const list = activeJCat === 'Semua' ? JOURNAL_ITEMS : JOURNAL_ITEMS.filter((x) => x.cat === activeJCat);
  const grid = document.getElementById('journalGrid');
  grid.innerHTML = list
    .map((item) => {
      return `
          <button type="button" data-jid="${item.id}"
        class="journal-card st-folder">

    ${(item.galeri?.length ? item.galeri : [item.img])
      .slice(0, 2)
      .map(
        (src, i, arr) => `
            <img
                src="${src}"
                alt=""
                loading="lazy"
                decoding="async"
                style="--i:${arr.length === 1 ? 0.5 : i / (arr.length - 1)}">
        `,
      )
      .join('')}

    <span class="st-label">
        <strong>${item.galeri?.length || 1} Foto</strong>
        ${item.title}
    </span>

    <span class="st-dots" aria-hidden="true">•••</span>

</button>
        `;
    })
    .join('');

  grid.querySelectorAll('.journal-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = JOURNAL_ITEMS.find((x) => x.id === Number(btn.dataset.jid));
      if (!item) return;
      activeMediaList = item.galeri && item.galeri.length ? item.galeri : [item.img];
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

const jmClose = document.getElementById('closeJournalModal');

const jmStage = jmImage.parentElement;

const reduceGalleryMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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
    `${String(activeMediaIdx + 1).padStart(2, '0')} / ` + `${String(total).padStart(2, '0')}`;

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

    jmImage.alt = `${activeMediaTitle} - Foto ${activeMediaIdx + 1}`;

    // Animasi perpindahan foto

    if (!reduceGalleryMotion.matches) {
      const posisiAwal = direction === 0 ? 0 : direction * 65;

      galleryAnimation = jmImage.animate(
        [
          {
            opacity: 0,
            transform: `translateX(${posisiAwal}px) scale(0.96)`,
            filter: 'blur(5px)',
          },

          {
            opacity: 0.85,
            filter: 'blur(1px)',
            offset: 0.55,
          },

          {
            opacity: 1,
            transform: 'translateX(0) scale(1)',
            filter: 'blur(0px)',
          },
        ],

        {
          duration: 480,

          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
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

  activeMediaIdx = (activeMediaIdx + 1) % activeMediaList.length;

  renderJournalMedia(1);
}

/* ==================================================
   FOTO SEBELUMNYA
   ================================================== */

function prevGalleryPhoto() {
  if (activeMediaList.length <= 1) return;

  activeMediaIdx = (activeMediaIdx - 1 + activeMediaList.length) % activeMediaList.length;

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

jmStage.addEventListener(
  'touchstart',
  (e) => {
    galleryTouchStart = null;

    if (e.touches.length !== 1) return;

    if (e.target.closest('button, video')) return;

    galleryTouchStart = {
      x: e.touches[0].clientX,

      y: e.touches[0].clientY,
    };
  },
  { passive: true },
);

jmStage.addEventListener(
  'touchend',
  (e) => {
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
  },
  { passive: true },
);

jmStage.addEventListener(
  'touchcancel',
  () => {
    galleryTouchStart = null;
  },
  { passive: true },
);

// ---------------------------------------------------------
// LEAFLET MAP (ArcGIS Tiles — tanpa API Key)
// ---------------------------------------------------------
let mapInstance = null;
let satLayer = null;
let streetLayer = null;
let mapLocked = true;

const coords = [-7.950603547264642, 112.60687631511038];
// Optimasi pemuatan Leaflet
async function loadLeaflet() {
  if (window.L) return;

  const base = 'https://unpkg.com/leaflet@1.9.4/dist/';

  await Promise.all([
    new Promise((resolve, reject) => {
      const css = document.createElement('link');

      css.rel = 'stylesheet';
      css.href = base + 'leaflet.css';
      css.onload = resolve;
      css.onerror = reject;

      document.head.appendChild(css);
    }),

    new Promise((resolve, reject) => {
      const js = document.createElement('script');

      js.src = base + 'leaflet.js';
      js.async = true;
      js.onload = resolve;
      js.onerror = reject;

      document.head.appendChild(js);
    })
  ]);
}
function initMap() {
  try {
    if (typeof L === 'undefined') throw new Error('Leaflet tidak tersedia');
    mapInstance = L.map('map', {
      center: coords,
      zoom: 18,
      scrollWheelZoom: false,
    });
    satLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles © Esri',
        maxZoom: 19,
      },
    );
    streetLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles © Esri',
        maxZoom: 19,
      },
    );
    satLayer.addTo(mapInstance);

    L.circleMarker(coords, {
      radius: 10,
      color: '#FFFFFF',
      weight: 3,
      fillColor: '#C78306',
      fillOpacity: 1,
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
    document.getElementById('map').innerHTML =
      '<div class="w-full h-full flex items-center justify-center text-sm text-forest/70 p-6 text-center">Peta interaktif tidak dapat dimuat saat ini. Gunakan tombol Google Maps di bawah untuk membuka lokasi.</div>';
  }
}

document.querySelectorAll('.map-style-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const style = btn.dataset.mapstyle;
    document.querySelectorAll('.map-style-btn').forEach((b) => {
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

document.querySelectorAll('.map-zoom-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const z = btn.dataset.mapzoom;
    document.querySelectorAll('.map-zoom-btn').forEach((b) => {
      const active = b.dataset.mapzoom === z;
      b.classList.toggle('bg-forest', active);
      b.classList.toggle('text-cream', active);
      b.classList.toggle('text-forest/70', !active);
    });
    if (!mapInstance) return;
    mapInstance.flyTo(coords, z === 'kampus' ? 18 : 13, { duration: 1.2 });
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
  renderPolaroids();
  renderJournalSection();
  updateScrollEffects();
// Muat peta ketika mendekati bagian lokasi
const mapElement = document.getElementById('map');

if (mapElement) {
  const mapObserver = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return;

      mapObserver.disconnect();

      try {
        await loadLeaflet();
        initMap();
      } catch (error) {
        console.error('Gagal memuat Leaflet:', error);

        mapElement.textContent =
          'Peta belum dapat dimuat. Silakan gunakan tombol Google Maps.';
      }
    },
    {
      rootMargin: '800px'
    }
  );

  mapObserver.observe(mapElement);
}
  if (window.lucide) lucide.createIcons();
});
