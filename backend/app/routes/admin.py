from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.product import Product
from app.schemas.product import ProductResponse
from app.core.config import settings
from jose import jwt, JWTError
from datetime import datetime, timedelta
from typing import List, Optional
import shutil
import os
from pydantic import BaseModel

class CategoryCreate(BaseModel):
    name: str


class CategoryRename(BaseModel):
    old_name: str
    new_name: str


router = APIRouter()

ALGORITHM = "HS256"
ADMIN_TOKEN_EXPIRE_HOURS = 12
PRODUCTS_DIR = "../frontend/public/products"

admin_oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/admin/login")



# ─── Create admin token ───
def create_admin_token() -> str:
    expire = datetime.utcnow() + timedelta(hours=ADMIN_TOKEN_EXPIRE_HOURS)
    return jwt.encode(
        {"sub": "admin", "role": "admin", "exp": expire},
        settings.ADMIN_SECRET_KEY,
        algorithm=ALGORITHM
    )


# ─── Verify admin token ───
def verify_admin_token(token: str = Depends(admin_oauth2_scheme)):
    try:
        payload = jwt.decode(token, settings.ADMIN_SECRET_KEY, algorithms=[ALGORITHM])
        if payload.get("role") != "admin":
            raise HTTPException(status_code=403, detail="Not authorized")
        return payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid admin token")


# ─── Admin Login ───
@router.post("/login")
def admin_login(username: str, password: str):
    if username != settings.ADMIN_USERNAME or password != settings.ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid admin credentials")
    token = create_admin_token()
    return {"admin_token": token, "token_type": "bearer"}


# ─── Get all products ───
@router.get("/products", response_model=List[ProductResponse])
def get_all_products(
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    return db.query(Product).order_by(Product.id.desc()).all()


# ─── Get all categories ───
@router.get("/categories")
def get_categories(
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    categories = db.query(Product.category).distinct().all()
    return [c[0] for c in categories]

@router.post("/categories")
def add_category(
    data: CategoryCreate,
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    return {"message": f"Category '{data.name}' ready", "name": data.name}

@router.put("/categories/rename")
def rename_category(
    data: CategoryRename,
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    # Check new name doesn't already exist
    existing = db.query(Product).filter(
        Product.category == data.new_name
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Category name already exists")

    # Update all products in this category
    db.query(Product).filter(
        Product.category == data.old_name
    ).update({"category": data.new_name})

    db.commit()
    return {"message": f"Category renamed to '{data.new_name}'"}


# ─── Add product ───
@router.post("/products", response_model=ProductResponse)
async def add_product(
    name: str = Form(...),
    description: str = Form(""),
    price: float = Form(...),
    original_price: Optional[float] = Form(None),
    category: str = Form(...),
    stock: int = Form(0),
    tag: Optional[str] = Form(None),
    is_featured: bool = Form(False),
    is_trending: bool = Form(False),
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    # Save image file
    image_filename = image.filename.replace(" ", "_")
    image_path = os.path.join(PRODUCTS_DIR, image_filename)
    os.makedirs(PRODUCTS_DIR, exist_ok=True)

    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    # Save product to DB
    new_product = Product(
        name=name,
        description=description,
        price=price,
        original_price=original_price,
        category=category,
        image=image_filename,
        stock=stock,
        tag=tag if tag else None,
        is_featured=is_featured,
        is_trending=is_trending,
    )
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product


# ─── Edit product ───
@router.put("/products/{product_id}", response_model=ProductResponse)
async def edit_product(
    product_id: int,
    name: str = Form(...),
    description: str = Form(""),
    price: float = Form(...),
    original_price: Optional[float] = Form(None),
    category: str = Form(...),
    stock: int = Form(0),
    tag: Optional[str] = Form(None),
    is_featured: bool = Form(False),
    is_trending: bool = Form(False),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Update image if new one uploaded
    if image and image.filename:
        image_filename = image.filename.replace(" ", "_")
        image_path = os.path.join(PRODUCTS_DIR, image_filename)
        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        product.image = image_filename

    product.name = name
    product.description = description
    product.price = price
    product.original_price = original_price
    product.category = category
    product.stock = stock
    product.tag = tag if tag else None
    product.is_featured = is_featured
    product.is_trending = is_trending

    db.commit()
    db.refresh(product)
    return product


# ─── Delete product ───
@router.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    admin=Depends(verify_admin_token)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}

