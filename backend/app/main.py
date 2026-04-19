from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routes.auth import router as auth_router
from app.core.config import settings
import app.models.product
from app.routes.product import router as products_router
from app.routes.contact import router as contact_router
from app.routes.admin import router as admin_router
import app.models.user
import app.models.order
from app.routes.order import router as orders_router

app = FastAPI(
    title="Auth API",
    description="Login & Registration API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
try:
    print("👉 Creating tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ Tables created and DB connected")
except Exception as e:
    print("❌ ERROR during table creation:", e)

# Routes
app.include_router(auth_router, prefix="/api")
app.include_router(products_router, prefix="/api/products")
app.include_router(contact_router, prefix="/api")
app.include_router(admin_router, prefix="/api/admin")
app.include_router(orders_router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Auth API is running"}