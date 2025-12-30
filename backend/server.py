import os
import logging
from pathlib import Path
from typing import List, Optional

import psycopg2
from psycopg2.extras import RealDictCursor
from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr, Field, AliasChoices
from starlette.middleware.cors import CORSMiddleware

from mailer import send_contact_email

# --- Load env ---
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# --- Logging ---
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger("kymnscorp-api")

# --- App ---
app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- CORS ---
cors_origins = os.environ.get("CORS_ORIGINS", "*")
allow_origins = ["*"] if cors_origins.strip() == "*" else [o.strip() for o in cors_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=allow_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Postgres config ---
DB_HOST = os.environ.get("DB_HOST", "localhost")
DB_PORT = int(os.environ.get("DB_PORT", "5432"))
DB_NAME = os.environ.get("DB_NAME", "kymnscorp")
DB_USER = os.environ.get("DB_USER", "kymns")
DB_PASSWORD = os.environ.get("DB_PASSWORD", "")


def get_conn():
    return psycopg2.connect(
        host=DB_HOST,
        port=DB_PORT,
        dbname=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
    )


def init_db():
    ddl = """
    CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT,
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    """
    conn = None
    try:
        conn = get_conn()
        with conn.cursor() as cur:
            cur.execute(ddl)
        conn.commit()
        logger.info("DB initialized (contacts table ready).")
    finally:
        if conn:
            conn.close()


@app.on_event("startup")
def on_startup():
    init_db()


# --- Models ---
class ContactIn(BaseModel):
    full_name: str = Field(
        ...,
        validation_alias=AliasChoices("full_name", "name"),
        description="Nom complet",
    )
    email: EmailStr
    message: str
    company: Optional[str] = None


class ContactOut(BaseModel):
    ok: bool = True
    id: int


# --- Routes ---
@api_router.get("/")
async def root():
    return {"message": "Hello World"}


@api_router.post("/contact", response_model=ContactOut)
async def create_contact(payload: ContactIn):
    conn = None
    new_id = None
    try:
        conn = get_conn()
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO contacts (full_name, email, company, message)
                VALUES (%s, %s, %s, %s)
                RETURNING id;
                """,
                (payload.full_name, str(payload.email), payload.company, payload.message),
            )
            new_id = cur.fetchone()[0]
        conn.commit()

        # Email (best effort): si SMTP plante, la DB reste OK
        try:
            await send_contact_email(
                full_name=payload.full_name,
                email=str(payload.email),
                company=payload.company,
                message=payload.message,
                contact_id=new_id,
            )
        except Exception as mail_err:
            logger.exception("Email sending failed (contact saved anyway): %s", mail_err)

        return ContactOut(ok=True, id=new_id)

    except Exception as e:
        if conn:
            conn.rollback()
        logger.exception("DB error while inserting contact")
        raise HTTPException(status_code=500, detail=f"DB error: {e}")
    finally:
        if conn:
            conn.close()


@api_router.get("/contacts", response_model=List[dict])
async def list_contacts(limit: int = 50):
    conn = None
    try:
        conn = get_conn()
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                SELECT id, full_name, email, company, message, created_at
                FROM contacts
                ORDER BY created_at DESC
                LIMIT %s;
                """,
                (limit,),
            )
            rows = cur.fetchall()
        return rows
    except Exception as e:
        logger.exception("DB error while listing contacts")
        raise HTTPException(status_code=500, detail=f"DB error: {e}")
    finally:
        if conn:
            conn.close()


app.include_router(api_router)
