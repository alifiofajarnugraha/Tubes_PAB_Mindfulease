# Panduan Menjalankan MindfulEase

## Prasyarat
- Node.js & npm/yarn/bun
- Expo Go di HP atau Emulator

## Instalasi
Project sudah diinisialisasi dan dependensi sudah diinstal.
Jika perlu menginstal ulang:
```bash
npm install
```

## Menjalankan Aplikasi
```bash
npx expo start
```

## Setup Aset Audio
Agar fitur Audio Meditasi dan Bell berfungsi, Anda perlu menambahkan file audio ke folder:
`src/assets/audio/`

File yang dibutuhkan (sesuai dummy data):
1. `meditation1.mp3`
2. `meditation2.mp3`
3. `meditation3.mp3`
4. `bell.mp3`

(Jika nama file berbeda, sesuaikan di `src/screens/MeditationScreen.js` dan `src/screens/MeditationTimerScreen.js` pada bagian comment/placeholder).

## Fitur Tersedia
- **Meditasi**: List meditasi terpandu.
- **Pernapasan**: Animasi visual untuk latihan napas (4-4-4).
- **Jurnal**: Mencatat, membaca, mengedit, menghapus jurnal harian, dan memilih mood.
- **Mood Tracker**: Mencatat mood dan melihat riwayat.
- **Timer Meditasi**: Timer sederhana dengan durasi pilihan.
- **Afirmasi**: Ditampilkan di Home.

Selamat mencoba!
