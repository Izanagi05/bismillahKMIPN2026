from core.chat_llm import ask_llm


def update_conversation_summary(
    old_summary,
    user_message,
    assistant_message
):

    prompt = f"""
Anda bertugas menjaga ringkasan percakapan.

Ringkasan Sebelumnya:
{old_summary}

Pesan User:
{user_message}

Jawaban Assistant:
{assistant_message}

Perbarui ringkasan percakapan.

Aturan:
- Maksimal 150 kata.
- Fokus pada hal yang sudah dibahas.
- Simpan konteks penting yang berguna untuk pertanyaan berikutnya.
- Jangan mengulang informasi yang tidak penting.
- Tulis dalam bahasa Indonesia.

Hasil:
"""

    return ask_llm(
        """
Anda adalah pembuat memory percakapan.
""",
        prompt
    )