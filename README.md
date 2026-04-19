# StyleRadz — Full Stack E-Commerce Platform

A full-stack clothing e-commerce web application built with **FastAPI** (Python) and **React.js**.

---

## 🚀 Tech Stack

### Backend
- **FastAPI** — Python web framework
- **SQLAlchemy** — ORM for database
- **MySQL** — Database
- **JWT** — Authentication
- **Passlib + Bcrypt** — Password hashing
- **FastAPI-Mail** — Email service (Gmail SMTP)
- **Python-Jose** — JWT token handling

### Frontend
- **React.js** — UI framework
- **Vite** — Build tool
- **React Router DOM** — Navigation
- **Axios** — API calls
- **React Icons** — Icon library

---

## ✨ Features

### Customer
- Register / Login with JWT authentication
- Email verification on registration
- Forgot password / Reset password via email
- Browse products by category
- Search and filter products
- Product detail page with image gallery
- Add to Wishlist
- Add to Cart with quantity management
- Checkout with address pre-fill from profile
- Order placement with stock reduction
- Order history in profile
- Profile management (name, address, phone, city, state, pincode)

### Admin Panel
- Separate admin login (single admin credential)
- Dashboard with product stats
- Inventory management — add, edit, delete products
- Category management with rename support
- Image upload for products
- Toggle featured / trending products directly
- Low stock warnings

---

## 📁 Project Structure

```
clothing_store/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── email.py
│   │   │   └── security.py
│   │   ├── models/
│   │   │   ├── user.py
│   │   │   ├── product.py
│   │   │   └── order.py
│   │   ├── routes/
│   │   │   ├── auth.py
│   │   │   ├── products.py
│   │   │   ├── orders.py
│   │   │   ├── admin.py
│   │   │   └── contact.py
│   │   ├── schemas/
│   │   │   ├── user.py
│   │   │   ├── product.py
│   │   │   └── order.py
│   │   ├── database.py
│   │   └── main.py
│   ├── .env
│   ├── requirements.txt
│   └── venv/
│
└── frontend/
├── public/
│   └── products/        ← product images stored here
├── src/
│   ├── admin/
│   │   ├── AdminLogin.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── Inventory.jsx
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── Trending.jsx
│   │   ├── Categories.jsx
│   │   ├── Features.jsx
│   │   ├── OfferBanner.jsx
│   │   ├── VideoScroller.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Profile.jsx
│   │   ├── Shop.jsx
│   │   ├── Collections.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Wishlist.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── ResetPassword.jsx
│   │   └── VerifyEmail.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```
---

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.12+
- Node.js 18+
- MySQL

---

### Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate venv (Windows)
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt
```

Create `.env` file in `backend/`:

```env
DATABASE_URL=mysql+pymysql://root:yourpassword@127.0.0.1:3306/yourdbname
SECRET_KEY=your-secret-key
MAIL_USERNAME=yourgmail@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_FROM=yourgmail@gmail.com
CONTACT_RECEIVER_EMAIL=yourgmail@gmail.com
ALLOWED_ORIGINS=http://localhost:5173
DEBUG=True
ADMIN_USERNAME=admin
ADMIN_PASSWORD=yourpassword
ADMIN_SECRET_KEY=your-admin-secret-key
```

```bash
# Start backend
uvicorn app.main:app --reload
```

Backend runs at: `http://127.0.0.1:8000`
API Docs at: `http://127.0.0.1:8000/docs`

---

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🗄️ Database

Tables created automatically on server start via SQLAlchemy:
- `users`
- `products`
- `orders`
- `order_items`

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | MySQL connection string |
| `SECRET_KEY` | JWT secret key for users |
| `MAIL_USERNAME` | Gmail address for sending emails |
| `MAIL_PASSWORD` | Gmail app password (16 digits) |
| `MAIL_FROM` | Sender email address |
| `CONTACT_RECEIVER_EMAIL` | Email to receive contact messages |
| `ALLOWED_ORIGINS` | Frontend URL for CORS |
| `DEBUG` | Show SQL queries (True/False) |
| `ADMIN_USERNAME` | Admin panel username |
| `ADMIN_PASSWORD` | Admin panel password |
| `ADMIN_SECRET_KEY` | JWT secret key for admin |

---

## 📸 Product Images

Product images are stored in:

frontend/public/products/

Images are served directly at `/products/filename.jpg`

---

## 🛠️ API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` | Register user |
| POST | `/api/login` | Login user |
| GET | `/api/me` | Get current user |
| GET | `/api/verify-email` | Verify email |
| POST | `/api/forgot-password` | Send reset email |
| POST | `/api/reset-password` | Reset password |
| PUT | `/api/profile` | Update profile |

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/featured` | Get featured products |
| GET | `/api/products/trending` | Get trending products |
| GET | `/api/products/{id}` | Get single product |
| POST | `/api/products/by-ids` | Get products by IDs |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place order |
| GET | `/api/orders` | Get user orders |
| GET | `/api/orders/{id}` | Get single order |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/products` | Get all products |
| POST | `/api/admin/products` | Add product |
| PUT | `/api/admin/products/{id}` | Edit product |
| DELETE | `/api/admin/products/{id}` | Delete product |
| GET | `/api/admin/categories` | Get categories |
| POST | `/api/admin/categories` | Add category |
| PUT | `/api/admin/categories/rename` | Rename category |

---

## 🎨 UI Theme

- **Background:** `#0f0f0f` (Deep Black)
- **Accent 1:** `#ff2e63` (Neon Pink)
- **Accent 2:** `#08d9d6` (Cyan Blue)
- **Font:** Poppins
- **Style:** Glassmorphism + Neon Glow

---

## 📝 License

This project is for educational and portfolio purposes.

---

## 👤 Author

Built with ❤️ by **Radha G**