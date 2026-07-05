from pydantic import BaseModel
from typing import List, Optional

class NeedRequest(BaseModel):
    deskripsi_masalah: str
    ekspektasi_solusi: str
    timeline: Optional[str] = None
    instansi: Optional[str] = None
class StructuredNeed(BaseModel): 
    ringkasan: str 
    inti_masalah: List[str] 
    konteks_penggunaan: Optional[str] = None
    domain_awal: Optional[str] = None 
    objek_utama: List[str]
    tujuan_user: List[str]
    constraint: List[str]
    severity: Optional[str] = None
    urgency: Optional[str] = None
    kemungkinan_implementasi: Optional[List[str]] = None