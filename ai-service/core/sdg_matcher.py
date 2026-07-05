import json
import numpy as np
from sentence_transformers import SentenceTransformer

MODEL_NAME = "intfloat/multilingual-e5-base"


class SDGMatcher:

    def __init__(self, sdg_path="data/sdgs.json", emb_path="data/sdgs_embeddings2.npy"):

        print("Loading SDG model...")

        self.model = SentenceTransformer(MODEL_NAME)

        with open(sdg_path, "r", encoding="utf-8") as f:
            self.sdgs = json.load(f)

        self.embeddings = np.load(emb_path)

        # pastikan cepat untuk dot product
        self.embeddings = self.embeddings.astype("float32")

        print(f"Loaded {len(self.sdgs)} SDGs")

    def encode_query(self, query: str):
        return self.model.encode(
            query,
            normalize_embeddings=True,
            convert_to_numpy=True
        )

    def search(self, query: str, top_k: int = 5):

        query_embedding = self.encode_query(query)

        scores = query_embedding @ self.embeddings.T

        top_indices = np.argsort(scores)[::-1][:top_k]

        results = []

        for idx in top_indices:
            sdg = self.sdgs[idx]

            results.append({
                "kode": sdg["kode"],
                "nama": sdg["nama"],
                "score": float(scores[idx])
            })

        return results