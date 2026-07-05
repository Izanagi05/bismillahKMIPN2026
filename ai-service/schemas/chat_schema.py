from pydantic import BaseModel
from typing import Optional


class ChatRequest(BaseModel):
    message: str
    page: str = "explore"
    project: Optional[dict] = None
    conversation_summary: str = None
    kategori_id: Optional[int] = None
    politeknik_id: Optional[int] = None