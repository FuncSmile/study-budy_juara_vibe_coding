import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 300_000, // 5 minit — Gemini boleh ambil masa untuk teks panjang
  headers: { "Content-Type": "application/json" },
});
