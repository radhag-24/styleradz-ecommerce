from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    MAIL_USERNAME: str
    MAIL_PASSWORD: str
    MAIL_FROM: str
    CONTACT_RECEIVER_EMAIL: str  
    ALLOWED_ORIGINS: List[str] = ["http://localhost:5173"]
    DEBUG: bool = False
        # Admin
    ADMIN_USERNAME: str
    ADMIN_PASSWORD: str
    ADMIN_SECRET_KEY: str

    class Config:
        env_file = ".env"

settings = Settings()