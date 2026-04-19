from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from decimal import Decimal

class ProductResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    price: Decimal
    original_price: Optional[Decimal]
    category: str
    image: Optional[str]
    stock: int
    tag: Optional[str]
    is_featured: bool
    is_trending: bool
    created_at: datetime

    class Config:
        from_attributes = True