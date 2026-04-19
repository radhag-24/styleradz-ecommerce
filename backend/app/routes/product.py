from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.product import Product
from app.schemas.product import ProductResponse
from typing import List, Optional

router = APIRouter()


# GET all products
@router.get("/", response_model=List[ProductResponse])
def get_products(
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Product)
    if category:
        query = query.filter(Product.category == category)
    return query.all()


# GET featured products
@router.get("/featured", response_model=List[ProductResponse])
def get_featured(db: Session = Depends(get_db)):
    return db.query(Product).filter(Product.is_featured == True).all()


# GET trending products
@router.get("/trending", response_model=List[ProductResponse])
def get_trending(db: Session = Depends(get_db)):
    return db.query(Product).filter(Product.is_trending == True).all()


# GET single product
@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

# GET multiple products by IDs
@router.post("/by-ids", response_model=List[ProductResponse])
def get_products_by_ids(ids: List[int], db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.id.in_(ids)).all()
    return products