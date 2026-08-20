# Front-End Application - Platzi Fake Store API

Aplikasi web *front-end* sederhana yang dibangun menggunakan **Next.js (App Router)** dan **Tailwind CSS**. Proyek ini dikembangkan untuk memenuhi kualifikasi **Test Javascript Developer di PT. Intersolusi Teknologi Asia**.

Aplikasi ini mengkonsumsi [Platzi Fake Store API](https://fakeapi.platzi.com/) untuk mensimulasikan fungsionalitas *e-commerce* dasar, termasuk autentikasi, manajemen produk, pencarian, dan *pagination*.

---

## 🚀 Fitur Utama

1. **Authentication (Login & Logout)**
   * Form login dengan validasi input (email & password wajib diisi).
   * Implementasi *Middleware* Next.js untuk memproteksi halaman (Protected Routes).
   * Manajemen *session* menggunakan token JWT yang disimpan di *Client Cookies*.

2. **Daftar Produk**
   * Menampilkan *grid* daftar produk yang diambil dari *endpoint* REST API.
   * Informasi produk mencakup Gambar, Nama, Kategori, dan Harga.
   * **Pencarian (Search):** Fitur filter produk berdasarkan nama dengan implementasi *Debounce* untuk meminimalisir pemuatan API yang tidak perlu.
   * **Pagination:** Navigasi halaman produk (Next/Prev) secara dinamis tanpa *full-page reload*.

3. **Tambah Produk Baru (Protected)**
   * Form penambahan produk HANYA dapat diakses oleh *user* yang sudah *login*.
   * Validasi *field* secara ketat (misal: *title* maksimal 150 karakter, *price* wajib angka).
   * Notifikasi interaktif (*Toast*) untuk setiap aksi sukses/gagal.
   * Pembaruan tampilan (*State Update*) otomatis setelah produk berhasil ditambahkan, lalu me-rutekan kembali ke halaman utama.

---

## 🛠️ Tech Stack

* **Framework:** React.js / [Next.js 14](https://nextjs.org/) (App Router)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Language:** TypeScript
* **HTTP Client:** Native `fetch` API
* **State Management & Hooks:** React `useState`, `useEffect`, `useCallback`
* **Additional Libraries:** `js-cookie` (Cookie management), `react-hot-toast` (Notifications)
* **Containerization:** Docker & Docker Compose

---

## 💻 Kredensial Pengujian (Testing)

Karena aplikasi ini menggunakan API pihak ketiga (Platzi Fake Store), mohon gunakan kredensial bawaan berikut untuk menguji fitur **Login** dan **Tambah Produk**:

* **Username (Email):** `john@mail.com`
* **Password:** `changeme`

---

## ⚙️ Cara Menjalankan Proyek (Lokal)

Pastikan komputer Anda sudah terinstal **Node.js** (Versi 20+ direkomendasikan).

1. **Clone repositori ini:**
   ```bash
   git clone 
   cd platzi-frontend

```

2. **Instal dependensi:**
```bash
npm install

```


3. **Jalankan *development server*:**
```bash
npm run dev

```


4. Buka browser dan akses **`http://localhost:3000`**

---

## 🐳 Cara Menjalankan Proyek (Docker)

Proyek ini telah dikonfigurasi untuk berjalan di dalam *container* secara mandiri dan efisien (menggunakan format keluaran *standalone* Next.js).

Pastikan **Docker** dan **Docker Compose** sudah terinstal dan berjalan di sistem Anda.

1. Jalankan perintah berikut di *root* direktori:
```bash
docker-compose up -d --build

```


2. Tunggu hingga proses *build* dan *download image* selesai.
3. Buka browser dan akses **`http://localhost:3000`**
4. Untuk menghentikan *container*, jalankan:
```bash
docker-compose down

```



---

## 👤 Author

**Nana Suryana**
*Fullstack Engineer*