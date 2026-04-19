from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.order import Order, OrderItem
from app.models.product import Product
from app.schemas.order import OrderCreate, OrderResponse
from app.core.security import get_current_user
from app.models.user import User
from typing import List

router = APIRouter()


# 🚀 PLACE ORDER
@router.post("/orders", response_model=OrderResponse)
def place_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 1️⃣ Validate stock and calculate total
    total = 0
    order_items_data = []

    for item in order_data.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()

        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Product {item.product_id} not found"
            )

        if product.stock < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {product.name}. Available: {product.stock}"
            )

        total += float(product.price) * item.quantity
        order_items_data.append({
            "product_id": product.id,
            "name": product.name,
            "price": float(product.price),
            "quantity": item.quantity,
            "image": product.image,
        })

    # 2️⃣ Calculate shipping
    shipping = 0 if total >= 999 else 99
    grand_total = total + shipping

    # 3️⃣ Create order
    new_order = Order(
        user_id=current_user.id,
        total=total,
        shipping=shipping,
        grand_total=grand_total,
        payment_method=order_data.payment_method,
        status="placed",
        address=order_data.address,
        city=order_data.city,
        state=order_data.state,
        pincode=order_data.pincode,
        phone=order_data.phone,
    )
    db.add(new_order)
    db.flush()  # get order id without committing

    # 4️⃣ Create order items + reduce stock
    for item_data in order_items_data:
        order_item = OrderItem(
            order_id=new_order.id,
            **item_data
        )
        db.add(order_item)

        # Reduce stock
        db.query(Product).filter(
            Product.id == item_data["product_id"]
        ).update({"stock": Product.stock - item_data["quantity"]})

    db.commit()
    db.refresh(new_order)
    return new_order


# 🚀 GET USER ORDERS
@router.get("/orders", response_model=List[OrderResponse])
def get_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    orders = db.query(Order).filter(
        Order.user_id == current_user.id
    ).order_by(Order.created_at.desc()).all()
    return orders


# 🚀 GET SINGLE ORDER
@router.get("/orders/{order_id}", response_model=OrderResponse)
def get_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = db.query(Order).filter(
        Order.id == order_id,
        Order.user_id == current_user.id
    ).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order