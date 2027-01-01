# Eternal Elegance

Undangan pernikahan digital: HTML, CSS, dan JavaScript tanpa framework.

## Menjalankan
1. Instal VS Code.
2. Di VS Code buka Extensions, cari **Live Server** (Ritwick Dey), lalu Install.
3. File > Open Folder > pilih folder `eternal-elegance`.
4. Klik kanan `index.html` > **Open with Live Server**.

Uji nama tamu: tambahkan `?to=Budi%20Santoso` di akhir alamat.

## Membuat undangan untuk pelanggan baru
1. Salin seluruh folder proyek, beri nama pasangan (contoh `klien-arga-nadia`).
2. Ubah `js/data.js`.
3. Ganti foto di `assets/images/` dengan nama file yang sama.
4. Ganti `assets/music/wedding.mp3`.
5. Jalankan `node tools/set-meta.js` (perlu Node.js) untuk memperbarui judul dan preview WhatsApp.

## Foto
| File | Ukuran saran |
|---|---|
| hero.jpg, closing.jpg | 1200 x 1600 |
| groom.jpg, bride.jpg | 900 x 1200 |
| og-cover.jpg | 1200 x 630 |
| gallery/gallery-1..6.jpg | lebar 900 |
| story/story-1..5.jpg | 900 x 700 |

Usahakan di bawah 300 KB per foto. Nama file peka huruf besar/kecil saat sudah online.

### Mengecilkan foto pelanggan
Foto dari kamera biasanya 5-20 MB dan bisa menyimpan lokasi GPS. Sebelum dikirim:

```
pip install pillow
python tools/optimize-images.py
```

Skrip memperkecil foto di `assets/images`, menghapus metadata, dan memotong
`og-cover.jpg` menjadi 1200 x 630. Foto asli disalin ke folder di luar proyek.
Hanya memproses `.jpg`/`.jpeg`. Ubah dulu foto PNG atau HEIC ke JPG.

## Musik
`wedding.mp3` saat ini hanya nada contoh. Untuk produk yang dijual, pakai musik
yang lisensinya mengizinkan penggunaan komersial.

## Tautan tamu
`https://domain-anda.com/?to=Budi%20Santoso`
Spasi ditulis `%20` (atau `+`), dan tanda `&` wajib ditulis `%26`.

## Acara dan Google Maps
- Di Google Maps, cari lokasi, pilih **Bagikan > Salin link**, lalu tempel ke `mapsUrl`.
- `end` ditulis `"14:00"` (jam selesai di hari yang sama).
- `dressCode: ""` menyembunyikan dress code.
- `date: ""` pada love story otomatis memakai tanggal pernikahan.

## Galeri
Jumlah foto bebas. Ubah daftar `gallery` di `data.js`, misalnya:

```js
gallery: [
  { src: "assets/images/gallery/prewed-pantai.jpg", alt: "Berjalan di pantai" },
  { src: "assets/images/gallery/prewed-taman.jpg", alt: "Duduk di taman" }
],
```

## Mengganti musik
Timpa `assets/music/wedding.mp3`, atau ubah `music.src` di `data.js`.
Disarankan MP3 128 kbps (sekitar 3 MB untuk 3 menit).

## Hadiah digital
- Tambah rekening dengan menambah baris di `gift.accounts`.
- Tulis `number` di dalam tanda kutip agar angka nol di depan tidak hilang.
- `accounts: []` dan `shippingAddress: ""` menyembunyikan seluruh bagian ini.

## Mode cek
Tambahkan `?cek=1` di alamat untuk memeriksa data dan foto sebelum dikirim ke pelanggan.

## Status
- [x] Tahap 1: fondasi proyek
- [x] Tahap 2: opening cover dan hero
- [x] Tahap 3: pembuka dan profil mempelai
- [x] Tahap 4: love story dan countdown
- [x] Tahap 5: acara dan Google Maps
- [x] Tahap 6: galeri dan lightbox
- [x] Tahap 7: musik latar
- [x] Tahap 8: RSVP dan buku tamu (panduan: docs/google-sheets.md)
- [x] Tahap 9: digital gift dan penutup
- [x] Tahap 10: responsif dan optimasi
- [ ] Tahap 11-12 (panduan deployment dilengkapi di Tahap 12)

RSVP dan buku tamu berjalan dalam mode demo sampai `guestForms.endpoint` diisi.

## Tema Royal Javanese Wedding
- Jalankan: buka folder di VS Code, klik kanan `index.html`, pilih Open with Live Server. Nama tamu: `?to=Nama`. Cek aset: `?cek=1`.
- Cloudflare Pages: unggah folder ini, tanpa build command, output directory `/`.
- Tema: `css/royal.css`, `js/royal.js`. Ornamen `assets/icons/*.svg` dibuat khusus untuk proyek ini.
- Font (Cinzel, Cormorant Garamond, Lora, Noto Sans Javanese) dari Google Fonts, lisensi OFL.
- Foto dan musik berasal dari proyek asli; pastikan Anda memiliki izin memakainya. Ganti dengan foto adat Jawa pasangan.
- Sebelum disebar: isi `js/data.js`, lalu jalankan `node tools/set-meta.js`.
