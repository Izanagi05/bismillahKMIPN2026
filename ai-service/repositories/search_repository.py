from config.database import conn

def search_by_vector(
    query_embedding,
    top_k=5,
    kategori_id=None,
    politeknik_id=None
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

        JOIN politeknik_prodis pp
            ON pp.politeknik_prodi_id = p.politeknik_prodi_id
    """

    params = [query_embedding]
    conditions = []

    if kategori_id is not None:
        conditions.append(
            "p.kategori_id = %s"
        )
        params.append(kategori_id)

    if politeknik_id is not None:
        conditions.append(
            "pp.politeknik_id = %s"
        )
        params.append(politeknik_id)

    if conditions:
        sql += """
            WHERE
        """
        sql += " AND ".join(conditions)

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
        print(kategori_id)
        print(politeknik_id)
        print(params)
        print(sql)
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