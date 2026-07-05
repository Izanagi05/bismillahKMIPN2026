import json
from core.need_parser import parse_need
from core.sdg_matcher import SDGMatcher

sdg_matcher = SDGMatcher()


def safe_json_load(text: str):
    try:
        return json.loads(text)
    except Exception:
        return None

def build_general_summary(
    structured_need,
    sdg_results
):

    top_sdgs = [
        sdg["nama"]
        for sdg in sdg_results[:3]
    ]

    return {
        "ringkasan_kebutuhan":
            structured_need.get("ringkasan", ""),

        "fokus_pembangunan":
            top_sdgs,

        "narasi":
            (
                f"Kebutuhan ini berkaitan dengan "
                f"{', '.join(top_sdgs)}. "
                f"Berdasarkan analisis kebutuhan dan "
                f"tujuan pembangunan berkelanjutan yang relevan, "
                f"diperlukan upaya yang dapat membantu "
                f"{', '.join(structured_need.get('tujuan_user', []))}."
            )
    }
def build_need_context(deskripsi_masalah: str, ekspektasi_solusi: str):

    # 1. STRUCTURING
    raw = parse_need(deskripsi_masalah, ekspektasi_solusi)
    structured = safe_json_load(raw)

    if not structured:
        return {
            "error": "failed_to_parse_llm_output",
            "raw": raw
        }

    # 2. BUILD SDG QUERY (ini penting banget)
    sdg_query = " ".join([
        structured.get("ringkasan", ""),
        " ".join(structured.get("objek_utama", [])),
        " ".join(structured.get("tujuan_user", []))
    ])

    # 3. SDG MATCHING
    sdg_results = sdg_matcher.search(sdg_query, top_k=5)
    general_summary = build_general_summary(
    structured,
    sdg_results
)
    # 4. RETURN CONTEXT (INI YANG DIPAKAI PIPELINE LANJUTAN)
    return {
        "structured_need": structured,
        "sdg_results": sdg_results,
        "sdg_query": sdg_query,
        "general_summary": general_summary
    }