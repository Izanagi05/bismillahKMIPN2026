import uvicorn
from fastapi import FastAPI

from schemas.search_schema import (
    SearchRequest
)

from schemas.embedding_schema import (
    ProjectEmbeddingRequest
)
from schemas.need_schema import (
    NeedRequest
)

from services.search_service import (
    semantic_search
)

from services.embedding_service import (
    create_project_embedding
)

from repositories.embedding_repository import (
    save_embedding
)
from schemas.chat_schema import ChatRequest
from services.chat_service import run_chat
from core.intent_classifier import classify_intent  
from services.need_service import build_need_context
# from core.query_rewriter import (
#     rewrite_query
# )

app = FastAPI()

# @app.post("/search")
# def search(request: SearchRequest):

#     rewritten_query = rewrite_query(request.query)

#     results = semantic_search(
#         rewritten_query,
#         request.top_k
#     )

#     return {
#         "original_query": request.query,
#         "rewritten_query": rewritten_query,
#         "results": results
#     }




@app.post("/need/process")
def process_need(payload: NeedRequest):

    result = build_need_context(
        payload.deskripsi_masalah,
        payload.ekspektasi_solusi
    )

    return {
        "status": "success",
        "data": result
    }
@app.post("/chat")
def chat(
    request: ChatRequest
):

    return run_chat(
        request
    )

@app.get("/test-intent")
def test_intent(q: str, page: str = "explore"):
    return {
        "intent": classify_intent(q, page)
    }
@app.post("/search")
def search(
    request: SearchRequest
):
    result = semantic_search(
       query=request.query,
        top_k=request.top_k,
        kategori_id=request.kategori_id,
        politeknik_id=request.politeknik_id
    )

    return result

@app.post(
    "/generate-project-embedding"
)
def generate_project_embedding(
    payload: ProjectEmbeddingRequest
):

    data = payload.model_dump()

    embedding = create_project_embedding(
        data
    )

    save_embedding(
        payload.project_id,
        embedding
    )

    return {
        "project_id":
            payload.project_id,

        "dimension":
            len(embedding),

        "status":
            "success"
    }



if __name__ == "__main__":
    uvicorn.run(
        "app:app",
        host="127.0.0.1",
        port=8001,
        reload=True
    )