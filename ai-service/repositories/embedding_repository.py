from config.database import conn

MODEL_NAME = (
    "intfloat/multilingual-e5-base"
)

def save_embedding(
    project_id,
    embedding
):
    try:
        with conn.cursor() as cur:

            cur.execute(
                """
                INSERT INTO project_embeddings
                (
                    project_id,
                    nama_model,
                    embedding,
                    dimensi
                )
                VALUES
                (
                    %s,
                    %s,
                    %s,
                    %s
                )

                ON CONFLICT (project_id)

                DO UPDATE SET
                    embedding = EXCLUDED.embedding,
                    dimensi = EXCLUDED.dimensi,
                    updated_at = NOW()
                """,
                (
                    project_id,
                    MODEL_NAME,
                    embedding,
                    len(embedding)
                )
            )

            conn.commit()
    except Exception as e:
            conn.rollback()  
            raise e