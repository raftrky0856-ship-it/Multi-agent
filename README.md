# 叠号（Multi-Agent Account Manager）— Pengelola Akun Multi-Agen AI

[![LINUX DO](https://img.shields.io/badge/Community-LINUX%20DO-0064e0?style=flat-square)](https://linux.do/)

## Bergabung ke Grup Diskusi AI 「叠号」

<p>
  <img src="public/community-qr.jpg" alt="Kode QR Grup QQ 叠号" width="220" />
  <img src="public/community-wechat-qr.jpg" alt="Kode QR Grup WeChat 叠号" width="220" />
</p>

> Umpan balik masalah · Permintaan adaptasi platform AI baru · Diskusi cara bermain multi-akun｜Nomor grup QQ **`1134249277`** · Masuk dengan memindai kode WeChat · [Grup Diskusi Telegram](https://t.me/+MvesIGdQFGxiODk9)

Alat isolasi multi-akun dan pengalihan cepat untuk asisten AI lintas platform (macOS / Windows / Android / iOS) yang dibangun dengan Tauri 2. Setelah diinstal, nama aplikasinya adalah **叠号**。

## Layanan yang Didukung & Fitur Utama

| Layanan | Status | Keterangan |
| --- | --- | --- |
| **Muse · Meta** | Sudah diaktifkan | Isolasi sesi mandiri, saluran protokol asli Noise/Protobuf (termasuk pengiriman balik media kaya), pengenalan email, rincian kuota dan sinkronisasi kuota tambahan, pratinjau Space |
| **Hark** | Sudah diaktifkan | Isolasi sesi mandiri, pengiriman dan penerimaan protokol asli serta login PKCE lewat browser sistem tanpa tempel manual, pengenalan email, sinkronisasi kuota batas ganda harian/bulanan |
| **Cue（`cue.im`）** | Sudah diaktifkan | Obrolan tunggal dan grup lewat protokol streaming RPC + Socket.IO asli, login Google OAuth lewat browser sistem tanpa tempel manual, sinkronisasi kuota poin harian/tambahan |
| **API Eksternal / CLI Agent** | Tersedia untuk obrolan tunggal/grup | API yang kompatibel dengan OpenAI didukung penuh di semua platform untuk obrolan tunggal dan grup; alat CLI lokal mendukung obrolan tunggal dan grup campuran di desktop |

- **Isolasi multi-akun tingkat asli**：macOS dan iOS (iOS 17+) menggunakan `WKWebsiteDataStore` UUID yang terpisah, Windows menggunakan `UserDataFolder` WebView2 yang terpisah, Android menggunakan WebView `MULTI_PROFILE` yang terpisah.
- **Obrolan tunggal ringan asli & saluran langsung protokol (semua platform)**：
  - **Muse**：Obrolan langsung dan pengiriman balik multimedia lewat protokol WebSocket terenkripsi `Noise_XX_25519_AESGCM_SHA256` + Protobuf berbasis GraphQL gateway. Jika dibatasi atau terjadi kelainan, otomatis kembali ke WebView.
  - **Hark**：Pengiriman dan penerimaan asli serta pengambilan lampiran berbasis `/api/conversations/main`, `/api/sync/poll`, dan `/api/messages/send`; mendukung pemanggilan browser default sistem untuk menyelesaikan otorisasi otomatis Hark PKCE + Loopback OAuth dan langsung menulis Cookie subdomain (`.hark.com`), tanpa perlu menyalin-tempel Cookie secara manual.
  - **Cue（`cue.im`）**：Obrolan tunggal dan grup asli, sinkronisasi kuota poin, serta akses cepat Token / Cookie berbasis RPC `UserService` / `SessionService` dan saluran streaming Socket.IO, serta mendukung Google OAuth lewat browser default sistem / `ASWebAuthenticationSession`.
  - **Kartu obrolan ringan (alih sekali ketuk Hark / Muse)**：Dukung mengaktifkan obrolan ringan asli lewat ikon ⚡ di baris akun atau di "Pengaturan Akun" (obrolan langsung, persetujuan otomatis dan kartu otorisasi interaktif, lompatan tautan eksternal Markdown, ekspor percakapan dan pencarian teks lengkap), sehingga membebaskan memori WebView di sisi kanan/latar belakang; jika menemui operasi halaman web yang rumit, bisa kembali ke sisi web dengan sekali ketuk.
- **Tata letak gaya WeChat / QQ untuk perangkat seluler (iOS / Android)**：
  - Bagian bawah menyediakan navigasi tiga kolom **"Pesan", "Kontak", dan "Saya"**, mendukung menu cepat `+` di sudut kanan atas; "Kontak" memakai grup lipat gaya QQ (grup saya / anggota Muse / Hark / Cue / API·CLI) dan pencarian instan; obrolan tunggal dan grup memakai tata letak imersif layar penuh, avatar simetris kiri-kanan, serta pembagian waktu terpusat 5 menit/lintas hari; sinkronisasi global, pengaturan, tema, pengelolaan kumpulan proxy, dan pemeriksaan pembaruan semuanya dikumpulkan di halaman **"Saya"**.
- **Kolaborasi grup multi-akun (semua platform)**：
  - Desktop mendukung campuran anggota web dan protokol, sedangkan perangkat seluler (iOS / Android) ikut serta dalam grup lewat koneksi langsung protokol asli dan OpenAI API; mendukung `@Anggota(Saluran)` untuk menghilangkan kerancuan akun bernama sama di saluran berbeda, serta mendukung tampilan dan unduhan langsung lampiran multimedia saluran protokol.
  - Mendukung tiga mode kolaborasi **diskusi paralel**, **aliran peninjauan**, dan **estafet A2A**, serta mendukung perutean penyebutan `@Anggota`, `@Saluran`, dan `@Semua`; saat memilih nomor otomatis berdasarkan saluran, sistem akan memilih secara cerdas berdasarkan sisa kuota dan mendukung pendinginan otomatis lalu beralih jika gagal.
  - Mendukung kemampuan orkestrasi lanjutan seperti **konteks bersama & Skills**, **pengaturan peran anggota**, **merangkum kesimpulan putaran ini**, **membuat topik baru**, dan **penimpaan kustom adaptor pemilih situs**; WebView2 di Windows mendukung seret-dan-letakkan file serta pengambilalihan unduhan.
- **Sinkronisasi terenkripsi ujung-ke-ujung multi-perangkat (empat platform saling terhubung)**：
  - **Transfer langsung LAN lewat pindai kode**：Otomatis memfilter proxy TUN / kartu jaringan virtual dan mengenali IP LAN fisik yang sebenarnya, memakai enkripsi ujung-ke-ujung `AES-256-GCM`, dan otomatis ditutup setelah 3 menit atau maksimal 3 kali penarikan; iOS / Android mendukung pindai dengan kamera asli untuk menarik dan menggabungkan dalam sekali ketuk, tanpa perlu menyalin manual.
  - **Saluran relay terenkripsi zero-knowledge Cloudflare opsional (bawaan nonaktif)**：Saat lintas jaringan atau proxy membuat koneksi langsung LAN tidak nyaman, bisa diaktifkan secara manual (bawaan terhubung ke `https://sync.ldjx7.qzz.io`, atau bisa membangun sendiri lewat [`relay-worker/`](relay-worker)); setiap transfer menghasilkan kunci sekali pakai 256-bit secara acak di perangkat lokal dan hanya ada di kode QR/string sinkronisasi, tidak mengumpulkan data pengguna, server hanya menyimpan sementara ciphertext dan tidak bisa mendekripsinya, lalu langsung dihapus setelah 3 menit atau setelah penarikan selesai.
  - **Sinkronisasi cloud terenkripsi ujung-ke-ujung WebDAV**：Mendukung layanan WebDAV standar seperti Jianguoyun, Nextcloud, AList / OpenList, NAS, dan lainnya (HTTPS wajib untuk jaringan publik, HTTP didukung untuk LAN/intranet); data dienkripsi ujung-ke-ujung dengan `AES-256-GCM` di perangkat lokal sebelum diunggah, kata sandi enkripsi tidak disimpan dan tidak diunggah, serta mendukung pengujian koneksi dan penarikan gabungan bertahap.
  - **File cadangan terenkripsi `.maam`**：Mendukung ekspor dan impor konfigurasi akun, proxy, zona waktu, grup obrolan, serta status login Cookie wadah isolasi; saat disimpan di disk, penggabungan dilakukan secara bertahap hanya-tambah (tidak menghapus), sehingga data lokal yang sudah ada tetap terjaga.
- **Login lewat impor Cookie & pengenalan email (semua platform)**：
  - Di jendela popup "Tambah Akun" atau "Pengaturan Akun", tempel **array JSON**, **Netscape `cookies.txt`**, atau **header permintaan HTTP `Cookie:`** untuk mengimpor wadah isolasi mandiri milik akun tersebut (didukung macOS / Windows / Android / iOS).
  - Impor saat pembuatan akan memverifikasi dan menulis Cookie sebelum halaman dibuka, sehingga langsung masuk dalam keadaan sudah login.
  - Email asli diekstrak secara otomatis dari Cookie, data halaman, dan Pusat Akun Meta (`accountscenter.meta.com`); jika Cookie yang diimpor tidak menyertakan kredensial `.meta.com` dan email tidak dapat dibaca, akun akan ditandai sebagai "Akun Sudah Login" dan menampilkan tombol cepat **"Email belum didapatkan · Ganti nama manual"** di bawahnya.
- **Tetap hidup anti-pembatasan pada proxy yang sama & pengendalian frekuensi pemeriksaan (dapat dikonfigurasi di desktop)**：
  - Mendukung pengaktifan "Hanya akun aktif yang tetap hidup pada proxy yang sama" di **Pengaturan** (bawaan aktif): akun satu platform yang tidak memakai proxy mandiri atau memakai proxy yang sama hanya mempertahankan jendela yang sedang aktif, dan jendela lama otomatis dilepas saat berpindah akun; mematikannya akan memulihkan pemanasan latar belakang penuh untuk semua akun.
  - Mendukung pengaturan kustom "Interval tetap hidup senyap latar belakang / pemeriksaan kuota" (bawaan 15 menit, mendukung `0–120` menit; isi `0` berarti hanya refresh manual); saat me-refresh manual beberapa akun proxy mandiri, permintaan otomatis diberi jeda 1,2 detik agar tidak bersamaan.
- **Persetujuan otomatis izin alat (semua platform)**：
  - Setelah mengaktifkan "Setujui otomatis permintaan izin" di **Pengaturan** di kiri bawah desktop atau di **Saya → Pengaturan Aplikasi** di perangkat seluler, akun web yang tetap hidup di desktop maupun saluran protokol Muse / Hark (termasuk obrolan tunggal dan grup) akan otomatis mengenali permintaan otorisasi, mengutamakan izin baca-tulis yang aman, dan secara ketat memblokir operasi berisiko tinggi seperti hapus, batalkan pendaftaran, keluar, pembayaran, dan ganti kata sandi.
- **Pemeriksaan status login & pemulihan saat status tidak normal**：
  - Secara aktif maupun pasif memeriksa keabsahan status login, dan otomatis membersihkan sesi yang sudah tidak berlaku saat koneksi putus; mengenali halaman error atau halaman terbatas lalu menandainya merah sebagai "Status Tidak Normal" beserta tombol sekali ketuk **Bersihkan dan Login Ulang**, dan grup obrolan beserta pemilihan nomor otomatis akan melewati akun yang bermasalah.
- **Pengalihan akun cepat, tray, proxy & mode gelap**：
  - Mendukung pintasan pengalihan akun `⌘1~9` / `Ctrl+1~9` serta `⌘↑`/`⌘↓`/`⌘[`/`⌘]`, pintasan global untuk memunculkan/menyembunyikan, meminimalkan ke tray sistem saat ditutup, dan mengikuti sistem untuk beralih ke mode gelap.
  - Mendukung proxy HTTP CONNECT / SOCKS5 mandiri untuk setiap akun (termasuk tanpa autentikasi dan dengan autentikasi nama pengguna-kata sandi) serta **kumpulan proxy router lintas saluran** (mendukung template sesi lengket `{account}`, pengembangan rentang port, pengujian latensi massal, indikator ikon status, dan pengalihan otomatis saat gangguan), didukung macOS / Windows / iOS, menampilkan sisa masa berlaku Cookie autentikasi, menyalin Cookie akun saat ini dengan sekali klik, serta mendukung pembaruan menimpa dengan pemeriksaan `SHA-256` dari GitHub Releases di dalam klien.

---

## Panduan Penggunaan Fitur Utama

### 1. Kolaborasi Grup Multi-Akun

1. Di desktop, klik **"Grup Obrolan" → "+ Buat Grup Obrolan"** di bilah sisi kiri (di perangkat seluler, mulai dari **"Kontak → Grup Saya +"** atau menu `+` di atas), centang anggota yang ikut serta atau tambahkan model eksternal lewat **"API/CLI"**.
2. Di bilah alat atas, Anda bisa mengatur **konteks bersama & Skills**, mengedit peran anggota, **merangkum kesimpulan putaran ini**, memulai **topik baru**, atau mengonfigurasi **adaptor situs**.
3. Di bawah kotak masukan, pilih mode **Paralel / Aliran Peninjauan / Estafet A2A**, ketik pesan, lalu gunakan `@Anggota`, `@Saluran`, atau `Semua Anggota` untuk memulai pertanyaan kolaboratif.

### 2. Login Lewat Impor Cookie (Solusi untuk Google OAuth yang Tidak Bisa Login di Dalam Aplikasi)

1. **Perbedaan dua cara impor Cookie (Muse · Meta)**：
   - **Hanya mengimpor Cookie `muse.ai`** (misalnya menyalin header permintaan `Cookie:` atau hanya mengekspor domain tunggal `muse.ai`): Anda **bisa login dan memakai obrolan Muse, Space, dan sinkronisasi kuota secara normal**; tetapi karena halaman `muse.ai` itu sendiri tidak mengembalikan email dan tidak memiliki kredensial `.meta.com`, **email tidak bisa dikenali secara otomatis** (saat mengeklik "Akun Meta" di Pengaturan Muse, statusnya juga akan tampak belum login). Dalam kondisi ini akun akan tampil sebagai "Akun Sudah Login", dan Anda bisa mengisi nama tampilan saat menambahkan akun, atau mengeklik tombol **"Ganti Nama Manual"** di bawah kartu untuk menamainya sendiri.
   - **Mengimpor Cookie `muse.ai` + `meta.com` sekaligus (disarankan)**：Selain bisa memakai Muse secara normal, aplikasi juga akan **otomatis mengenali dan memperbarui email asli dari Pusat Akun Meta (`accountscenter.meta.com`)**, dan saat membuka "Akun Meta" statusnya akan tetap login.
2. **Cara mengekspor Cookie multi-domain**：Disarankan memakai ekstensi Chrome **Get cookies.txt LOCALLY**, lalu klik **Export All Cookies** (atau di halaman `muse.ai` dan `accountscenter.meta.com` masing-masing klik **Copy** di sudut kanan atas, lalu gabungkan hasilnya dari atas ke bawah) untuk mendapatkan Netscape `cookies.txt` atau array JSON, kemudian tempel langsung; aplikasi akan memfilter otomatis dan hanya mengimpor Cookie untuk domain yang diizinkan layanan saat ini (`.muse.ai`, `.meta.com`, dan sebagainya), jadi tidak perlu khawatir Cookie situs lain ikut terbawa.
3. **Pintu masuk operasi impor**：Klik **"+ Tambah"** di sudut kanan atas bilah layanan, tempel di kolom **"Impor Cookie (opsional)"**, lalu klik **"Buat dan Buka"** untuk langsung masuk dalam keadaan sudah login; Anda juga bisa menempel di **"Pengaturan Akun (ikon edit)"** pada akun yang sudah ada, lalu klik **"Impor Cookie"** untuk menimpa dan memperbarui.

### 3. Sinkronisasi Terenkripsi Multi-Perangkat (Desktop ↔ iOS / Android)

1. **Transfer langsung LAN lewat pindai kode (bawaan)**：
   - Di sisi pengirim, klik **"Sinkron"** di desktop atau **"Saya → Sinkronisasi Terenkripsi Multi-Perangkat"** di perangkat seluler, lalu klik **"Mulai Berbagi"** — aplikasi akan melewati proxy TUN/kartu jaringan virtual di perangkat ini dan otomatis memilih IP LAN fisik yang sebenarnya, lalu menghasilkan kode QR berisi kata sandi (otomatis ditutup setelah 3 menit atau maksimal 3 kali penarikan).
   - Di iOS / Android yang berada di LAN yang sama, klik **"Pindai untuk Sinkron Langsung"** untuk menyelesaikan pengenalan, penarikan, dekripsi, dan penggabungan bertahap (setelah sinkronisasi, status akun Cue dan akun protokol ringan akan diverifikasi otomatis); desktop juga bisa langsung menempel string sinkronisasi `maam-sync://...` untuk menarik.
2. **Saluran relay terenkripsi situs resmi / Cloudflare (bawaan nonaktif, aktifkan sesuai kebutuhan)**：
   - Saat lintas jaringan atau proxy membuat koneksi langsung LAN tidak memungkinkan, di sisi pengirim centang manual **"Aktifkan saluran relay terenkripsi situs resmi / Cloudflare"** (saluran bawaan `https://sync.ldjx7.qzz.io`, atau bisa mengisi alamat Worker buatan sendiri).
   - Setiap sinkronisasi menghasilkan kunci sekali pakai 256-bit secara acak di perangkat lokal untuk enkripsi ujung-ke-ujung `AES-256-GCM`; kunci hanya ada di fragmen `#` pada kode QR/string sinkronisasi dan tidak pernah diunggah ke server; server relay tidak mengumpulkan data pengguna dan tidak bisa mendekripsi ciphertext, dan akan menghapusnya sepenuhnya setelah masa berlaku habis (3 menit) atau batas penarikan tercapai.
   - Jika perlu membangun layanan relay sendiri, jalankan `npx wrangler deploy` di direktori `relay-worker/` untuk men-deploy instans Cloudflare Workers + Durable Objects.
3. **Sinkronisasi Cloud WebDAV**：
   - Beralih ke tab **"Sinkronisasi Cloud WebDAV"**, isi alamat WebDAV (misalnya untuk Jianguoyun, disarankan menentukan subdirektori `https://dav.jianguoyun.com/dav/diehao/`), nama pengguna, dan kata sandi aplikasi. Anda bisa mengeklik **"Uji Koneksi"** terlebih dahulu untuk memeriksa direktori dan izin.
   - Masukkan kata sandi enkripsi ujung-ke-ujung minimal 4 karakter (harus sama di kedua ujung, tidak disimpan secara lokal dan tidak diunggah), klik **"Unggah Terenkripsi ke WebDAV"** untuk mencadangkan ciphertext, atau di perangkat tujuan klik **"Tarik dan Gabungkan dari WebDAV"** untuk menyelesaikan sinkronisasi bertahap.
4. **File cadangan terenkripsi `.maam`**：
   - Beralih ke tab **"File Cadangan Terenkripsi"**, atur kata sandi untuk mengekspor/mengimpor paket terenkripsi `.maam`. Saat digabungkan, data ditulis bertahap berdasarkan akun, grup obrolan, dan Agent eksternal, tanpa menghapus data yang sudah ada di sisi penerima.

### 4. Pengaturan Tetap Hidup Proxy yang Sama & Frekuensi (Desktop)

1. Klik **"Pengaturan"** di kiri bawah, lalu konfigurasikan sesuai kebutuhan **"Hanya akun aktif yang tetap hidup pada proxy yang sama (mencegah pembatasan multi-akun di satu IP)"** (bawaan aktif) dan **"Interval tetap hidup senyap latar belakang / pemeriksaan kuota (menit)"** (bawaan 15 menit, mendukung `5 / 15 / 30 / hanya manual(0)`).
2. Ketika beberapa akun Muse memakai proxy yang sama atau semuanya memakai proxy default sistem, membiarkan pengaturan bawaan aktif dapat mencegah permintaan bersamaan dari banyak instans memicu pembatasan frekuensi IP; jika setiap akun sudah dikonfigurasi dengan proxy keluar yang terpisah, matikan sakelar isolasi ini untuk memulihkan pemanasan latar belakang penuh.
3. Di iOS / Android, setiap kali perangkat seluler hanya membuka satu sesi akun yang sedang aktif, dan sesi ditutup saat kembali — tidak ada tetap hidup latar belakang maupun polling terjadwal, jadi tidak perlu konfigurasi tambahan.

### 5. Mengonfigurasi Proxy Terpisah untuk Setiap Akun (Kumpulan Proxy / Resin / Clash Verge)

#### Cara Satu: Kumpulan Proxy "Router" Bawaan (disarankan, mendukung pengikatan banyak-ke-banyak dan rute lengket)

1. Di bagian atas daftar layanan terkait, klik **"Kumpulan Proxy" → "+ Buat Kumpulan Baru"**, lalu isi daftar node (mendukung satu baris per node, pengembangan rentang port, dan template sesi lengket `{account}`):

   ```text
   http://{account}:TOKEN@127.0.0.1:2260
   http://127.0.0.1:17891-17895
   socks5://user:pass@1.2.3.4:1080
   ```

2. Klik **"Uji Semua"** untuk menguji latensi semua node secara massal, centang akun yang perlu diikat (mendukung penerapan otomatis zona waktu bawaan yang terhubung), lalu simpan.
3. 叠号 akan memprioritaskan penetapan node keluar tetap (rute lengket) untuk akun dalam kumpulan yang sama, dan otomatis melakukan failover saat node bermasalah; ikon kartu akun akan menunjukkan status proxy secara langsung — online/offline/belum dikonfigurasi. Dikombinasikan dengan format gateway kumpulan proxy [Resin](https://github.com/Resinat/Resin) `http://{account}:TOKEN@host:port`, Anda tidak perlu lagi memelihara skrip kebijakan multi-port secara manual.

#### Cara Dua: Mengikat Satu Akun ke Multi-Port Clash Verge (Windows / macOS)

1. **Menambahkan skrip ekstensi global**：Buka **Clash Verge**, masuk ke halaman **"Langganan"** di sebelah kiri, temukan **"Skrip Ekstensi Global"**, klik kanan lalu pilih **"Edit File"**, dan tulis skrip berikut:

   <p align="center">
     <img src="docs/screenshots/clash-verge-script.jpg" alt="Edit file skrip ekstensi global Clash Verge dengan klik kanan" width="76%" />
   </p>

   ```js
   function main(config) {
     const count = 5;          // 代理数量可自行更改
     const startPort = 17891;  // 起始端口号可自行更改
     const allNames = (config.proxies || []).map(p => p.name);

     const accGroups = [];
     const accListeners = [];
     for (let i = 1; i <= count; i++) {
       const name = `账号${i}出口`;
       accGroups.push({ name, type: "select", proxies: [...allNames] });
       accListeners.push({
         name: `acc${i}`,
         type: "http",
         port: startPort + i - 1,
         listen: "127.0.0.1",
         proxy: name,
       });
     }

     config["proxy-groups"] = [...accGroups, ...(config["proxy-groups"] || [])];
     config.listeners = [...(config.listeners || []), ...accListeners];
     return config;
   }
   ```

2. **Memilih node untuk setiap grup keluar**：Setelah menyimpan dan mengaktifkan skrip, di halaman **"Proxy"** di sebelah kiri Clash Verge akan muncul grup kebijakan seperti `账号1出口`, `账号2出口`, dan seterusnya — pilih node yang berbeda untuk masing-masing grup.

   <p align="center">
     <img src="docs/screenshots/clash-verge-groups.jpg" alt="Memilih node yang berbeda untuk setiap grup kebijakan akun di Clash Verge" width="76%" />
   </p>
3. **Mengikat port dan menguji di 叠号**：Buka **"Pengaturan Akun"** untuk akun terkait di 叠号, lalu di kolom **"Proxy HTTP CONNECT"** isi alamat proxy lokal yang sesuai (misalnya `http://127.0.0.1:17891` sampai `http://127.0.0.1:17895`, setiap port mewakili satu node keluar), klik **"Uji Koneksi"** — jika menampilkan sukses, berarti sudah berhasil; Anda juga bisa menambahkan **"Zona Waktu Kustom"** di bawahnya sesuai kebutuhan.

> **Catatan tambahan per platform**：Android belum mendukung konfigurasi proxy terpisah untuk setiap akun karena keterbatasan mekanisme sistem; di macOS / iOS, Shadowrocket tidak bisa melakukan pemisahan berdasarkan port, jadi beralihlah ke klien sejenis Clash yang mendukung banyak inbound `listeners` — logika konfigurasinya pada dasarnya sama.

<p align="center">
  <img src="docs/screenshots/proxy-muse1.jpg" alt="Konfigurasi proxy mandiri Muse1" width="240" />
  <img src="docs/screenshots/proxy-muse2.jpg" alt="Konfigurasi proxy mandiri Muse2" width="240" />
  <img src="docs/screenshots/proxy-muse3.jpg" alt="Konfigurasi proxy mandiri Muse3" width="240" />
</p>

---

## Pratinjau Antarmuka

### Fitur Utama (Desktop)

<p align="center">
  <img src="docs/screenshots/desktop-group-chat.png" alt="Kolaborasi grup multi-akun (estafet A2A dan Agent eksternal)" width="32%" />
  <img src="docs/screenshots/desktop-cookie-import.png" alt="Menambahkan akun baru dengan impor Cookie langsung" width="32%" />
  <img src="docs/screenshots/desktop-auto-approve-settings.png" alt="Pengaturan desktop dan persetujuan otomatis izin alat" width="32%" />
</p>

### macOS

<p align="center">
  <img src="docs/screenshots/macos-muse.png" alt="Pengelolaan multi-akun Muse dan sinkronisasi kuota di macOS" width="49%" />
  <img src="docs/screenshots/macos-hark.png" alt="Akun Hark dan kuota batas ganda di macOS" width="49%" />
</p>

### Windows

<p align="center">
  <img src="docs/screenshots/windows-muse.png" alt="Pengelolaan multi-akun Muse dan sinkronisasi kuota di Windows" width="49%" />
  <img src="docs/screenshots/windows-hark.png" alt="Akun Hark dan kuota batas ganda di Windows" width="49%" />
</p>

### Android

<p align="center">
  <img src="docs/screenshots/android-muse-accounts.png" alt="Multi-akun dan kuota Muse di Android" width="210" />
  <img src="docs/screenshots/android-hark-accounts.png" alt="Akun Hark dan kuota batas ganda di Android" width="210" />
  <img src="docs/screenshots/android-muse-chat.png" alt="Antarmuka isolasi sesi mandiri di Android" width="210" />
  <img src="docs/screenshots/android-update-modal.png" alt="Pemeriksaan pembaruan di dalam aplikasi Android" width="210" />
</p>

---

## Unduh & Instalasi

Kunjungi [GitHub Releases](https://github.com/ldjx7/multi-agent-account-manager/releases) untuk mengunduh paket instalasi sesuai platform:

| Platform | File Unduhan | Arsitektur / Persyaratan Sistem |
| --- | --- | --- |
| macOS | `account-manager-macos-universal.dmg` | Apple Silicon & Intel (macOS 14.0+) |
| Windows | `account-manager-windows-x64-setup.exe` | x64 (Windows 10 / 11) |
| Android | `account-manager-android-universal-release.apk` | ABI universal (Android 7.0+) |
| iOS | `account-manager-ios-unsigned.ipa` | Paket instalasi arm64 tanpa tanda tangan (iOS 17.0+, perlu ditandatangani sendiri) |

> `account-manager-macos-universal.app.tar.gz` hanya dipakai untuk pembaruan otomatis di dalam aplikasi macOS; untuk instalasi pertama, unduh file `.dmg`.

### Catatan Instalasi macOS

1. **Seret ke folder Aplikasi**：Setelah membuka `account-manager-macos-universal.dmg`, pastikan menyeret `叠号.app` ke folder `/Applications` (Aplikasi) sebelum menjalankannya. Jangan menjalankannya langsung dari dalam image DMG yang ter-mount, karena aplikasi tidak bisa menulis dan mengganti dirinya sendiri — pembaruan otomatis di dalam aplikasi akan berubah menjadi perintah untuk membuka folder hasil ekstrak dan mengganti secara manual.
2. **Peringatan "叠号 rusak, tidak bisa dibuka" atau "Tidak dapat memverifikasi pengembang"**：
   - Karena aplikasi belum ditandatangani dan dinotarisasi dengan sertifikat pengembang Apple berbayar, Gatekeeper macOS akan menambahkan atribut karantina `com.apple.quarantine` ke aplikasi yang diunduh lewat browser, sehingga memicu peringatan "rusak" tersebut.
   - **Cara satu (disarankan, hapus atribut karantina lewat terminal)**：

     ```bash
     xattr -rd com.apple.quarantine /Applications/叠号.app
     ```

     Jika muncul peringatan izin tidak cukup, gunakan:

     ```bash
     sudo xattr -rd com.apple.quarantine /Applications/叠号.app
     ```

   - **Cara dua (izinkan lewat Pengaturan Sistem)**：Klik "Batalkan" sekali, lalu buka "Pengaturan Sistem → Privasi & Keamanan", temukan peringatan yang dicegat di bagian bawah halaman, lalu klik "Tetap Buka".
   - Jika membuka `.dmg` secara langsung juga memunculkan peringatan, jalankan perintah berikut di terminal terhadap file `.dmg` terlebih dahulu: `xattr -d com.apple.quarantine ~/Downloads/account-manager-macos-universal.dmg`.
3. **Penyimpanan data**：Konfigurasi akun disimpan di `~/Library/Application Support/com.ldjx.accountmanager/`, sedangkan status login web disimpan di `WKWebsiteDataStore` sistem. Instalasi menimpa atau pembaruan di dalam aplikasi tidak akan menghapus akun yang sudah login.

### Catatan Instalasi Windows

1. **Pemblokiran SmartScreen ("Windows telah melindungi PC Anda")**：
   - Karena paket instalasi belum ditandatangani dengan sertifikat penandatanganan kode EV/OV berbayar, saat pertama kali menjalankan `account-manager-windows-x64-setup.exe`, Microsoft Defender SmartScreen dapat menampilkan jendela pemblokiran.
   - Klik **"Info selengkapnya"** di jendela tersebut, lalu klik **"Tetap jalankan"** untuk menginstal seperti biasa.
2. **Salah deteksi antivirus & verifikasi**：
   - Jika perangkat lunak antivirus salah memblokirnya, Anda bisa memeriksa hash resmi `platforms.windows.sha256` di `latest.json` pada halaman Release, lalu membandingkannya dengan paket instalasi lokal sebelum mengizinkannya:

     ```powershell
     Get-FileHash .\account-manager-windows-x64-setup.exe -Algorithm SHA256
     ```

3. **Dependensi runtime WebView2**：
   - Bergantung pada Microsoft Edge WebView2 Runtime yang sudah terpasang di sistem. Windows 11 sudah menyertakannya secara bawaan; untuk sebagian Windows 10 versi ramping atau versi lama, jika pertama kali dibuka tampil kosong atau tidak bisa berjalan, kunjungi [halaman unduhan resmi Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) untuk memasang "Penginstal mandiri evergreen (x64)".
4. **Izin instalasi & penyimpanan data**：
   - Jika diinstal ke direktori yang dilindungi sistem, diperlukan otorisasi UAC. Konfigurasi akun dan direktori data WebView2 mandiri tiap akun disimpan di `%APPDATA%\com.ldjx.accountmanager\`; instalasi menimpa atau pembaruan di dalam aplikasi tidak akan menghapus status login yang sudah ada.

### Catatan Instalasi Android

1. **Izinkan instalasi aplikasi dari sumber tidak dikenal**：Saat pertama kali memasang `.apk` maupun saat memakai pembaruan di dalam aplikasi, sistem akan meminta Anda memberikan izin "Izinkan instalasi aplikasi dari sumber tidak dikenal". Setelah diizinkan, kembali dan penginstal sistem akan langsung menjalankan pembaruan menimpa.
2. **Persyaratan kernel WebView**：Isolasi multi-akun bergantung pada kemampuan `MULTI_PROFILE` dari Android System WebView; jika muncul peringatan tidak didukung, perbarui Android System WebView (atau Chrome) lewat toko aplikasi atau pembaruan sistem.
3. **Penjelasan konsistensi tanda tangan**：Semua APK Release ditandatangani dengan kunci rilis tetap yang sama, sehingga bisa langsung ditimpa untuk upgrade dan status login multi-akun tetap terjaga sepenuhnya.

### Catatan Instalasi iOS

1. **Instalasi dengan tanda tangan sendiri**：`account-manager-ios-unsigned.ipa` adalah build tanpa tanda tangan, dan bisa dipasang ke iPhone memakai **Sideloadly / SideStore / AltStore** dengan Apple ID pribadi (memerlukan iOS 17.0+).
2. **Percayai sertifikat saat pertama kali dibuka**：Jika saat pertama dibuka muncul peringatan "Pengembang tidak tepercaya", buka **"Pengaturan → Umum → VPN & Manajemen Perangkat"** untuk mempercayai sertifikat pengembang terkait (untuk iOS 16+, jika diminta mengaktifkan Mode Pengembang, buka **"Pengaturan → Privasi & Keamanan → Mode Pengembang"**, aktifkan, lalu mulai ulang).
3. **Perpanjangan 7 hari & penyimpanan data**：Tanda tangan Apple ID pribadi gratis berlaku 7 hari; sebelum kedaluwarsa, tanda tangani ulang / perpanjang di tempat yang sama dengan alat dan akun yang sama untuk mempertahankan akun dan status login lokal (bisa juga diperpanjang nirkabel lewat SideStore).
4. **Penjelasan izin**：Saat memakai fitur sinkronisasi transfer langsung lewat pindai kode, berikan izin "Kamera" dan "Jaringan Lokal" sesuai jendela popup sistem.

---

## Pembaruan di Dalam Aplikasi & Rilis

- **Pemeriksaan pembaruan oleh klien**：Di desktop, klik tombol "Perbarui" di bagian bawah bilah sisi kiri; di perangkat seluler, buka **"Saya → Periksa Pembaruan"** untuk memeriksa versi terbaru, lalu unduh, verifikasi, dan instal dengan sekali klik (di iOS akan dialihkan ke halaman rilis untuk mengunduh IPA terbaru); aplikasi juga akan memeriksa sekali secara senyap setelah diluncurkan dan menampilkan pengingat berupa titik merah.
- **Penerbitan versi baru oleh pengelola**：
  1. Perbarui nomor versi aplikasi secara bersamaan di `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, dan `src-tauri/tauri.conf.json`.
  2. Commit dan push tag `v*` (GitHub Actions akan otomatis mengompilasi paket instalasi keempat platform (macOS / Windows / Android / iOS), menghasilkan `latest.json`, dan membuat Release):

     ```bash
     git tag v0.3.0
     git push origin v0.3.0
     ```

---

## Pengembangan Lokal

Persyaratan lingkungan: Node.js 22+, Rust 1.85+; build Android memerlukan konfigurasi Android SDK dan NDK 26+; build iOS memerlukan Xcode yang terinstal di macOS.

```bash
npm ci
npm run tauri -- dev
npm run tauri -- build
bash scripts/build-ios-ipa.sh
cd relay-worker && npx wrangler deploy
```

---

## Referensi & Ucapan Terima Kasih

- [qybaihe/botark](https://github.com/qybaihe/botark)：Mengacu pada ide meja kerja koneksi langsung protokol aslinya, yang dipakai untuk menyempurnakan kemampuan Muse (Noise + Protobuf), pengiriman dan penerimaan sesi asli Hark, serta pengiriman balik protokol media kaya.
- [Resinat/Resin](https://github.com/Resinat/Resin)：Mengacu pada desain rute lengket (Sticky Session) dan pemisahan sesi `{account}` pada gateway kumpulan proxynya, yang dipakai untuk membangun kumpulan proxy router bawaan 叠号 beserta mekanisme failover otomatis.
- Proyek ini telah bergabung dan berterima kasih kepada komunitas sumber terbuka [LINUX DO](https://linux.do/), dan dirilis sebagai sumber terbuka di bawah lisensi [Apache-2.0](LICENSE).
