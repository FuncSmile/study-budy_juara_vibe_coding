# CLAUDE.md — Personal Study Buddy (#JuaraVibeCoding)

Dokumen ini adalah panduan bagi Claude (AI coding assistant) saat bekerja di repositori ini.
Baca seluruh dokumen sebelum menulis satu baris kode pun.

---

## 📌 Project Overview

**Personal Study Buddy** adalah aplikasi web berarsitektur *decoupled* yang membantu mahasiswa memahami materi kuliah secara cepat melalui tiga fitur utama: **Ringkasan (Summary)**, **Penjelasan Sederhana (ELI5)**, dan **Kuis Interaktif (Quiz)**.

- **Frontend**: Next.js (App Router) — di-deploy ke **Vercel**
- **Backend**: Python FastAPI — di-deploy ke **Google Cloud Run**
- **AI Engine**: Google Gemini 1.5 Flash via `google-generativeai` SDK

---

## 🗂️ Struktur Repositori

```
personal-study-buddy/
├── frontend/                  # Next.js App
│   ├── app/
│   │   ├── page.tsx           # Halaman utama (Upload + Tabs)
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── UploadArea.tsx     # Drag-and-drop PDF / paste teks
│   │   ├── SummaryTab.tsx     # Tab ringkasan
│   │   ├── ELI5Tab.tsx        # Tab penjelasan sederhana
│   │   └── QuizTab.tsx        # Tab kuis pilihan ganda
│   ├── lib/
│   │   └── api.ts             # Semua fungsi fetch ke backend
│   ├── .env.local             # NEXT_PUBLIC_API_URL (jangan di-commit)
│   └── package.json
│
├── backend/                   # FastAPI App
│   ├── main.py                # Entry point + semua endpoint
│   ├── prompts.py             # Semua string prompt Gemini
│   ├── parser.py              # Logika ekstraksi teks PDF
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env                   # GEMINI_API_KEY (jangan di-commit)
│
└── CLAUDE.md                  # ← file ini
```

---

## ⚙️ Tech Stack & Versi

### Frontend
| Paket | Versi | Catatan |
|---|---|---|
| Next.js | ^14 (App Router) | Gunakan `app/` directory, bukan `pages/` |
| Tailwind CSS | ^3 | Konfigurasi di `tailwind.config.ts` |
| Shadcn UI | latest | Install komponen via `npx shadcn-ui@latest add` |
| Lucide React | latest | Hanya untuk ikon |
| Framer Motion | ^11 | Animasi loading state dan transisi tab |
| Axios | ^1 | HTTP client ke backend |

### Backend
| Paket | Versi | Catatan |
|---|---|---|
| fastapi | ^0.111 | Framework utama |
| uvicorn | ^0.30 | ASGI server |
| google-generativeai | ^0.7 | SDK Gemini |
| PyPDF2 | ^3 | Ekstraksi teks PDF |
| pdfplumber | ^0.11 | Fallback jika PyPDF2 gagal |
| python-multipart | ^0.0.9 | Wajib untuk file upload di FastAPI |
| python-dotenv | ^1 | Membaca `.env` |

---

## 🔌 API Endpoints (Kontrak Frontend ↔ Backend)

Base URL dibaca dari env var `NEXT_PUBLIC_API_URL` (frontend) dan dikonfigurasi di Cloud Run.

```
POST /api/extract-text
  Body  : multipart/form-data  { file: <PDF> }
  Return: { "text": "string" }

POST /api/summary
  Body  : application/json  { "text": "string" }
  Return: { "summary": ["poin 1", "poin 2", ..., "poin 5"] }

POST /api/eli5
  Body  : application/json  { "text": "string" }
  Return: { "explanation": "string" }

POST /api/quiz
  Body  : application/json  { "text": "string" }
  Return: { "quiz": [ { "q": "...", "options": ["A","B","C","D"], "ans": "A" } ] }
```

Selalu kembalikan HTTP 422 dengan pesan error jelas jika input kosong atau tidak valid.

---

## 🧠 Prompt Engineering (Jangan Diubah Sembarangan)

Semua prompt disimpan di `backend/prompts.py` sebagai konstanta string.
**Jangan hardcode prompt langsung di `main.py`.**

```python
# backend/prompts.py

SUMMARY_PROMPT = (
    "Kamu adalah asisten dosen yang pintar. "
    "Baca teks berikut dan berikan 5 poin ringkasan utama yang paling krusial "
    "untuk dipelajari sebelum ujian. Teks: {text}"
)

ELI5_PROMPT = (
    "Jelaskan teks akademik berikut menggunakan analogi sederhana yang bisa "
    "dipahami oleh anak SMP atau orang awam, hindari jargon teknis yang rumit. "
    "Teks: {text}"
)

QUIZ_PROMPT = (
    "Buat 3 pertanyaan pilihan ganda tingkat menengah berdasarkan teks berikut. "
    "Kembalikan data HANYA dalam format JSON dengan key: 'question', "
    "'options' (array 4 pilihan), dan 'correct_answer'. "
    "Jangan tambahkan teks atau markdown apapun di luar JSON. Teks: {text}"
)
```

Format prompt menggunakan `.format(text=extracted_text)` saat dipanggil.

---

## 🎨 Panduan UI/UX (Frontend)

- **Tone visual**: Modern, clean, student-friendly. Gunakan warna biru-ungu gelap sebagai primer, aksen kuning/hijau mint.
- **Komponen wajib dari Shadcn UI**: `Tabs`, `Card`, `Button`, `Badge`, `Skeleton` (untuk loading state).
- **Loading state**: Tampilkan animasi Framer Motion (`AnimatePresence`) saat menunggu respons backend. Jangan biarkan layar kosong.
- **Responsif**: Mobile-first. Pastikan tampil baik di lebar 375px.
- **Branding wajib**: Tampilkan badge/footer: `"Powered by Google Cloud Run & Gemini"` — ini poin penilaian juri.
- **Error state**: Jika backend gagal, tampilkan pesan ramah (bukan stack trace) dengan tombol "Coba Lagi".

---

## 🔐 Pengelolaan Secrets & Environment Variables

| Variabel | Lokasi | Keterangan |
|---|---|---|
| `GEMINI_API_KEY` | `backend/.env` & Cloud Run Secret | API key dari Google AI Studio |
| `NEXT_PUBLIC_API_URL` | `frontend/.env.local` & Vercel Env | URL publik Cloud Run |

### Aturan ketat:
- ❌ **JANGAN PERNAH** hardcode API key di kode sumber.
- ❌ **JANGAN PERNAH** commit file `.env` atau `.env.local` ke Git.
- ✅ Pastikan `.gitignore` sudah mencakup `.env`, `.env.local`, `*.pem`, `*.key`.
- ✅ Di Cloud Run, gunakan **Secret Manager** untuk `GEMINI_API_KEY`, bukan environment variable biasa.

---

## 🐳 Docker (Backend)

```dockerfile
# backend/Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8080
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
```

- Port wajib `8080` — ini standar Cloud Run.
- Jangan gunakan `--reload` di production Dockerfile.

---

## 🚀 Urutan Deployment

```
1. Backend dulu → Google Cloud Run → dapatkan URL publik
2. Salin URL Cloud Run → set sebagai NEXT_PUBLIC_API_URL di Vercel
3. Deploy Frontend → Vercel → dapatkan Live URL
4. Submit Live URL Vercel ke #JuaraVibeCoding
```

---

## ✅ Coding Conventions

### Python (Backend)
- Gunakan **type hints** di semua fungsi.
- Gunakan `async def` untuk semua endpoint FastAPI.
- Tangani exception Gemini API dengan `try/except` dan kembalikan HTTP 500 yang informatif.
- Validasi input dengan **Pydantic BaseModel**, bukan dict mentah.

### TypeScript (Frontend)
- Gunakan **TypeScript strict mode**.
- Semua pemanggilan API di `lib/api.ts` — komponen tidak boleh memanggil `fetch`/`axios` langsung.
- Gunakan `async/await`, bukan `.then()`.
- Definisikan tipe response dari backend (misal: `QuizItem`, `SummaryResponse`) di `lib/types.ts`.

### Umum
- Komentar dalam **Bahasa Indonesia** untuk logika bisnis, Bahasa Inggris untuk komentar teknis standar.
- Commit message menggunakan format: `feat:`, `fix:`, `chore:`, `docs:`.

---

## 🚫 Yang DILARANG Claude Lakukan

- Menambahkan dependensi baru tanpa mencantumkannya di `requirements.txt` atau `package.json`.
- Mengubah struktur prompt di `prompts.py` tanpa catatan eksplisit.
- Men-*deploy* atau menjalankan perintah Cloud Run / Vercel CLI tanpa konfirmasi eksplisit dari pengguna.
- Membuat file `.env` berisi nilai API key asli — gunakan placeholder `YOUR_KEY_HERE`.
- Menggunakan model Gemini selain `gemini-1.5-flash` kecuali diminta.

---

## 💡 Konteks Lomba

Proyek ini dibuat untuk kompetisi **#JuaraVibeCoding**.
Poin penilaian juri mencakup:
- ✅ Berjalan di **Google Cloud Run** (wajib)
- ✅ Menggunakan **Gemini AI**
- ✅ Tampilan UI/UX yang menarik
- ✅ Menyebut/menampilkan branding **Google Cloud Run & Gemini**
- ✅ Memiliki Live URL yang dapat diakses publik

Prioritaskan fitur yang terlihat oleh juri sebelum optimasi internal.