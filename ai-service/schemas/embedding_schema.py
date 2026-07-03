from pydantic import BaseModel

class ProjectEmbeddingRequest(BaseModel):
    project_id: int
    judul: str
    deskripsi_singkat: str
    deskripsi_detail: str
    kategori_nama: str
    prodi_nama: str
    politeknik_nama: str | None = None