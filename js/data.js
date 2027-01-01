/**
 * ETERNAL ELEGANCE — KONFIGURASI PELANGGAN
 * Satu-satunya file yang perlu diubah untuk pesanan baru (selain foto & musik).
 * Perhatikan tanda kutip dan koma. Satu koma hilang bisa membuat halaman kosong.
 */
const WEDDING_DATA = {
  site: {
    // Alamat website setelah online, TANPA garis miring di akhir (untuk preview WhatsApp)
    url: "https://contoh-domain.com",
    defaultGuest: "Tamu Undangan",
    timeZone: "Asia/Jakarta", // WITA: Asia/Makassar, WIT: Asia/Jayapura
    timeZoneLabel: "WIB"
  },

  couple: {
    groom: {
      nickname: "Nama Pria",
      fullName: "Nama Lengkap Mempelai Pria",
      childOrder: "Putra pertama dari",
      father: "Bapak Nama Ayah Pria",
      mother: "Ibu Nama Ibu Pria",
      photo: "assets/images/groom.jpg"
    },
    bride: {
      nickname: "Nama Wanita",
      fullName: "Nama Lengkap Mempelai Wanita",
      childOrder: "Putri pertama dari",
      father: "Bapak Nama Ayah Wanita",
      mother: "Ibu Nama Ibu Wanita",
      photo: "assets/images/bride.jpg"
    }
  },

  // Format: TAHUN-BULAN-TANGGALTjam:menit:detik+07:00 (WITA +08:00, WIT +09:00)
  weddingDate: "2027-06-12T08:00:00+07:00",

  texts: {
    hero: "Dua hati, satu perjalanan, selamanya.",
    introTitle: "Dengan Penuh Syukur",
    intro: "Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada hari bahagia kami.",
    quote: "Cinta yang tumbuh dalam doa akan menemukan jalannya untuk pulang.",
    closing: "Merupakan kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir.",
    thanks: "Terima kasih atas doa dan restu Anda.",
    eventOngoing: "Hari bahagia telah tiba. Sampai jumpa di acara kami.",
    eventPassed: "Acara telah berlangsung. Terima kasih atas doa dan restu Anda."
  },

  images: {
    hero: "assets/images/hero.jpg",
    heroPosition: "center", // "center top" jika wajah terpotong di atas
    closing: "assets/images/closing.jpg",
    openGraph: "assets/images/og-cover.jpg" // ukuran 1200 x 630
  },

  events: [
    {
      name: "Akad Nikah",
      start: "2027-06-12T08:00:00+07:00",
      end: "10:00",
      venue: "Nama Tempat Akad",
      address: "Alamat lengkap tempat akad",
      mapsUrl: "https://maps.google.com/",
      dressCode: "Nuansa ivory & champagne" // kosongkan "" jika tidak ada
    },
    {
      name: "Resepsi",
      start: "2027-06-12T11:00:00+07:00",
      end: "14:00",
      venue: "Nama Tempat Resepsi",
      address: "Alamat lengkap tempat resepsi",
      mapsUrl: "https://maps.google.com/",
      dressCode: ""
    }
  ],

  loveStory: [
    { title: "First Meet", date: "Bulan Tahun", photo: "assets/images/story/story-1.jpg", description: "Cerita pertama kali bertemu." },
    { title: "First Date", date: "Bulan Tahun", photo: "assets/images/story/story-2.jpg", description: "Cerita kencan pertama." },
    { title: "Relationship", date: "Bulan Tahun", photo: "assets/images/story/story-3.jpg", description: "Cerita awal menjalin hubungan." },
    { title: "Engagement", date: "Bulan Tahun", photo: "assets/images/story/story-4.jpg", description: "Cerita lamaran." },
    { title: "Wedding Day", date: "", photo: "assets/images/story/story-5.jpg", description: "Awal perjalanan baru kami." }
  ],

  gallery: [1, 2, 3, 4, 5, 6].map(function (n) {
    return { src: "assets/images/gallery/gallery-" + n + ".jpg", alt: "Foto pasangan " + n };
  }),

  music: {
    src: "assets/music/wedding.mp3",
    title: "Musik Pernikahan"
  },

  // RSVP & buku tamu. Panduan: docs/google-sheets.md
  guestForms: {
    endpoint: "https://script.google.com/macros/s/AKfycbwGHcqHfTmV-43nkqRfukoCNIPF_h8B9CsIUmC2ykuJZ0Je6HvJCR4EbylGQjNhxv9tOg/exec", // alamat Apps Script berakhiran /exec. Kosong = mode demo
    maxGuests: 5
  },

  gift: {
    accounts: [
      { bank: "Nama Bank", holder: "Nama Pemilik Rekening", number: "0000000000" }
    ],
    shippingAddress: "Alamat pengiriman hadiah" // kosongkan "" jika tidak ada
  }
};
