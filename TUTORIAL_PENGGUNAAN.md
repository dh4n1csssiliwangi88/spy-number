# 📍 Tutorial Lengkap: Cara Menggunakan Aplikasi Pelacak Lokasi Real-Time

## 🔍 Gambaran Aplikasi
Aplikasi ini adalah sistem pelacakan lokasi real-time yang memungkinkan Anda melacak lokasi pengguna berbasis nomor ponsel dengan fitur peta interaktif dan update otomatis.

## 📋 Persyaratan Sistem
- **Node.js** versi 14 atau lebih baru
- **Browser** modern (Chrome, Firefox, Safari, Edge)
- **Koneksi internet** untuk peta dan real-time updates
- **HTTPS/localhost** untuk fitur geolocation optimal

---

## 🚀 Langkah 1: Instalasi dan Setup

### 1.1 Download/Clone Project
```bash
# Jika dari repository
git clone [url-repository]
cd pelacak-lokasi

# Atau extract file zip
cd folder-pelacak-lokasi
```

### 1.2 Install Dependencies
```bash
# Install semua dependencies
npm install

# Output yang diharapkan:
# added 150 packages in 10s
```

### 1.3 Jalankan Server
```bash
# Mode production
npm start

# Mode development (auto-restart)
npm run dev

# Output yang diharapkan:
# Server berjalan di http://localhost:3000
```

---

## 🌐 Langkah 2: Akses Aplikasi

### 2.1 Buka Browser
- **URL**: `http://localhost:3000`
- **Browser yang direkomendasikan**: Chrome atau Firefox

### 2.2 Izin Lokasi
Saat pertama kali dibuka, browser akan meminta izin:
```
"localhost ingin menggunakan lokasi anda"
```
✅ Klik **"Izinkan"** atau **"Allow"**

---

## 👤 Langkah 3: Registrasi Pengguna

### 3.1 Form Registrasi
Isi form yang muncul:
- **Nomor Ponsel**: Format `08xxxxxxxxxx` atau `+62xxxxxxxxxxx`
- **Nama**: Nama lengkap atau nama panggilan

### 3.2 Contoh Registrasi
```
Nomor Ponsel: 081234567890
Nama: Budi Santoso
```

### 3.3 Verifikasi
- Klik tombol **"Daftar"**
- Lokasi Anda akan muncul di peta sebagai titik biru
- Status akan berubah menjadi **"Online"**

---

## 🎯 Langkah 4: Melacak Pengguna Lain

### 4.1 Menu Lacak
1. Klik tombol **"Lacak Pengguna"** di sidebar
2. Masukkan nomor ponsel target

### 4.2 Format Input
```
Nomor Ponsel Target: 089876543210
```

### 4.3 Hasil Pelacakan
- Jika pengguna aktif: Lokasi muncul di peta sebagai titik merah
- Jika tidak aktif: Pesan "Pengguna tidak ditemukan"
- Update otomatis setiap 5 detik

---

## 🗺️ Langkah 5: Navigasi Peta

### 5.1 Kontrol Peta
- **Zoom In/Out**: Scroll mouse atau tombol +/- 
- **Drag**: Klik dan tahan untuk geser peta
- **My Location**: Klik tombol lokasi di pojok kanan atas

### 5.2 Warna Marker
- **Biru**: Lokasi Anda sendiri
- **Merah**: Lokasi pengguna yang Anda lacak
- **Hijau**: Pengguna lain yang online

### 5.3 Info Lokasi
Klik pada marker untuk melihat:
- Nama pengguna
- Nomor ponsel
- Koordinat lat/long
- Waktu update terakhir

---

## 📱 Langkah 6: Testing Multi-Pengguna

### 6.1 Setup Testing
1. **Tab 1**: Daftar sebagai User A
   ```
   Nomor: 0811111111
   Nama: Alice
   ```

2. **Tab 2**: Daftar sebagai User B
   ```
   Nomor: 0822222222
   Nama: Bob
   ```

3. **Tab 3**: Daftar sebagai User C
   ```
   Nomor: 0833333333
   Nama: Charlie
   ```

### 6.2 Test Scenarios
- **Alice** lacak Bob: Input `0822222222`
- **Bob** lacak Charlie: Input `0833333333`
- **Charlie** lacak Alice: Input `0811111111`

---

## 🔧 Langkah 7: Troubleshooting

### 7.1 Masalah Umum

| Masalah | Solusi |
|---------|---------|
| **Browser tidak bisa akses lokasi** | - Gunakan HTTPS atau localhost<br>- Izinkan akses lokasi di browser settings |
| **Server tidak muncul di localhost:3000** | - Cek port 3000 tidak digunakan aplikasi lain<br>- Jalankan `netstat -ano` untuk cek port |
| **Peta tidak muncul** | - Pastikan koneksi internet aktif<br>- Cek console browser untuk error |
| **Pengguna tidak ditemukan** | - Pastikan nomor ponsel benar<br>- Pastikan pengguna sedang online |

### 7.2 Debug Console
Buka **Developer Tools** (F12) untuk melihat:
- Error messages
- Lokasi koordinat
- Status koneksi WebSocket

---

## 💡 Tips Penggunaan Optimal

### 8.1 Performa Terbaik
- Gunakan **WiFi** untuk akurasi lokasi lebih baik
- **Minimize** browser saat tidak digunakan untuk hemat baterai
- **Refresh** browser jika lokasi tidak update

### 8.2 Keamanan
- Jangan bagikan nomor ponsel Anda ke sembarang orang
- Hanya lacak pengguna yang Anda kenal
- Logout dengan menutup browser/tab

### 8.3 Fitur Tambahan
- **Share Location**: Screenshot peta untuk dibagikan
- **History**: Lokasi tidak tersimpan (real-time only)
- **Multi-device**: Bisa digunakan di HP dan PC bersamaan

---

## 🎬 Demo Cepat (2 Menit)

1. **Jalankan**: `npm start`
2. **Buka**: `http://localhost:3000` di 2 browser
3. **Daftar**: User 1 (081111) dan User 2 (082222)
4. **Lacak**: User 1 lacak User 2 dengan input `082222`
5. **Selesai**: Lihat 2 titik di peta bergerak real-time!

---

## 📞 Dukungan
Jika mengalami masalah:
1. Cek console browser untuk error messages
2. Pastikan semua steps diikuti dengan benar
3. Restart server dengan `Ctrl+C` lalu `npm start`

**Selamat mencoba! 🎉**
