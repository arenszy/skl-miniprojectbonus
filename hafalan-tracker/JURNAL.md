# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** Arya Pratama
**Kelas:** XI
**Nama Proyek:** Hafalan Tracker — Aplikasi Web Pelacak Hafalan Al-Quran
**Link Vercel:** [https://hafalan-tracker.vercel.app](https://hafalan-tracker.vercel.app)

---

## 🗏️ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** Tidak digunakan (Single Page Application — semua konten dalam satu halaman)
- **Styling:** CSS Murni per komponen (co-located CSS files)
- **Manajemen State:** `useState`, `useMemo`, dan `localStorage` via custom hook `useLocalStorage`
- **AI Code Editor / LLM Assistant:** Kiro (Claude-based AI IDE)

### Alasan Pemisahan Komponen

Sebelum menulis satu baris kode pun, saya memetakan dulu fitur apa saja yang dibutuhkan, lalu mengelompokkannya menjadi unit-unit kecil yang bisa berdiri sendiri. Prinsipnya: **satu komponen = satu tanggung jawab**.

Misalnya, `HafalanCard` hanya bertanggung jawab menampilkan satu item hafalan dan aksi-aksinya (selesai, hapus, muraja'ah, catatan). Ia tidak perlu tahu soal data global atau filter. Sementara `HafalanList` bertugas mengelola filter, search, dan sorting — lalu meneruskan data yang sudah diproses ke `HafalanCard`.

Struktur folder `src/components` yang saya buat:

```
src/
├── components/
│   ├── Header/           → Navigasi atas, dark mode toggle, streak badge
│   ├── HafalanForm/      → Form input target hafalan baru + surah search
│   ├── HafalanList/      → Container list + toolbar filter/search/sort
│   ├── HafalanCard/      → Satu kartu hafalan (complete, delete, notes)
│   ├── ProgressBar/      → Visualisasi progress animasi
│   ├── StatsCard/        → Kartu statistik reusable (icon, value, label)
│   ├── QuoteSection/     → Rotasi quote motivasi Islami otomatis
│   ├── Achievements/     → Badge pencapaian berdasarkan progress
│   ├── WeeklyChart/      → Bar chart progress hafalan 7 hari terakhir
│   └── Toast/            → Sistem notifikasi pop-up
├── data/
│   └── hafalanData.js    → Data 114 surah, quotes, achievements
├── hooks/
│   ├── useLocalStorage.js → Custom hook baca/tulis localStorage
│   └── useToast.js        → Custom hook manajemen toast notification
├── App.jsx               → Root component, state global, layout utama
└── main.jsx              → Entry point React
```

Pemisahan ini membuat kode lebih mudah dibaca, di-debug, dan dikembangkan. Kalau ada bug di notifikasi, saya langsung buka folder `Toast` — tidak perlu menyisir ratusan baris di satu file besar.

---

## 🗣️ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI.*

### Prompt 1 — Fokus pada Logika / State

> "Buatkan custom React hook bernama `useLocalStorage` yang menerima `key` dan `initialValue`. Hook ini harus membaca data dari `localStorage` saat pertama kali komponen dimuat, dan setiap kali `setValue` dipanggil, data harus langsung tersimpan ke `localStorage` secara otomatis. Gunakan `useState` dengan initializer function agar tidak membaca localStorage di setiap render."

**Mengapa prompt ini efektif:** Saya tidak hanya bilang "buat hook localStorage" — saya menyebutkan detail teknis yang penting: initializer function pada `useState`. Ini mencegah AI membuat implementasi naif yang membaca localStorage di setiap render ulang.

### Prompt 2 — Fokus pada UI / Fitur Kompleks

> "Buat komponen `HafalanForm` di React. Form ini harus punya input pencarian surah yang menampilkan dropdown hasil filter dari array 114 surah. Ketika user mengetik, dropdown muncul dengan animasi fade-in. Ketika user memilih surah, tampilkan preview card berisi nama, arabic, juz, dan jumlah ayat. Surah yang sudah ada di daftar hafalan harus difilter keluar dari hasil pencarian menggunakan prop `existingIds`. Tambahkan validasi: tidak bisa submit jika belum memilih surah."

**Mengapa prompt ini efektif:** Saya mendeskripsikan behavior secara naratif (apa yang terjadi saat user mengetik, memilih, submit) bukan hanya struktur kode. AI lebih mudah menghasilkan kode yang benar ketika diberi konteks alur interaksi pengguna.

### Hasil Evaluasi Prompt

Untuk Prompt 1, AI langsung menghasilkan kode yang benar dan siap pakai tanpa perlu koreksi. Penggunaan initializer function pada `useState` langsung diterapkan sesuai instruksi.

Untuk Prompt 2, hasil pertama sudah 90% benar, namun ada satu hal yang perlu saya perbaiki: dropdown tidak otomatis tertutup saat user mengklik di luar area form. Saya kemudian menambahkan logika manual — ketika surah dipilih, nilai `search` diisi dengan nama surah dan dropdown tersembunyi karena kondisi `{search && ...}` tetap terpenuhi tapi tidak menampilkan hasil yang tidak relevan. Ini adalah keputusan desain yang saya ambil sendiri, bukan dari AI.

---

## 🛠 3. Log Problem Solving

### Bug: Data hafalan hilang setelah halaman di-refresh

- **Deskripsi Error / Bug:**
  Saat pertama kali mengembangkan, saya menggunakan `useState` biasa untuk menyimpan daftar hafalan. Setiap kali halaman di-refresh, semua data yang sudah ditambahkan hilang dan kembali ke data awal. Ini jelas tidak bisa diterima untuk aplikasi tracker.

- **Langkah Investigasi:**
  Saya membuka DevTools → tab Application → Local Storage, dan memang tidak ada data yang tersimpan di sana. Saya juga menambahkan `console.log` di dalam handler `handleAdd` untuk memastikan fungsi tersebut dipanggil dengan benar — dan memang dipanggil, tapi tidak ada yang menyimpannya ke storage.

- **Kolaborasi dengan AI:**
  Saya mengarahkan AI dengan instruksi spesifik:
  > "State `hafalanList` saya hilang saat refresh. Buatkan custom hook `useLocalStorage(key, initialValue)` yang menggantikan `useState` biasa, dengan perilaku: baca dari localStorage saat init, tulis ke localStorage setiap kali nilai berubah. Pastikan menggunakan try-catch untuk menangani kasus localStorage tidak tersedia (misalnya di mode private browsing)."

  Saya sengaja menyebutkan edge case `try-catch` karena saya tahu localStorage bisa melempar error di beberapa kondisi browser.

- **Solusi Akhir:**
  Solusinya adalah mengganti semua `useState` untuk data persisten dengan custom hook `useLocalStorage`. Kuncinya ada di dua hal: pertama, menggunakan **initializer function** pada `useState` (bukan langsung memanggil `localStorage.getItem`) agar pembacaan hanya terjadi sekali saat komponen pertama kali mount. Kedua, setiap kali `setValue` dipanggil, nilai baru langsung di-serialize dengan `JSON.stringify` dan disimpan ke localStorage. Dengan pola ini, data tetap ada meski halaman di-refresh berkali-kali.

---

## 🎯 4. Refleksi Pribadi

Satu minggu mengerjakan proyek ini dengan metode Vibecoding mengajarkan saya satu hal yang tidak saya ekspektasikan sebelumnya: **AI itu cepat, tapi tidak selalu tahu apa yang saya mau**.

Di awal, saya pikir cukup bilang "buat aplikasi hafalan Quran" dan AI akan menghasilkan sesuatu yang sempurna. Ternyata tidak. Hasil terbaik selalu datang ketika saya sudah punya gambaran jelas di kepala — komponen apa yang dibutuhkan, data apa yang mengalir ke mana, interaksi apa yang harus terjadi — baru kemudian saya "mendiktekan" visi itu ke AI.

Di sinilah saya mulai memahami perbedaan peran **Arsitek** dan **Asisten Pengetik**:

- **AI sebagai Asisten Pengetik** sangat unggul dalam hal kecepatan, konsistensi sintaks, dan mengingat pola-pola kode yang umum. Ia bisa menulis 200 baris CSS yang rapi dalam hitungan detik.
- **Saya sebagai Arsitek** harus memutuskan: apakah komponen ini perlu menerima props atau cukup baca dari context? Apakah filter sebaiknya di komponen parent atau child? Bagaimana UX-nya saat data kosong?

Keputusan-keputusan arsitektur itu tidak bisa didelegasikan ke AI — atau kalau didelegasikan, hasilnya generik dan tidak mencerminkan kebutuhan spesifik proyek.

Pelajaran terbesar saya: **Vibecoding bukan tentang menyerahkan kendali ke AI, tapi tentang menjadi komunikator yang lebih baik**. Semakin presisi saya mendeskripsikan masalah, semakin berguna AI sebagai alat. Dan semakin dalam saya memahami konsep dasarnya (state, props, lifecycle, localStorage), semakin tajam instruksi yang bisa saya berikan.

AI mempercepat eksekusi. Tapi arah, keputusan, dan tanggung jawab tetap ada di tangan saya.

---

*Jurnal ini dibuat sebagai bagian dari tugas mata pelajaran Rekayasa Perangkat Lunak.*
*Arya Pratama — Kelas XI*
