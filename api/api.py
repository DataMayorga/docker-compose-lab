from flask import Flask, jsonify
import psycopg2
import time
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def get_connection():
    # El host "db" mapea al DNS interno que gestionará Docker Compose
    return psycopg2.connect(
        host="db",
        user="postgres",
        password="postgres",
        dbname="testdb"
    )

@app.route("/")
def home():
    try:
        conn = get_connection()
        cur = conn.cursor()
        cur.execute("SELECT NOW();")
        result = cur.fetchone()
        cur.close()
        conn.close()
        return jsonify({
            "message": "API corriendo con éxito",
            "time": str(result)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/users")
def get_users():
    try:
        conn = get_connection()
        cur = conn.cursor()
        
        # Validación y creación transaccional de la tabla y registro de control
        cur.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name TEXT
            );
        """)
        cur.execute("INSERT INTO users (name) VALUES ('JuanJ') ON CONFLICT DO NOTHING;")
        conn.commit()
        
        # Recuperación de las tuplas existentes
        cur.execute("SELECT * FROM users;")
        users = cur.fetchall()
        cur.close()
        conn.close()
        return jsonify(users)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    print("Iniciando servidor backend...")
    app.run(host="0.0.0.0", port=3000)