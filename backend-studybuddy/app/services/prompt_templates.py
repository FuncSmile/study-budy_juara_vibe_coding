SUMMARY_PROMPT = """Kamu adalah asisten dosen yang pintar. Baca teks berikut dan berikan tepat 5 poin ringkasan utama yang paling krusial untuk dipelajari sebelum ujian. Format output HANYA sebagai JSON array dengan key "summary" berisi list 5 string. Contoh: {{"summary": ["Poin 1", "Poin 2", "Poin 3", "Poin 4", "Poin 5"]}}

Teks:
{text}"""

ELI5_PROMPT = """Jelaskan teks akademik berikut menggunakan analogi sederhana yang bisa dipahami oleh anak SMP atau orang awam, hindari jargon teknis yang rumit. Format output HANYA sebagai JSON dengan key "explanation" berisi string penjelasan. Contoh: {{"explanation": "Bayangkan kamu sedang..."}}

Teks:
{text}"""

QUIZ_PROMPT = """Buat 3 pertanyaan pilihan ganda tingkat menengah berdasarkan teks berikut. Kembalikan data HANYA dalam format JSON dengan key "quiz" berisi array 3 objek, setiap objek memiliki key: "question" (string), "options" (array 4 string pilihan), "correct_answer" (string, harus sama persis dengan salah satu dari options). Contoh format: {{"quiz": [{{"question": "...", "options": ["A", "B", "C", "D"], "correct_answer": "A"}}]}}

Teks:
{text}"""


def build_summary_prompt(text: str) -> str:
    return SUMMARY_PROMPT.format(text=text)


def build_eli5_prompt(text: str) -> str:
    return ELI5_PROMPT.format(text=text)


def build_quiz_prompt(text: str) -> str:
    return QUIZ_PROMPT.format(text=text)
