# ree Photobooth

[Buka ree Photobooth](https://ree-photobooth.netlify.app/)

Ambil foto dari kamera atau pilih gambar dari perangkat, susun kolase, lalu unduh hasilnya sebagai PNG. Semua pemrosesan foto berlangsung di browser.

![Contoh empat pose untuk kolase ree](dist/assets/kolase.png)

## Cara pakai

1. Pilih satu foto, dua foto bertumpuk, strip tiga foto, atau kolase 2 × 2.
2. Pilih frame bawaan atau klik **Tambah frame sendiri**. Gunakan PNG atau WebP transparan hingga 10 MB. Ukuran yang disarankan adalah 1600 × 1200 piksel.
3. Klik **Aktifkan kamera** dan izinkan kamera, atau pilih **Unggah foto**. Untuk sesi kamera, atur timer dan mulai pemotretan.
4. Klik nomor foto untuk mengganti satu pose atau membalik gambarnya.
5. Klik **Simpan foto** atau **Simpan kolase** untuk mengunduh hasil.

Galeri hanya menampilkan hasil sesi yang sedang berjalan. Unduh foto sebelum memuat ulang halaman. Frame pribadi disimpan di IndexedDB pada browser dan alamat situs yang sama bila penyimpanan tersedia.

## Menjalankan secara lokal

Jalankan perintah berikut dari direktori utama repositori dengan Python 3.

```sh
python -m http.server 8789 --bind 127.0.0.1 --directory dist
```

Buka [localhost:8789](http://localhost:8789/). Untuk akses kamera dari perangkat lain, gunakan situs HTTPS.

## Struktur proyek

- `dist/index.html` memuat antarmuka.
- `dist/app.js` menangani kamera, unggahan, kolase, galeri, dan ekspor.
- `dist/frames.js` menggambar koleksi frame dengan Canvas.
- `dist/style.css` dan `dist/collage.css` mengatur tampilan responsif.
- `dist/assets/` berisi gambar contoh buatan AI, logo, dan font Nunito beserta [lisensinya](dist/assets/OFL.txt).
- `dist/` menyimpan sumber yang dapat diedit. `build.mjs` menggabungkan dan memadatkan aset untuk publikasi.

## Publikasi

Jalankan `npm ci` dan `npm run build` dari direktori utama. Netlify memakai pengaturan di `netlify.toml` untuk menyajikan hanya isi `publish/`. JavaScript dipadatkan dengan nama variabel yang dipersingkat tanpa source map. Semua berkas yang dikirim ke browser tetap dapat diperiksa, jadi jangan memasukkan rahasia ke dalam kode aplikasi.
