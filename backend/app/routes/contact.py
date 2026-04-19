from fastapi import APIRouter
from pydantic import BaseModel, EmailStr
from app.core.email import send_contact_email

router = APIRouter()

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    message: str

@router.post("/contact")
async def contact(request: ContactRequest):
    await send_contact_email(request.name, request.email, request.message)
    return {"message": "Message sent successfully!"}