from pydantic import BaseModel
from typing import Optional

class SearchRequest(
    BaseModel
):
    query: str
    top_k: int = 5
    kategori_id: Optional[int]=None
    politeknik_id: Optional[int]=None