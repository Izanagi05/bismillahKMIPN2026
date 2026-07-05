from core.intent_classifier import (
    classify_intent
)

from core.chat_llm import (
    ask_llm
)

from services.search_service import (
    semantic_search
)
from core.conversation_summary import (
    update_conversation_summary
)

def build_project_context(
    project
):
    print(project)
    if not project:
        return "Tidak ada proyek aktif"

    return f"""
Judul:
{project.get("judul")}

Kategori:
{project.get("kategori_nama")}

Deskripsi:
{project.get("deskripsi_singkat")}

Tim Proyek:
{project.get("tim_project")}
"""

def run_chat(
    payload
):

    intent = classify_intent(
        payload.message,
        payload.page
    )

    if intent == "CHAT":

        return {
            "intent": intent,
            "answer":
                "Halo, saya dapat membantu mencari dan menganalisis proyek pada platform ini."
        }

    if intent == "OUT_OF_SCOPE":

        return {
            "intent": intent,
            "answer":
                "Maaf, pertanyaan tersebut berada di luar cakupan pengetahuan saya. Saya hanya dapat membantu terkait proyek dan penelitian yang tersedia pada platform."
        }

    if intent == "SEARCH":

        search_result = semantic_search(
            query=payload.message,
            top_k=5,
            kategori_id=payload.kategori_id,
            politeknik_id=payload.politeknik_id
        )
        print('resulttt: ',search_result)
        prompt = f"""
Hasil pencarian:

{search_result}

Pertanyaan:

{payload.message}

Jelaskan hasil pencarian secara natural.
"""

        answer = ask_llm(
           """
Anda adalah asisten pencarian proyek.

Tugas:
- Buat ringkasan singkat 2-4 kalimat.
- Jelaskan tema proyek yang ditemukan.
- Jangan menyebut project_id.
- Jangan menjelaskan skor.
- Jangan menjelaskan iterasi pencarian.
- Maksimal 80 kata.
""",
    prompt
        )

        new_summary = update_conversation_summary(
            payload.conversation_summary,
            payload.message,
            answer
        )

        return {
            "intent": intent,
            "search_result": search_result,
            "answer": answer,
            "conversation_summary": new_summary
        }
    if intent == "DETAIL":

        project_context = build_project_context(
            payload.project
        )
        print('project payload: ', payload.project)
        prompt = f"""
PROJECT CONTEXT
==================
{project_context}

CONVERSATION SUMMARY
==================
{payload.conversation_summary}

QUESTION
==================
{payload.message}
"""

# Gunakan Project Context sebagai sumber utama.

# Anda boleh melakukan analisis, inferensi, dan penalaran sederhana selama masih berdasarkan informasi yang tersedia pada Project Context.

# Jika pertanyaan membutuhkan informasi yang benar-benar tidak tersedia dan tidak dapat disimpulkan secara wajar, katakan bahwa informasi tersebut tidak ditemukan.

# Jangan mengarang fakta baru.
# Jangan menjawab topik di luar proyek.
        answer = ask_llm(
            """
Anda adalah analis proyek.

Jawab hanya berdasarkan project context.

Jika informasi tidak tersedia,
katakan informasi tidak ditemukan.
""",
            prompt
        )
        new_summary = update_conversation_summary(
            payload.conversation_summary,
            payload.message,
            answer
        )

        return {
            "intent": intent,
            "answer": answer,
            "conversation_summary": new_summary
        }

    return {
        "intent": "UNKNOWN",
        "answer": "Saya tidak memahami maksud pertanyaan."
    }