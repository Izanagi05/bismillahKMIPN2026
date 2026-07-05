import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

INTENTS = """
CHAT
SEARCH
DETAIL
OUT_OF_SCOPE
"""


def classify_intent(
    question: str,
    page: str = "explore"
):

    prompt = f"""
Anda adalah classifier.

Page:
{page}

Intent yang tersedia:

CHAT
SEARCH
DETAIL
OUT_OF_SCOPE

Definisi:

CHAT:
- sapaan
- terima kasih
- siapa kamu
- bantuan

SEARCH:
- mencari proyek
- meminta rekomendasi proyek
- mencari topik penelitian

DETAIL:
- pertanyaan tentang proyek aktif
- ringkasan proyek
- analisis proyek
- inovasi proyek
- target pengguna
- komersialisasi
- proyek serupa

OUT_OF_SCOPE:
- politik
- agama
- olahraga
- hiburan
- coding umum
- informasi di luar proyek

Pertanyaan:

{question}

Jawab SATU intent saja.
"""

    result = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        temperature=0,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return (
        result
        .choices[0]
        .message.content
        .strip()
        .upper()
    )