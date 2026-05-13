Berikut adalah **Technical Specification (Tech Spec)** lengkap dan detail untuk proyek **"Personal Study Buddy"** dengan arsitektur terpisah (*Decoupled Architecture*). Dokumen ini dirancang agar kamu siap melakukan eksekusi *coding* dan memenangkan **#JuaraVibeCoding**.

---

# 📄 Tech Spec: Personal Study Buddy (#JuaraVibeCoding)

## 1. Arsitektur Sistem Utama

Aplikasi ini menggunakan pendekatan modern *Decoupled*, memisahkan antarmuka pengguna dari logika pemrosesan AI.

* **Frontend (User Interface):** Berjalan di Vercel, menyajikan UI interaktif dan mengirimkan *request* ke backend.
* **Backend (API Server):** Berjalan di Google Cloud Run (syarat utama lomba), bertugas memproses file, mengatur *prompt*, dan berkomunikasi dengan AI.
* **AI Engine:** Google AI Studio (Gemini 1.5 Flash) untuk pemrosesan bahasa natural yang sangat cepat.

---

## 2. Detail Tech Stack

### A. Frontend (Client-Side)

| Komponen | Teknologi Pilihan | Fungsi |
| --- | --- | --- |
| **Framework** | Next.js (App Router) | Mengatur *routing* halaman dan *Server-Side Rendering* untuk performa. |
| **Styling** | Tailwind CSS & Shadcn UI | Membangun komponen UI modern (tombol, *card*, *modal*) dengan cepat dan responsif. |
| **HTTP Client** | Axios / Fetch API | Mengirim data materi pelajaran ke Backend Cloud Run. |
| **Icons & Animation** | Lucide React & Framer Motion | Memberikan efek visual (*loading state*, ikon estetik) agar memenuhi nilai UI/UX. |

### B. Backend (Server-Side)

| Komponen | Teknologi Pilihan | Fungsi |
| --- | --- | --- |
| **Framework** | Python dengan FastAPI | Menyediakan *endpoint* REST API yang cepat dan mendukung *asynchronous processing*. |
| **AI SDK** | `google-generativeai` | Menghubungkan Backend dengan **Gemini 1.5 Flash** via API Key. |
| **File Parser** | `PyPDF2` / `pdfplumber` | Mengekstrak teks mentah dari *file* PDF yang diunggah pengguna. |
| **Container** | Docker | Membungkus aplikasi Python (FastAPI) agar bisa di-*deploy* ke Google Cloud Run. |

---

## 3. Alur Pengguna (User Journey Flow)

1. **Tahap Input (Frontend):** Pengguna membuka web Vercel. Di layar utama, pengguna mengunggah *file* PDF materi kuliah atau menyalin-tempel teks panjang ke dalam kolom teks.
2. **Tahap Pengiriman (Frontend -> Backend):** Next.js mengirimkan teks atau *file* tersebut ke *endpoint* Cloud Run via metode `POST`.
3. **Tahap Pemrosesan (Backend):** Jika formatnya PDF, FastAPI mengekstrak teksnya terlebih dahulu menggunakan `PyPDF2`.
4. **Tahap "Vibe Coding" (Backend -> Gemini):** FastAPI mengirimkan teks yang sudah diekstrak ke Google AI Studio dengan spesifikasi *prompt* (Ringkasan, ELI5, atau Kuis).
5. **Tahap Hasil (Gemini -> Backend -> Frontend):** Gemini mengembalikan teks hasil olahan. FastAPI meneruskannya kembali ke Next.js.
6. **Tahap Interaksi (Frontend):** Pengguna melihat hasil ringkasan di layar, bisa mengubah tab untuk melihat penjelasan "Gaya Anak SD" (ELI5), atau mengeklik tombol "Mulai Kuis" untuk menguji pemahaman.

---

## 4. Spesifikasi API (FastAPI Endpoints)

Backend di Google Cloud Run akan mengekspos beberapa *endpoint* berikut agar bisa dikonsumsi oleh Next.js:

| Endpoint | Method | Payload Input | Response Output |
| --- | --- | --- | --- |
| `/api/extract-text` | POST | `file` (PDF form-data) | `{ "text": "Isi materi mentah..." }` |
| `/api/summary` | POST | `{ "text": "..." }` | `{ "summary": ["Poin 1", "Poin 2", "Poin 3"] }` |
| `/api/eli5` | POST | `{ "text": "..." }` | `{ "explanation": "Teks bahasa sederhana..." }` |
| `/api/quiz` | POST | `{ "text": "..." }` | `{ "quiz": [{"q":"...", "options":[], "ans":"..."}] }` |

---

## 5. Strategi "Prompting" AI (Jantung Aplikasi)

Kunci dari Vibe Coding adalah instruksi bahasa natural yang kamu berikan ke AI di *backend*. Berikut *template prompt* yang dieksekusi oleh Python sebelum dikirim ke Gemini:

* **Prompt Summary:**
> "Kamu adalah asisten dosen yang pintar. Baca teks berikut dan berikan 5 poin ringkasan utama yang paling krusial untuk dipelajari sebelum ujian. Teks: [MASUKKAN TEKS]"


* **Prompt ELI5 (Explain Like I'm 5):**
> "Jelaskan teks akademik berikut menggunakan analogi sederhana yang bisa dipahami oleh anak SMP atau orang awam, hindari jargon teknis yang rumit. Teks: [MASUKKAN TEKS]"


* **Prompt Quiz (Structured JSON Output):**
> "Buat 3 pertanyaan pilihan ganda tingkat menengah berdasarkan teks berikut. Kembalikan data HANYA dalam format JSON dengan *key*: 'question', 'options' (array 4 pilihan), dan 'correct_answer'. Teks: [MASUKKAN TEKS]"



---

## 6. Langkah Deployment (Menuju Live URL)

### Backend (Google Cloud Run)

1. Buat *file* `Dockerfile` di folder backend Python.
2. Pastikan ada *file* `requirements.txt` yang memuat `fastapi`, `uvicorn`, `google-generativeai`, dan `PyPDF2`.
3. Di Google Cloud Console, buka **Cloud Run**.
4. Hubungkan repositori GitHub Backend kamu.
5. Set Environment Variable `GEMINI_API_KEY` (dapatkan dari Google AI Studio) di pengaturan rahasia Cloud Run.
6. *Deploy* dan dapatkan URL publik Cloud Run kamu (contoh: `https://studybuddy-api-xxx.a.run.app`).

### Frontend (Vercel)

1. Buka kode Next.js kamu.
2. Ubah variabel `BASE_URL` di konfigurasi Axios/Fetch agar menunjuk ke URL publik Cloud Run yang didapat pada langkah sebelumnya.
3. *Push* kode ke GitHub.
4. Masuk ke **Vercel** dan *import* repositori Frontend.
5. Klik *Deploy* dan dapatkan Live URL aplikasi kamu.

Kirimkan URL Vercel tersebut saat kamu melakukan *submit* proyek #JuaraVibeCoding! Pastikan untuk menampilkan logo atau menyebutkan "Powered by Google Cloud Run & Gemini" di antarmuka UI kamu sebagai poin tambahan bagi juri.