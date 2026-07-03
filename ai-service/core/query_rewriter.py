import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

def rewrite_queries(
    query,
    total=4
):

    prompt = f"""
Buat {total} variasi query pencarian proyek teknologi.

Aturan:
- Tetap mempertahankan maksud user.
- Tambahkan istilah teknis yang relevan.
- Jangan mengubah domain masalah.
- Satu baris satu query.
- Jangan beri nomor.
- Jangan beri penjelasan.

Input:
{query}
"""

    try:

        res = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content":
                        "You optimize semantic search queries."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.3
        )

        content = (
            res.choices[0]
            .message.content
            .strip()
        )

        rewrites = [
            line.strip()
            for line in content.split("\n")
            if line.strip()
        ]

        return rewrites

    except Exception:

        return [query]
# def rewrite_queries(
#     query: str,
#     total: int = 4
# ):
#     prompt = f"""
# Buat {total} variasi query pencarian proyek teknologi.

# Aturan:
# - Tetap mempertahankan maksud user.
# - Tambahkan istilah teknis yang relevan.
# - Jangan mengubah domain masalah.
# - Satu baris = satu query.
# - Jangan beri nomor.

# Input:
# {query}
# """

#     try:

#         res = client.chat.completions.create(
#             model="llama-3.3-70b-versatile",
#             messages=[
#                 {
#                     "role": "system",
#                     "content": "You optimize semantic search queries."
#                 },
#                 {
#                     "role": "user",
#                     "content": prompt
#                 }
#             ],
#             temperature=0.3
#         )

#         content = (
#             res.choices[0]
#             .message.content
#             .strip()
#         )

#         return [
#             line.strip()
#             for line in content.split("\n")
#             if line.strip()
#         ]

#     except Exception:
#         return [query]

# def rewrite_query(query):

#     prompt = f"""
# Ubah input user menjadi query pencarian proyek teknik yang lebih spesifik.

# Input:
# {query}

# Return hanya query final.
# """

#     try:

#         res = client.chat.completions.create(
#             model="llama-3.3-70b-versatile",
#             messages=[
#                 {
#                     "role":"system",
#                     "content":"You optimize semantic search queries."
#                 },
#                 {
#                     "role":"user",
#                     "content":prompt
#                 }
#             ],
#             temperature=0
#         )

#         return (
#             res.choices[0]
#             .message.content
#             .strip()
#         )

#     except Exception:

#         return query

