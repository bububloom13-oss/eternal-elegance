# Menyambungkan RSVP dan Buku Tamu ke Google Sheets

Buat **satu spreadsheet untuk setiap pasangan**, agar data tidak tercampur.

## Pemasangan (sekali per pelanggan)
1. Buka https://sheets.new dan beri nama, misalnya `RSVP Arga & Nadia`.
2. Menu **Ekstensi > Apps Script**.
3. Hapus isi editor, tempel seluruh isi `google-apps-script/Code.gs`, lalu Simpan.
4. Klik **Deploy > New deployment**, pilih jenis **Web app**.
5. Isi **Execute as: Me** dan **Who has access: Anyone**.
6. Klik **Deploy**, lalu izinkan akses. Google bisa menampilkan peringatan aplikasi
   belum diverifikasi karena skrip ini buatan Anda sendiri.
7. Salin alamat yang berakhiran `/exec`.
8. Tempel ke `js/data.js`: `guestForms.endpoint`.

Tab `RSVP` dan `Ucapan` dibuat otomatis.

## Menguji
Kirim satu RSVP dan satu ucapan dari website, lalu periksa spreadsheet.
Hapus baris percobaan sebelum undangan dibagikan.

## Mengelola
- Menyembunyikan ucapan: isi kolom **Sembunyikan** dengan apa saja, misalnya `ya`.
- Jika `Code.gs` diubah: **Deploy > Manage deployments > Edit > New version**.
  Alamatnya tetap sama.
- Tamu yang mengirim dua kali akan muncul dua baris. Pakai baris yang terbaru.

## Batasan yang perlu diketahui pelanggan
- Alamat `/exec` terlihat di kode website. Orang yang berniat iseng bisa mengirim data
  palsu. Perlindungan yang ada hanya validasi dan jebakan bot sederhana.
- Data tamu tersimpan di akun Google pemilik spreadsheet. Bagikan spreadsheet hanya
  kepada pasangan.
- Google memberi kuota pemakaian pada Apps Script. Cukup untuk satu acara biasa,
  tetapi bukan untuk beban besar.
