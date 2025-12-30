import re
from pathlib import Path

p = Path(__file__).resolve().parent / "server.py"
s = p.read_text(encoding="utf-8")

pattern = r"class\s+ContactIn\s*\(BaseModel\)\s*:\s*(?:.|\n)*?(?=\nclass\s|\n@|\napi_router|\nrouter|\napp|\Z)"
m = re.search(pattern, s)
if not m:
    raise SystemExit("❌ Je n'ai pas trouvé la classe ContactIn dans server.py. Copie-colle ici la partie modèles (ContactIn/ContactOut) et je te fais un patch exact.")

replacement = """class ContactIn(BaseModel):
    # Accepte 'full_name' (Swagger/ancien) ET 'name' (frontend)
    full_name: str | None = Field(default=None, description="Nom complet")
    name: str | None = Field(default=None, description="Nom (alias du nom complet)")
    email: EmailStr
    message: str

    def normalized_full_name(self) -> str:
        return (self.full_name or self.name or "").strip()
"""

s2 = s[:m.start()] + replacement + s[m.end():]
s2 = s2.replace("input.full_name", "input.normalized_full_name()")

p.write_text(s2, encoding="utf-8")
print("✅ Patch appliqué dans server.py")
