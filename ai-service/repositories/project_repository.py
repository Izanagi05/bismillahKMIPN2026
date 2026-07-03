import pymysql

def get_all_embeddings():

    conn = pymysql.connect(...)

    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            project_id,
            embedding
        FROM project_embeddings
    """)

    rows = cursor.fetchall()

    conn.close()

    return rows