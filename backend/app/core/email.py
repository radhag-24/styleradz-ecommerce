from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
from app.core.config import settings

conf = ConnectionConfig(
    MAIL_USERNAME=settings.MAIL_USERNAME,
    MAIL_PASSWORD=settings.MAIL_PASSWORD,
    MAIL_FROM=settings.MAIL_FROM,
    MAIL_PORT=587,
    MAIL_SERVER="smtp.gmail.com",
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True
)


async def send_verification_email(email: str, token: str):
    verification_link = f"http://localhost:5173/verify-email?token={token}"

    message = MessageSchema(
        subject="Verify Your Email",
        recipients=[email],
        body=f"""
        <h2>Welcome!</h2>
        <p>Click the link below to verify your email:</p>
        <a href="{verification_link}">Verify Email</a>
        <p>This link expires in 24 hours.</p>
        """,
        subtype="html"
    )

    fm = FastMail(conf)
    await fm.send_message(message)


async def send_reset_email(email: str, token: str):
    reset_link = f"http://localhost:5173/reset-password?token={token}"

    message = MessageSchema(
        subject="Reset Your Password",
        recipients=[email],
        body=f"""
        <h2>Password Reset</h2>
        <p>Click the link below to reset your password:</p>
        <a href="{reset_link}">Reset Password</a>
        <p>This link expires in 1 hour.</p>
        """,
        subtype="html"
    )

    fm = FastMail(conf)
    await fm.send_message(message)

async def send_contact_email(name: str, email: str, message: str):
    msg = MessageSchema(
        subject=f"New Contact Message from {name}",
        recipients=[settings.CONTACT_RECEIVER_EMAIL],
        body=f"""
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 2rem; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #ff2e63;">New Message from StyleRadz Contact Form</h2>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Message:</strong></p>
            <p style="color: #555; line-height: 1.6;">{message}</p>
            <hr/>
            <p style="color: #888; font-size: 0.85rem;">Sent from StyleRadz Contact Form</p>
        </div>
        """,
        subtype="html"
    )
    fm = FastMail(conf)
    await fm.send_message(msg)