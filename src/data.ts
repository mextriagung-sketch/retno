import { WeddingInfo } from './types';

export const weddingData: WeddingInfo = {
  groom: {
    fullName: "M. Ali Mustakim",
    shortName: "Ali",
    fatherName: "Bapak Yulianto",
    motherName: "Ibu Nur Hayati"
  },
  bride: {
    fullName: "Nia Gemelia",
    shortName: "Nia",
    fatherName: "Bapak Warsono",
    motherName: "Ibu Hayu Sumindra",
    motherAlmh: true
  },
  event: {
    title: "Resepsi Unduh Mantu",
    date: "2026-07-24", // Jumat, 24 Juli 2026
    time: "08:00 WIB s/d Selesai",
    locationName: "Dusun 2, Desa Tri Mulya Agung RT 09",
    address: "Desa Tri Mulya Agung Rt09 Dusun 2, Kecamatan Lalan, Kabupaten Musi Banyuasin, Sumatera Selatan",
    googleMapsUrl: "https://maps.app.goo.gl/buiShXaFoYhzPjUe8",
    // Embed map using precise query matching the wedding location
    embedMapUrl: "https://maps.google.com/maps?q=Desa%20Tri%20Mulya%20Agung%20Rt09%20Dusun%202%20Lalan%20Musi%20Banyuasin&t=&z=14&ie=UTF8&iwloc=&output=embed"
  }
};

export const defaultWishes = [
  {
    id: "wish-1",
    name: "Ahmad Subarjo",
    status: "hadir" as const,
    relation: "Keluarga",
    message: "Selamat menempuh hidup baru Ali dan Nia! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Maaf belum bisa hadir langsung, doa kami menyertai kalian dari Palembang.",
    createdAt: "2026-06-25T10:14:00Z"
  },
  {
    id: "wish-2",
    name: "Siti Rahmawati",
    status: "hadir" as const,
    relation: "Sahabat",
    message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Selamat ya Nia sayang! Lancar lancar sampai hari H yaa!! ❤️",
    createdAt: "2026-06-26T14:30:00Z"
  },
  {
    id: "wish-3",
    name: "Budi Santoso",
    status: "ragu" as const,
    relation: "Teman Kerja",
    message: "Selamat ya Ali! Semoga dilancarkan semua prosesinya. Insya Allah kalau tidak ada halangan saya usahakan hadir ke Lalan.",
    createdAt: "2026-06-27T08:05:00Z"
  }
];

export const loveStories = [
  {
    year: "2023",
    title: "Pertama Bertemu",
    description: "Tuhan mempertemukan kami di sebuah acara silaturahmi keluarga. Awal dari sebuah percakapan hangat yang menuntun kami pada kecocokan visi hidup."
  },
  {
    year: "2024",
    title: "Menjalin Komitmen",
    description: "Setelah saling mengenal karakter masing-masing dan mendapat restu dari kedua belah keluarga, kami sepakat untuk melangkah ke jenjang yang lebih serius."
  },
  {
    year: "2026",
    title: "Pernikahan Suci",
    description: "Kini, kami mengikat janji suci di hadapan Allah SWT. Memulai lembaran baru sebagai suami istri untuk saling menyayangi hingga akhir hayat."
  }
];
