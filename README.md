# Citizen

**Citizen** adalah aplikasi warga untuk mengelola urusan RT/RW dalam satu genggaman. Iuran dan kas, surat pengantar, laporan warga, keamanan, hingga notulen rapat ada di satu aplikasi mobile, dengan nama, logo, dan warna wilayah Anda sendiri (white-label).

Repo ini berisi **landing page penjualan Citizen**: situs statis dua bahasa (Indonesia/English) yang memperkenalkan aplikasi dan menerima permintaan demo.

Dikembangkan oleh **Decode Solusi Digital**.

---

## Masalah yang diselesaikan

| Tanpa Citizen | Dengan Citizen |
|---|---|
| Iuran ditagih satu per satu, bukti transfer tercecer di chat | Tagihan per rumah, warga unggah bukti, bendahara memverifikasi |
| Warga tidak tahu uang kas dipakai untuk apa | Buku kas RT dan RW bisa dilihat warga |
| Surat pengantar ditulis tangan dan mudah dipalsukan | Surat diajukan dari HP, terbit sebagai PDF dengan QR verifikasi |
| Laporan jalan rusak atau lampu mati tidak jelas tindak lanjutnya | Setiap laporan punya status yang bisa dipantau pelapor |
| Tamu masuk tanpa catatan | Tamu membawa QR undangan, satpam tinggal memindai |
| Notulen rapat tidak pernah jadi | Rekaman rapat disusun menjadi notulen oleh AI |

## Fitur unggulan

1. **Iuran & kas RT/RW**: tagihan dan tunggakan per rumah. Warga membayar lewat transfer lalu mengunggah bukti, dan bendahara memverifikasi. Buku kas RT dan RW dicatat terpisah per kategori pemasukan/pengeluaran dan bisa dilihat warga.
2. **Surat pengantar**: surat domisili, SKCK, usaha, tidak mampu, nikah, pindah, dan lainnya diajukan dari aplikasi. Setelah pengurus menyetujui, surat terbit sebagai PDF dengan QR untuk memeriksa keasliannya.
3. **Laporan warga**: laporan memuat kategori, tingkat urgensi, hingga 3 foto, dan lokasi. Statusnya bisa dipantau (baru, diproses, selesai), dan pengurus menambahkan catatan atau alasan.
4. **Musyawarah & polling**: pertanyaan dengan beberapa pilihan dan batas waktu. Suara dihitung satu per rumah atau satu per akun, dan hasilnya tampil langsung.
5. **Kegiatan warga**: jadwal, lokasi, dan konfirmasi kehadiran (hadir, mungkin, tidak). Warga bisa menyertakan anggota keluarga, dan pengurus bisa menetapkan kuota peserta.
6. **Tombol SOS**: tekan-tahan lalu konfirmasi, dan lokasi rumah terkirim ke pos keamanan. SOS bisa dibatalkan bila salah tekan. Nomor darurat resmi (112, 110, 118, 113) juga tersedia.
7. **Akses tamu pakai QR**: setiap undangan punya QR dan kode ketik, masa berlaku, dan kuota masuk. Satpam memindai QR atau mengetik kode, dan riwayat kunjungan tercatat.
8. **Pinjam inventaris & fasilitas**: tenda, kursi, hingga balai warga. Tarif bisa per pinjam, per jam, per hari, atau gratis. Ada jam operasional, batas durasi, dan persetujuan pengurus.
9. **UMKM warga**: etalase produk tetangga dengan foto, harga, dan kategori. Pemesanan dilakukan lewat WhatsApp penjual.
10. **Rapat & notulen AI**: agenda, pengingat, dan rekap kehadiran. Rekaman rapat ditranskripsi lalu disusun menjadi notulen oleh AI, dan pengurus menyuntingnya sebelum dibagikan.
11. **Ibadah**: waktu salat per kota dengan pengingat, Al-Qur'an, Surah Yasin, dan Alkitab.

### Modul lain yang bisa diaktifkan

Pengumuman, berita, survei warga, galang dana, bank sampah, patroli satpam, catatan kejadian, data kendaraan, kartu akses, CCTV, ambulans, dan kas terbuka untuk publik.

## Keunggulan

- **White-label**: nama, logo, dan warna tema mengikuti wilayah, perumahan, atau instansi pelanggan.
- **Enam tingkat wilayah**: Provinsi → Kabupaten/Kota → Kecamatan → Kelurahan/Desa → RW → RT dalam satu sistem.
- **Fitur per wilayah**: setiap fitur bisa dinyalakan, dimatikan, atau ditandai "segera hadir" per wilayah tanpa rilis aplikasi baru.
- **Peran fleksibel**: ketua, sekretaris, bendahara, satpam, dan warga masing-masing punya hak akses dan beranda sendiri.
- **Keamanan data**: NIK dan data sensitif disimpan terenkripsi, akses data dibatasi per wilayah di tingkat database (Row-Level Security), dan sesi login disimpan di Keychain/Keystore perangkat.
- **Impor data massal**: data warga dari spreadsheet bisa diimpor dengan pratinjau dan daftar kesalahan per baris.

## Untuk siapa

| Peran | Yang didapat |
|---|---|
| Warga | Tagihan dan bukti bayar, pengajuan surat, laporan, undangan tamu QR, tombol SOS |
| Ketua & sekretaris | Persetujuan surat, tindak lanjut laporan, polling, kegiatan, rapat, dan notulen AI |
| Bendahara | Tagihan per rumah, verifikasi bukti transfer, buku kas per kategori |
| Satpam | Pos keamanan: SOS beserta lokasi, telepon pengirim, pindai QR tamu, log kunjungan |

---

## Tentang repo ini

Situs statis tanpa build step dan tanpa dependensi pihak ketiga.

```
index.html        halaman utama (teks sumber Bahasa Indonesia)
styles.css        tampilan dan responsif
main.js           interaksi: tab fitur, menu mobile, formulir, ganti bahasa
i18n.js           terjemahan bahasa Inggris
assets/fonts/     Plus Jakarta Sans (SIL Open Font License)
assets/img/       logo Citizen dan tangkapan layar aplikasi
```

### Menjalankan di lokal

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Lalu buka http://127.0.0.1:8765/. Situs perlu dijalankan lewat server; membuka `index.html` langsung dari file dapat membuat skrip tidak berjalan di sebagian browser.

### Mengubah konten

- **Kontak penjualan**: `WA_NUMBER` dan `EMAIL` di bagian atas `main.js`, serta teks kontak di `index.html` (section `#kontak` dan footer).
- **Teks Bahasa Indonesia**: langsung di `index.html`. Konten 11 fitur ada di array `FEATURES` di `main.js`.
- **Teks Bahasa Inggris**: `i18n.js`. Kunci kamus `TEXT` adalah teks Indonesia persis seperti di halaman, jadi bila teks Indonesia diubah, kuncinya di `i18n.js` juga harus diubah.
- **Bahasa**: tombol ID/EN di navbar. Pilihan disimpan di browser, dan versi Inggris bisa dibuka langsung dengan `?lang=en`.

### Deploy

Situs ditayangkan lewat GitHub Pages: Settings → Pages → Deploy from branch → `main` / root. File `.nojekyll` membuat GitHub Pages menyajikan file apa adanya.

### Catatan

- Semua data pada tangkapan layar adalah contoh fiktif. NIK pada layar surat sudah diburamkan.
- Formulir kontak tidak menyimpan data di situs. Formulir hanya membuka WhatsApp atau aplikasi email pengunjung dengan pesan yang sudah terisi.
