# 🌿 MindfulEase - Aplikasi Kesehatan Mental & Mindfulness

MindfulEase adalah aplikasi mobile berbasis React Native yang dirancang untuk membantu pengguna menjaga kesehatan mental melalui fitur jurnaling, pelacakan suasana hati (mood tracker), meditasi terpandu, dan edukasi mindfulness.

Aplikasi ini dibangun menggunakan arsitektur **Fullstack Javascript**:
- **Frontend**: React Native (Expo)
- **Backend**: Node.js (Express.js)
- **Database**: MySQL

---

## ✨ Fitur Utama

### 1. 📝 Smart Journaling (Terintegrasi API)
- **Tulis & Edit**: Pengguna dapat menulis jurnal harian dengan judul, isi, dan tag mood.
- **Privasi**: Data jurnal disimpan secara aman di database dan hanya dapat diakses oleh pemilik akun (Protected Routes).
- **Riwayat**: Tampilan daftar jurnal yang rapi dengan indikator tanggal dan mood.

### 2. 🎭 Mood Tracker (Terintegrasi API)
- **Check-in Harian**: Pilih emoji yang mewakili perasaan Anda hari ini.
- **Riwayat Mood**: Pantau perubahan emosi Anda dari waktu ke waktu.
- **Personalisasi**: Data mood tersimpan aman di server.

### 3. 🧘 Meditasi & Pernapasan
- **Meditasi Terpandu**: Kumpulan audio meditasi untuk berbagai kebutuhan (Fokus, Tidur, Cemas).
- **Timer Fokus**: Pengatur waktu untuk sesi meditasi mandiri atau kerja fokus.
- **Latihan Pernapasan**: Animasi visual panduan napas 4-7-8 untuk relaksasi instan.

### 4. 📺 Edukasi & Video (YouTube Integration)
- **Video Player**: Menonton video edukasi dan meditasi langsung di dalam aplikasi.
- **YouTube API Support**: Mendukung integrasi Live YouTube Data API v3 (Opsional) atau menggunakan data terkurasi (Fallback).

---

## 🛠️ Instalasi & Cara Menjalankan

### Prasyarat
- Node.js & npm
- XAMPP / MySQL Server
- Aplikasi Expo Go di HP (Android/iOS)

### 1️⃣ Setup Backend (Server & Database)
1.  Pastikan MySQL (XAMPP) sudah berjalan.
2.  Masuk ke folder backend:
    ```bash
    cd backend
    ```
3.  Instal dependensi:
    ```bash
    npm install
    ```
4.  Konfigurasi Koneksi Database:
    - Buka `server.js`.
    - Cek konfigurasi `dbConfig` (default: user `root`, pass kosong).
5.  Jalankan Server:
    ```bash
    npm start
    ```
    > **Catatan**: Server akan otomatis membuat database `mindfulease_db` dan tabel yang diperlukan saat pertama kali dijalankan.

### 2️⃣ Setup Frontend (Aplikasi)
1.  Buka terminal baru dan masuk ke folder frontend:
    ```bash
    cd frontend
    ```
2.  Instal dependensi:
    ```bash
    npm install
    ```
3.  Konfigurasi IP Address:
    - Buka `src/services/api.js`.
    - Ubah `API_URL` sesuai IP Laptop/PC Anda (misal: `http://192.168.1.XX:3000`) agar bisa diakses dari HP.
4.  Jalankan Aplikasi:
    ```bash
    npx expo start
    ```
5.  Scan QR Code yang muncul menggunakan aplikasi **Expo Go**.

---

## ⚙️ Konfigurasi Tambahan

### Mengaktifkan Fitur YouTube Live (Opsional)
Secara default, aplikasi menggunakan data video contoh agar tetap berjalan tanpa kunci API. Untuk mengaktifkan data live:
1.  Dapatkan **API Key** dari [Google Cloud Console](https://console.cloud.google.com/).
2.  Buka `frontend/src/services/youtube.js`.
3.  Tempelkan API Key pada variabel `YOUTUBE_API_KEY`.

---

## 🔒 Keamanan
- **JWT Authentication**: Sistem login menggunakan JSON Web Token dengan masa aktif 7 hari.
- **Protected Endpoints**: Setiap permintaan data sensitif (Jurnal, Mood) divalidasi di server untuk memastikan kepemilikan data.

---

## 📂 Struktur Folder
```
mindfulease/
├── backend/            # Server API & Database Logic
│   └── server.js       # Entry point backend
├── frontend/           # Aplikasi React Native
│   ├── src/
│   │   ├── components/ # Tombol, Card, Input custom
│   │   ├── screens/    # Halaman-halaman aplikasi
│   │   ├── services/   # Logika API & Fetch data
│   │   ├── context/    # State management (Auth/Theme)
│   │   └── assets/     # Gambar & Audio dummy
└── README_APP.md       # Dokumentasi ini
```

---

*Dibuat untuk Tugas Besar Pengembangan Aplikasi Bergerak.*
