# from core.embedding_model import (
#     generate_embedding
# )

# from repositories.search_repository import (
#     search_by_vector
# )

# # def semantic_search(
# #     query,
# #     top_k=5
# # ):

# #     query_embedding = (
# #         generate_embedding(query)
# #     )

# #     return search_by_vector(
# #         query_embedding,
# #         top_k
# #     )


# from core.embedding_model import (
#     generate_embedding
# )

# from repositories.search_repository import (
#     search_by_vector
# )

# from core.query_rewriter import (
#     rewrite_queries
# )

# from core.evaluator import (
#     calculate_score
# )

# MIN_SCORE = 0.70


# def run_search(
#     query,
#     top_k=5
# ):
#     query_embedding = (
#         generate_embedding(query)
#     )

#     results = search_by_vector(
#         query_embedding,
#         top_k
#     )

#     return results


# def semantic_search(
#     query,
#     top_k=5
# ):

#     original_results = run_search(
#         query,
#         top_k
#     )

#     if (
#         original_results
#         and
#         original_results[0]["score"]
#         >= MIN_SCORE
#     ):
#         return {
#             "strategy":
#                 "original",

#             "best_query":
#                 query,

#             "results":
#                 original_results
#         }

#     rewrites = rewrite_queries(
#         query,
#         total=4
#     )

#     candidates = []

#     for rewrite in rewrites:

#         results = run_search(
#             rewrite,
#             top_k
#         )

#         overall_score = (
#             calculate_score(
#                 results
#             )
#         )

#         candidates.append(
#             {
#                 "query": rewrite,
#                 "score": overall_score,
#                 "results": results
#             }
#         )

#     candidates.sort(
#         key=lambda x: x["score"],
#         reverse=True
#     )

#     winner = candidates[0]

#     return {
#         "strategy":
#             "rewrite",

#         "best_query":
#             winner["query"],

#         "overall_score":
#             winner["score"],

#         "results":
#             winner["results"]
#     }
# CREATE INDEX idx_projects_kategori
# ON projects(kategori_id);

# CREATE INDEX idx_projects_politeknik_prodis
# ON projects(politeknik_prodi_id);

# CREATE INDEX idx_politeknik_prodi_politeknik
# ON politeknik_prodis(politeknik_id);

# ALTER TABLE project_embeddings
# ALTER COLUMN embedding
# TYPE vector(768)
# USING embedding::vector;
from typing import Optional
from core.embedding_model import (
    generate_embedding
)

from repositories.search_repository import (
    search_by_vector
)

from core.query_rewriter import (
    rewrite_queries
)

from core.evaluator import (
    calculate_score
)


def run_search(
    query,
    top_k=5,
    kategori_id: Optional[int] = None,
    politeknik_id: Optional[int] = None
):
    query_embedding = (
        generate_embedding(query)
    )

    return search_by_vector(
        query_embedding,
        top_k,
        kategori_id=kategori_id,
        politeknik_id=politeknik_id
    )


def semantic_search(
      query: str,
    top_k: int = 5,
    kategori_id: Optional[int] = None,
    politeknik_id: Optional[int] = None,
    total_rewrites: int = 4
):

    candidates = []

    rewrites = rewrite_queries(
        query,
        total=total_rewrites
    )

    # fallback kalau rewriter gagal
    if not rewrites:
        rewrites = [query]

    for rewrite in rewrites:

        results = run_search(
            rewrite,
            top_k,
            kategori_id=kategori_id,
            politeknik_id=politeknik_id
        )

        overall_score = (
            calculate_score(
                results
            )
        )

        candidates.append(
            {
                "query": rewrite,
                "score": overall_score,
                "results": results
            }
        )

    candidates.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    winner = candidates[0]

    return {
        "original_query": query,

        "rewritten_query":
            winner["query"],

        "results":
            winner["results"],

        # opsional untuk debugging
        "iterations": [
            {
                "query": c["query"],
                "score": round(
                    c["score"],
                    4
                )
            }
            for c in candidates
        ]
    }