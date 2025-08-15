# Aplikasi Pelacak Lokasi Real-Time

Aplikasi web untuk melacak lokasi berbasis nomor ponsel dengan fitur real-time dan akurat.

## Fitur Utama

- ✅ Pelacakan lokasi real-time menggunakan GPS
- ✅ Identifikasi berbasis nomor ponsel
- ✅ Peta interaktif dengan Leaflet.js
- ✅ Update lokasi otomatis
- ✅ Akurasi lokasi dalam meter
- ✅ Daftar pengguna aktif
- ✅ Antarmuka yang responsive

## Cara Menggunakan

### 1. Instalasi

```bash
# Install dependencies
npm install

# Jalankan aplikasi
npm start
```

### 2. Akses Aplikasi

Buka browser dan akses: `http://localhost:3000`

### 3. Cara Kerja

1. **Registrasi**: Masukkan nomor ponsel dan nama Anda
2. **Bagikan Lokasi**: Izinkan akses lokasi untuk membagikan posisi Anda
3. **Lacak Pengguna**: Masukkan nomor ponsel pengguna lain untuk melacak lokasi mereka
4. **Peta**: Lihat lokasi semua pengguna aktif di peta

## Struktur Proyek

pelacak-lokasi/
├── server.js          # Backend server dengan Socket.IO
├── package.json       # Dependencies
├── public/
│   ├── index.html     # Halaman utama
│   ├── styles.css     # Styling
│   └── app.js         # Frontend logic
└── README.md          # Dokumentasi
```
pelacak-lokasi/
├── server.js          # Backend server dengan Socket.IO
├── package.json       # Dependencies
├── public/
│   ├── index.html     # Halaman utama
│   ├── styles.css     # Styling
│   └── app.js         # Frontend logic
└── README.md          # Dokumentasi
```

## Teknologi yang Digunakan

- **Backend**: Node.js, Express, Socket.IO
- **Frontend**: HTML5, CSS3, JavaScript
- **Peta**: Leaflet.js
- **Real-time**: WebSocket

## Catatan Keamanan

- Aplikasi ini memerlukan persetujuan pengguna untuk membagikan lokasi
- Tidak dapat melacak lokasi tanpa izin pengguna
- Semua data lokasi bersifat real-time dan tidak disimpan permanen

## Demo

Untuk mencoba aplikasi:

1. Jalankan server dengan `npm start`
2. Buka 2 browser/tab berbeda
3. Daftar dengan nomor ponsel berbeda di setiap tab
4. Lacak lokasi satu sama lain

## Troubleshooting

- Pastikan browser mendukung Geolocation API
- Izinkan akses lokasi saat diminta
- Gunakan HTTPS untuk fitur geolocation yang optimal
