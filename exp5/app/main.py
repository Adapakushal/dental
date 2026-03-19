from fastapi import FastAPI  # type: ignore
import psycopg2  # type: ignore
import os

app = FastAPI()

@app.get("/")
def root():
    conn = psycopg2.connect(
        host=os.getenv("DATABASE_HOST"),
        port=os.getenv("DATABASE_PORT"),
        user=os.getenv("DATABASE_USER"),
        password=os.getenv("DATABASE_PASSWORD"),
        dbname=os.getenv("DATABASE_NAME")
    )
    conn.close()
    return {"status": "Connected to PostgreSQL successfully"}
