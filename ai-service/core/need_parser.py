import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


def parse_need(deskripsi_masalah: str, ekspektasi_solusi: str):

#     prompt = f"""
# Anda adalah AI analis kebutuhan sistem.

# Tugas:
# Ubah input menjadi struktur JSON.

# ATURAN:
# - Jangan menyebut teknologi
# - Jangan menyebut solusi teknis
# - Hanya ekstraksi kebutuhan
# - Jangan mengarang

# OUTPUT FORMAT JSON:
# {{
#   "ringkasan": "...",
#   "inti_masalah": ["..."],
#   "konteks_penggunaan": "...",
#   "objek_utama": ["..."],
#   "tujuan_user": ["..."],
#   "constraint": ["..."],
#   "domain_awal": "..."
# }}

# INPUT:

# MASALAH:
# {deskripsi_masalah}

# EKSPEKTASI:
# {ekspektasi_solusi}
# """
    prompt = f"""
    Anda adalah sistem JSON generator.

    ATURAN WAJIB:
    - Output HARUS JSON MURNI
    - TIDAK BOLEH ada teks tambahan
    - TIDAK BOLEH ada markdown (```)
    - TIDAK BOLEH ada penjelasan
    - OUTPUT harus dimulai dengan {{ dan berakhir dengan }}

    FORMAT:
    {{
    "ringkasan": "",
    "inti_masalah": [],
    "konteks_penggunaan": "",
    "objek_utama": [],
    "tujuan_user": [],
    "constraint": [],
    "domain_awal": ""
    }}

    INPUT:
    MASALAH:
    {deskripsi_masalah}

    EKSPEKTASI:
    {ekspektasi_solusi}
    """

    res = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are a strict structured extractor."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.2
    )

    return res.choices[0].message.content