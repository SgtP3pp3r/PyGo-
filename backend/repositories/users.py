from db import get_conection


class UserRepository:

    def __init__(self):
        self.conn = get_conection()
        self.cursor = self.conn.cursor()

    def get_all(self):
        self.cursor.execute("SELECT * FROM users")
        return self.cursor.fetchall()

    def get_by(self, user_id):
        self.cursor.execute("SELECT * FROM users WHERE id=?", (user_id,))
        return self.cursor.fetchone()

    def get_by_tag(self, tag):
        self.cursor.execute("SELECT * FROM users WHERE tag=?", (tag,))
        return self.cursor.fetchone()

    def create(self, user):

        query = """INSERT INTO users (name, middle_name, last_name, tag, password, experience, levels_completed) VALUES (?, ?, ?, ?, ?, ?, ?)"""

        self.cursor.execute(
            query,
            (
                user.name,
                user.middle_name,
                user.last_name,
                user.tag,
                user.password,
                0,
                0,
            ),
        )

        self.conn.commit()
        return self.get_by_tag(user.tag)

    def update_progress(self, user_id, experience: int, levels_completed: int):
        self.cursor.execute(
            """
            UPDATE users
            SET experience = ?, levels_completed = ?
            WHERE id = ?
            """,
            (experience, levels_completed, user_id),
        )
        self.conn.commit()
        return self.get_by(user_id)

    def delete(self, user_id):
        self.cursor.execute("DELETE FROM users WHERE id=?", user_id)
        self.conn.commit()
