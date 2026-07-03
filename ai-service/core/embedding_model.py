from sentence_transformers import (
    SentenceTransformer
)

MODEL_NAME = (
    # "sentence-transformers/all-mpnet-base-v2"
    "intfloat/multilingual-e5-base"
)

model = SentenceTransformer(
    MODEL_NAME
)

def generate_embedding(
    text: str
):
    return model.encode(
        text,
        normalize_embeddings=True
    ).tolist()