from core.embedding_model import (
    generate_embedding
)

def build_project_text(
    project
):

    return f"""
Judul:
{project['judul']}

Kategori:
{project['kategori_nama']}

Program Studi:
{project['prodi_nama']}

Politeknik:
{project['politeknik_nama']}

Deskripsi Singkat:
{project['deskripsi_singkat']}

Deskripsi Detail:
{project['deskripsi_detail']}
""".strip()

def create_project_embedding(
    project
):

    text = build_project_text(
        project
    )

    embedding = generate_embedding(
        text
    )

    return embedding