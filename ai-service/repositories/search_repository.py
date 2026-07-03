from config.database import conn

def search_by_vector(
    query_embedding,
    top_k=5,
    kategori_id=None
):

    sql = """
        SELECT
            pe.project_id,
            1 - (
                pe.embedding <=> %s::vector
            ) AS similarity

        FROM project_embeddings pe
        JOIN projects p
            ON p.project_id = pe.project_id
    """

    params = [query_embedding]

    if kategori_id is not None:
        sql += """
            WHERE p.kategori_id = %s
        """
        params.append(kategori_id)

    sql += """
        ORDER BY
            pe.embedding <=> %s::vector

        LIMIT %s
    """

    params.extend([
        query_embedding,
        top_k
    ])

    with conn.cursor() as cur:

        cur.execute(
            sql,
            tuple(params)
        )

        rows = cur.fetchall()

    return [
        {
            "project_id": row[0],
            "score": float(row[1])
        }
        for row in rows
    ]