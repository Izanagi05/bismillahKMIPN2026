from sentence_transformers import SentenceTransformer

MODEL_NAME = (
    # "sentence-transformers/all-mpnet-base-v2"
    "intfloat/multilingual-e5-base"
)

model = SentenceTransformer(
    MODEL_NAME
)