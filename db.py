import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'messages.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def insert_message(name, email, subject, message):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)
        ''', (name, email, subject, message))
        conn.commit()
        conn.close()
        return True
    except Exception as e:
        print(f"Database insertion error: {e}")
        return False

def get_all_messages():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM messages ORDER BY timestamp DESC')
        rows = cursor.fetchall()
        messages = [dict(row) for row in rows]
        conn.close()
        return messages
    except Exception as e:
        print(f"Database fetch error: {e}")
        return []

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully.")
