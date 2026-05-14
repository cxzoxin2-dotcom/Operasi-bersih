# Operasi Bersih

Game detective puzzle mystery berbasis web yang dibuat dari GDD `Operasi Bersih`.

## Isi Game

- 3 kasus fiktif bertema anti-korupsi.
- Alur per kasus: briefing, pengumpulan bukti, papan investigasi, analisis dokumen, interogasi, dan dakwaan.
- Lokasi hidden-object dengan aset SVG orisinal.
- Sistem kredibilitas berkas untuk memberi tekanan saat pemain salah menyusun bukti.
- Save progress otomatis di browser.

## Cara Membuka

Buka `index.html` langsung di browser, atau jalankan server lokal dari folder ini lalu buka:

```text
http://127.0.0.1:8766/index.html
```

Untuk reset progress saat pengujian, buka:

```text
http://127.0.0.1:8766/index.html?fresh=1
```

## File Utama

- `index.html` - kerangka halaman.
- `styles.css` - tampilan dan responsivitas.
- `app.js` - data kasus, logika game, save progress, dan interaksi.
- `assets/` - ilustrasi lokasi investigasi.
