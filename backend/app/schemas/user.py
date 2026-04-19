from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# 🔹 Base schema (common fields)
class UserBase(BaseModel):
    name: str
    email: EmailStr


# 🔹 Register request schema (input)
class UserCreate(UserBase):
    password: str


# 🔹 Response schema (output)
class UserResponse(UserBase):
    id: int
    is_active: bool
    is_verified: bool
    created_at: datetime
    phone: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None

    class Config:
        from_attributes = True   # for SQLAlchemy (VERY IMPORTANT)


# 🔹 Add these two new schemas
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# 🔹 New schema for profile update
class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None