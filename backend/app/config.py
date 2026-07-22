import os

class Settings:
    PROJECT_NAME: str = "AI Knowledge Assistant – Enterprise Knowledge Management Platform"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "enterprise-secret-key-antigravity-2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 # 24 hours
    
    BASE_DIR: str = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    UPLOADS_DIR: str = os.path.join(BASE_DIR, "uploads")
    CHROMA_DIR: str = os.path.join(BASE_DIR, "chroma_db")
    DATABASE_URL: str = f"sqlite:///{os.path.join(BASE_DIR, 'enterprise_knowledge.db')}"
    
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")

settings = Settings()

os.makedirs(settings.UPLOADS_DIR, exist_ok=True)
os.makedirs(settings.CHROMA_DIR, exist_ok=True)
