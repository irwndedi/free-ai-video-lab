# Free AI Video Lab

Dua film pendek tentang orang yang menunggu kita pulang. Pilih satu proyek, buka kodenya, lalu coba ubah satu hal.

<table>
<tr><td width="38%" align="center"><img src="preview/lampu.jpg" width="180" alt="Ibu dan anak berdiri di teras rumah yang terang"></td><td>
<h3><a href="lampu-teras/">Lampu Teras</a></h3>
Ibu pulang malam. Anaknya menyalakan semua lampu di rumah.
<p>32 detik · 720 × 1280 · Three.js</p>
<a href="lampu-teras/README.txt">Panduan animasi</a> · <a href="lampu-teras/dolls.js">Kode karakter</a> · <a href="lampu-teras/ART.txt">Sumber aset</a>
</td></tr>
<tr><td width="38%" align="center"><img src="preview/kereta.jpg" width="320" alt="Adegan pembuka film Dua Jam Lebih Awal"></td><td>
<h3><a href="dua-jam/">Dua Jam Lebih Awal</a></h3>
Kereta anaknya baru tiba jam enam. Kenapa Bapak sudah di stasiun jam empat?
<p>26 detik · 1920 × 1080 · Python dan FFmpeg</p>
<a href="dua-jam/README.txt">Panduan penyuntingan</a> · <a href="dua-jam/cuts.json">Urutan klip</a> · <a href="dua-jam/footage.json">Kredit Pexels</a>
</td></tr>
</table>

## Mulai dari sini

[Unduh kedua proyek](https://github.com/irwndedi/free-ai-video-lab/archive/refs/heads/main.zip) atau pilih satu ZIP di [Releases](https://github.com/irwndedi/free-ai-video-lab/releases). Ekstrak ke folder baru. Semua perintah di bawah dijalankan dari folder proyek yang berisi `README.txt`.

Suara Bahasa Indonesia sudah disertakan. Kamu bisa menjalankan kedua proyek tanpa akun AI, kunci API Google, atau langganan video. Kamu tetap perlu komputer, koneksi internet untuk mengunduh bahan, dan ruang penyimpanan.

### 1. Lampu Teras

Siapkan Node.js, Python 3, serta FFmpeg dengan libass, libx264 dan AAC. Di dalam folder `lampu-teras`, jalankan:

```sh
npm ci
npx playwright-core install chromium
node render.cjs --test
```

Lihat 20 gambar di folder `proof`. Delapan objek dekorasi bersifat opsional. Untuk melengkapi adegan, simpan berkas dari [ART.txt](lampu-teras/ART.txt) di folder `art` sesuai nama yang tercantum. Tanpa berkas itu, kursi, tanaman dan beberapa detail jalan tidak muncul.

Untuk membuat seluruh film:

```sh
node render.cjs
python3 encode.py
```

Hasilnya `lampu-teras.mp4`. Simpan salinan sebelum menjalankan ulang.

### 2. Dua Jam Lebih Awal

Siapkan Python 3.10 atau lebih baru, curl, FFmpeg dan ffprobe. Di folder `dua-jam`, gunakan lingkungan virtual Python, lalu jalankan:

```sh
python3 -m pip install -r requirements.txt
python3 make.py --test
```

Uji pertama mengunduh satu klip dan membuat `renders/test.jpg`. Untuk membuat `site/dua-jam.mp4`, jalankan:

```sh
python3 make.py
```

Delapan klip membutuhkan sekitar 186 MiB. Skrip memeriksa setiap unduhan. Jika sumber berubah, periksa halaman pembuatnya di [footage.json](dua-jam/footage.json). Klip mentah tidak disertakan. Di Windows, gunakan `py` sebagai pengganti `python3`.

## Coba pakai agen AI

Buka satu folder proyek di [OpenCode](https://opencode.ai/download). Ketik `/models` dan cek model yang berlabel Free. Periksa usulan perubahan sebelum mengizinkan perintah dijalankan.

**Untuk animasi**

> Baca README.txt dan dolls.js. Ubah payung Ibu jadi kuning. Jangan ubah karakter lain, kamera atau suara. Tunjukkan perubahan kodenya dulu. Setelah disetujui, buat 20 gambar uji saja.

**Untuk film stasiun**

> Baca README.txt dan finish.py. Ubah warna angka 04.00 dan 06.00 jadi biru muda. Biarkan teks dialog tetap putih. Pertahankan gerakan angka saat kereta lewat. Tunjukkan perubahan sebelum menjalankannya.

Contoh arahan suara ada di [Lampu Teras](lampu-teras/voices.txt) dan [Dua Jam Lebih Awal](dua-jam/prompts/voices.txt). Kalau dialog berubah, sesuaikan juga waktu kemunculan teksnya.

## Biaya dan kredit

Kedua cerita ini fiksi. DeepSeek dan Big Pickle di OpenCode menulis sebagian kode dan musik. Qwen membantu membuat gerak wajah awal. GPT ikut membuat cerita, karakter, animasi, susunan gambar, dan audio. Google Gemini TTS menghasilkan suara para tokoh.

OpenCode mencatat biaya $0 untuk tugas yang disebutkan di panduan proyek. Biaya produksi keseluruhan tidak terverifikasi. Tidak ada rincian tagihan Google untuk rekaman ini. Kuota gratis dapat berubah.

Periksa [ketentuan Pexels](https://www.pexels.com/license/) dan [Three.js Assets](https://threejsassets.com/license) sebelum menggunakan ulang aset. Lisensi huruf dan Three.js disertakan di folder masing-masing.
