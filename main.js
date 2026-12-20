/* Citizen landing page interactions. No dependencies. */

/* Kontak penjualan. Nomor WhatsApp format internasional tanpa "+". */
const WA_NUMBER = '6283815613839';
const EMAIL = 'widiyanto.ramadhan@gmail.com';

const ICON = {
  wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 9h-5a3 3 0 0 0 0 6h5z"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/>',
  vote: '<path d="M4 20h16M6 16V10M11 16V6M16 16v-4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  sos: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.5M14 20.5h.5M17.5 17.5H21V21"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  shop: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5 11v9h14v-9M10 20v-5h4v5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
};

const FEATURES = [
  { icon: 'wallet', title: 'Iuran & kas RT/RW', imgs: ['iuran', 'kas'],
    desc: 'Tagihan iuran tiap rumah tercatat rapi, dan uang kas bisa dilihat warga. Tidak ada lagi tagih satu per satu atau bukti transfer yang tercecer.',
    points: ['Warga melihat tagihan dan total tunggakan rumahnya', 'Bayar lewat transfer, unggah bukti, bendahara memverifikasi', 'Buku kas RT dan RW terpisah, bisa dilihat warga', 'Pemasukan dan pengeluaran tercatat per kategori'] },
  { icon: 'file', title: 'Surat pengantar', imgs: ['surat', 'surat-qr'],
    desc: 'Warga mengajukan surat dari HP, pengurus menyetujui dari aplikasi. Surat keluar sebagai PDF lengkap dengan QR verifikasi.',
    points: ['Surat domisili, SKCK, usaha, tidak mampu, nikah, pindah, dan lainnya', 'Status pengajuan bisa dipantau warga', 'QR pada surat untuk memeriksa keaslian', 'PDF siap cetak atau dibagikan'] },
  { icon: 'alert', title: 'Laporan warga', imgs: ['laporan-baru', 'laporan'],
    desc: 'Selokan mampet atau lampu jalan mati? Warga melapor dengan foto, dan pengurus menindaklanjuti dengan status yang jelas.',
    points: ['Pilih kategori dan tingkat urgensi', 'Lampirkan hingga 3 foto dan lokasi', 'Pelapor memantau status: baru, diproses, selesai', 'Pengurus menyertakan catatan atau alasan'] },
  { icon: 'vote', title: 'Musyawarah & polling', imgs: ['musyawarah'],
    desc: 'Keputusan bersama tanpa harus menunggu semua orang kumpul. Buat polling, warga memilih, hasilnya langsung terlihat.',
    points: ['Pertanyaan dengan beberapa pilihan dan batas waktu', 'Bisa diatur satu suara per rumah atau per akun', 'Persentase hasil tampil secara langsung'] },
  { icon: 'cal', title: 'Kegiatan warga', imgs: ['kegiatan'],
    desc: 'Kerja bakti, lomba, atau arisan tercatat lengkap dengan waktu dan lokasi. Pengurus tahu siapa yang akan datang.',
    points: ['Jadwal, lokasi, dan deskripsi kegiatan', 'Konfirmasi kehadiran: hadir, mungkin, tidak hadir', 'Warga bisa menambahkan jumlah anggota keluarga yang ikut', 'Kuota peserta bila diperlukan'] },
  { icon: 'sos', title: 'Tombol SOS', imgs: ['sos'],
    desc: 'Saat darurat, tekan dan tahan tombol SOS. Satpam dan petugas ronda langsung menerima peringatan beserta lokasi rumah.',
    points: ['Tekan-tahan dan konfirmasi agar tidak terpencet', 'Lokasi dikirim ke pos keamanan', 'Bisa dibatalkan bila salah tekan', 'Nomor darurat resmi 112, 110, 118, 113 tersedia'] },
  { icon: 'qr', title: 'Akses tamu pakai QR', imgs: ['tamu'],
    desc: 'Undang tamu dari aplikasi. Tamu menunjukkan QR atau kode di gerbang, satpam tinggal memindai.',
    points: ['QR dan kode ketik manual untuk tiap undangan', 'Atur masa berlaku dan jumlah masuk', 'Satpam memindai QR atau mengetik kode', 'Riwayat kunjungan tercatat'] },
  { icon: 'box', title: 'Pinjam inventaris & fasilitas', imgs: ['pinjam'],
    desc: 'Tenda, kursi lipat, hingga balai warga bisa dipinjam lewat aplikasi. Jadwal jelas, tidak ada lagi pinjaman bentrok.',
    points: ['Daftar inventaris dan fasilitas wilayah', 'Tarif per pinjam, per jam, atau per hari, atau gratis', 'Jam operasional dan batas durasi', 'Persetujuan pengurus bila diperlukan'] },
  { icon: 'shop', title: 'UMKM warga', imgs: ['umkm'],
    desc: 'Etalase usaha tetangga dalam satu aplikasi. Belanja ke warga sekitar, uang berputar di lingkungan sendiri.',
    points: ['Produk dengan foto, harga, dan kategori', 'Cari makanan, jasa, atau toko', 'Pemesanan langsung lewat WhatsApp penjual'] },
  { icon: 'mic', title: 'Rapat & notulen AI', imgs: ['rapat'],
    desc: 'Jadwalkan rapat, kumpulkan konfirmasi kehadiran, lalu biarkan AI menyusun notulen dari rekaman rapat.',
    points: ['Agenda, lokasi, dan pengingat otomatis', 'Rekap kehadiran peserta', 'Rekaman rapat ditranskripsi dan disusun jadi notulen oleh AI', 'Pengurus menyunting notulen sebelum dibagikan'] },
  { icon: 'moon', title: 'Waktu salat, Al-Qur\'an, Yasin, Alkitab', imgs: ['salat', 'yasin', 'alkitab'],
    desc: 'Fitur ibadah untuk semua warga, ada di aplikasi yang sama.',
    points: ['Jadwal salat sesuai kota, dengan pengingat', 'Al-Qur\'an dan Surah Yasin dengan terjemahan', 'Alkitab untuk warga Kristiani'] },
];

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const svg = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const img = (k) => `assets/img/${k}.webp`;

/* Language: Indonesian is the source; English comes from i18n.js. */
const EN = window.I18N_EN;
const storedLang = (() => { try { return localStorage.getItem('citizen-lang'); } catch { return null; } })();
let LANG = (new URLSearchParams(location.search).get('lang') || storedLang || 'id') === 'en' ? 'en' : 'id';
const L = (id, en) => (LANG === 'en' ? en : id);
const feat = (i) => (LANG === 'en' ? { ...FEATURES[i], ...EN.FEATURES[i] } : FEATURES[i]);

/* Nav: shadow on scroll + mobile menu */
const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? L('Tutup menu', 'Close menu') : L('Buka menu', 'Open menu'));
  links.classList.toggle('open', open); nav.classList.toggle('menu-open', open);
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 60}ms`;
  io.observe(el);
});

/* Feature showcase */
const tabs = $('#fxTabs'), fxImg = $('#fxImg'), thumbs = $('#fxThumbs'), panel = $('#fxPanel'), bar = $('#fxBar');
const DURATION = 7000;
let cur = 0, sub = 0, startT = 0, paused = false, inView = false, raf = 0;

function renderTabs() {
  tabs.setAttribute('aria-label', L('Fitur Citizen', 'Citizen features'));
  tabs.innerHTML = FEATURES.map((_, i) => { const f = feat(i);
    return `<button class="fx__tab" role="tab" id="fx-tab-${i}" aria-controls="fxPanel" aria-selected="false" tabindex="-1"><span class="tic">${svg(f.icon)}</span>${f.title}</button>`; }).join('');
}
renderTabs();
FEATURES.forEach((f) => f.imgs.forEach((k) => { const p = new Image(); p.src = img(k); }));

function setImage(k) {
  fxImg.classList.add('swap');
  setTimeout(() => { fxImg.src = img(k); fxImg.onload = () => fxImg.classList.remove('swap'); if (fxImg.complete) fxImg.classList.remove('swap'); }, reduced ? 0 : 180);
}
function renderThumbs() {
  const f = FEATURES[cur];
  thumbs.innerHTML = f.imgs.length > 1
    ? f.imgs.map((_, j) => `<button aria-label="${L(`Layar ${j + 1} dari ${f.imgs.length}`, `Screen ${j + 1} of ${f.imgs.length}`)}" aria-current="${j === sub}"></button>`).join('') : '';
  thumbs.querySelectorAll('button').forEach((b, j) => b.addEventListener('click', () => { sub = j; setImage(f.imgs[j]); renderThumbs(); }));
}
function select(i, focus = false) {
  cur = (i + FEATURES.length) % FEATURES.length; sub = 0;
  const f = feat(cur);
  tabs.querySelectorAll('.fx__tab').forEach((t, j) => {
    t.setAttribute('aria-selected', String(j === cur)); t.tabIndex = j === cur ? 0 : -1;
  });
  const t = tabs.children[cur];
  if (focus) t.focus();
  if (window.innerWidth <= 1080 && inView) tabs.scrollTo({ left: t.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' });
  panel.setAttribute('aria-labelledby', t.id);
  $('#fxNum').textContent = String(cur + 1).padStart(2, '0') + ' / ' + FEATURES.length;
  $('#fxTitle').textContent = f.title;
  $('#fxDesc').textContent = f.desc;
  $('#fxList').innerHTML = f.points.map((p) => `<li>${p}</li>`).join('');
  fxImg.alt = L(`Tampilan fitur ${f.title} di aplikasi Citizen`, `${f.title} feature in the Citizen app`);
  panel.classList.remove('anim'); void panel.offsetWidth; panel.classList.add('anim');
  setImage(f.imgs[0]); renderThumbs();
  startT = performance.now();
}
tabs.addEventListener('click', (e) => {
  const t = e.target.closest('.fx__tab'); if (!t) return;
  select([...tabs.children].indexOf(t)); paused = true; bar.style.width = '0';
});
tabs.addEventListener('keydown', (e) => {
  const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (k) { e.preventDefault(); select(cur + k, true); paused = true; bar.style.width = '0'; }
  if (e.key === 'Home') { e.preventDefault(); select(0, true); }
  if (e.key === 'End') { e.preventDefault(); select(FEATURES.length - 1, true); }
});
const fxRoot = $('.fx');
fxRoot.addEventListener('mouseenter', () => { if (!paused) paused = 'hover'; });
fxRoot.addEventListener('mouseleave', () => { if (paused === 'hover') { paused = false; startT = performance.now() - parseFloat(bar.style.width || 0) / 100 * DURATION; } });
new IntersectionObserver(([en]) => { inView = en.isIntersecting; }, { threshold: 0.3 }).observe(fxRoot);

function tick(now) {
  if (!reduced && inView && !paused) {
    const p = (now - startT) / DURATION;
    const f = FEATURES[cur];
    // Show each screen of the feature for an equal share of its time.
    const want = Math.min(f.imgs.length - 1, Math.floor(p * f.imgs.length));
    if (want !== sub && want >= 0) { sub = want; setImage(f.imgs[sub]); renderThumbs(); }
    bar.style.width = Math.min(100, p * 100) + '%';
    if (p >= 1) select(cur + 1);
  } else if (!inView && !paused) {
    startT = performance.now() - parseFloat(bar.style.width || 0) / 100 * DURATION;
  }
  raf = requestAnimationFrame(tick);
}
select(0);
raf = requestAnimationFrame(tick);


/* Lead form -> WhatsApp or email */
const form = $('#leadForm'), note = $('#formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const via = e.submitter && e.submitter.value === 'email' ? 'email' : 'wa';
  let ok = true;
  form.querySelectorAll('[required]').forEach((el) => {
    const bad = !el.value.trim(); el.setAttribute('aria-invalid', String(bad)); if (bad && ok) { el.focus(); ok = false; }
  });
  const rumah = form.rumah.value.trim();
  if (rumah && !/^\d{1,6}$/.test(rumah)) { form.rumah.setAttribute('aria-invalid', 'true'); if (ok) form.rumah.focus(); ok = false; }
  else form.rumah.setAttribute('aria-invalid', 'false');
  if (!ok) { note.textContent = L('Mohon lengkapi kolom yang ditandai.', 'Please fill in the highlighted fields.'); note.classList.add('err'); return; }
  note.classList.remove('err');
  const d = Object.fromEntries(new FormData(form));
  const lines = [
    L('Halo, saya tertarik dengan aplikasi Citizen.', 'Hello, I am interested in the Citizen app.'),
    `${L('Nama', 'Name')}: ${d.nama.trim()}`, `${L('Peran', 'Role')}: ${form.peran.selectedOptions[0].textContent}`,
    `${L('Wilayah', 'Neighbourhood')}: ${d.wilayah.trim()}`,
    rumah && `${L('Perkiraan jumlah rumah', 'Approx. households')}: ${rumah}`, d.pesan.trim() && `${L('Pesan', 'Message')}: ${d.pesan.trim()}`,
  ].filter(Boolean);
  if (via === 'email') {
    const subject = `${L('Permintaan demo Citizen', 'Citizen demo request')} - ${d.wilayah.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
    note.textContent = L('Aplikasi email Anda dibuka dengan pesan yang sudah terisi. Tinggal tekan kirim.', 'Your email app opened with the message filled in. Just press send.');
  } else {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    note.textContent = L('WhatsApp dibuka di tab baru. Tinggal tekan kirim.', 'WhatsApp opened in a new tab. Just press send.');
  }
});

/* Contact links */
document.querySelectorAll('[data-wa]').forEach((a) => { a.href = `https://wa.me/${WA_NUMBER}`; });
document.querySelectorAll('[data-email]').forEach((a) => { a.href = `mailto:${EMAIL}`; });

$('#yr').textContent = new Date().getFullYear();

/* Static text: remember each Indonesian string once, then swap it per language. */
const DYNAMIC = '#fxTabs, #fxPanel, #fxThumbs, #formNote, script';
const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = walker.nextNode());) {
  const src = n.nodeValue.trim();
  if (src && !n.parentElement.closest(DYNAMIC) && EN.TEXT[src]) textNodes.push({ n, orig: n.nodeValue, src });
}
const ATTRS = ['placeholder', 'aria-label', 'alt'];
const attrNodes = [];
document.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(',')).forEach((el) => {
  if (el.closest(DYNAMIC) || el.id === 'burger') return;
  ATTRS.forEach((a) => { const v = el.getAttribute(a); if (v && EN.TEXT[v]) attrNodes.push({ el, a, v }); });
});
const metaDesc = $('meta[name="description"]'), ID_META = { title: document.title, description: metaDesc.content };
const formNoteID = $('#formNote').textContent;
const formNoteEN = EN.TEXT[formNoteID.trim()];

function setLang(lang, save = true) {
  LANG = lang === 'en' ? 'en' : 'id';
  document.documentElement.lang = LANG;
  document.title = L(ID_META.title, EN.meta.title);
  metaDesc.content = L(ID_META.description, EN.meta.description);
  textNodes.forEach(({ n, orig, src }) => { n.nodeValue = LANG === 'en' ? orig.replace(src, EN.TEXT[src]) : orig; });
  attrNodes.forEach(({ el, a, v }) => el.setAttribute(a, L(v, EN.TEXT[v])));
  burger.setAttribute('aria-label', burger.getAttribute('aria-expanded') === 'true' ? L('Tutup menu', 'Close menu') : L('Buka menu', 'Open menu'));
  const note = $('#formNote'); note.classList.remove('err'); note.textContent = L(formNoteID, formNoteEN);
  renderTabs(); select(cur);
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === LANG)));
  if (save) { try { localStorage.setItem('citizen-lang', LANG); } catch { /* private mode */ } }
}
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
setLang(LANG, false);
