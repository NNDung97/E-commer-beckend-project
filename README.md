
---

# 🔵 **Backend README (`backend/README.md`)**

```md
# 🛠️ E-Commerce Backend API

## 📌 Giới thiệu
Backend RESTful API cho hệ thống E-Commerce, xử lý logic nghiệp vụ, xác thực người dùng và quản lý dữ liệu.

---

## 🚀 Công nghệ sử dụng
- Node.js / ExpressJS
- JavaScript
- MySQL

---

## 🔐 Authentication
- JWT (JSON Web Token)
- OAuth 2.0
- Bcrypt (hash password)

---

## ⚙️ Chức năng

### 👤 User
- Đăng ký / Đăng nhập
- Xác thực JWT

### 🛒 Product
- CRUD sản phẩm
- Lấy danh sách / chi tiết sản phẩm

### 📦 Order
- Tạo đơn hàng
- Quản lý trạng thái đơn hàng

---

## 📂 Cấu trúc thư mục
src/
│── auth/
│── users/
│── products/
│── orders/
│── common/
└── main.ts


---

## 🔧 Cài đặt

```bash
npm install

▶️ Chạy project
npm run start:dev
🔐 Biến môi trường (.env)
SHOPNAME=CheeseFamilyShop
SHOPURL=http://localhost:3000
FRONTEND_URL=http://localhost:5173
PORT=3000

DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=yourpassword
DB_NAME=yourdb

JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your-refresh_secret_key
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

JWT_EMAIL_SECRET=your-secret-email-token
JWT_EMAIL_EXPIRES_IN=1d
EMAIL_USER=.
EMAIL_PASS=.

GOOGLE_CLIENT_ID=.

PAYPAL_CLIENT_ID=.
PAYPAL_CLIENT_SECRET=.
PAYPAL_MODE=.
🌍 API Endpoints
Method	Endpoint	Mô tả
POST	/auth/register	Đăng ký
POST	/auth/login	Đăng nhập
GET	/products	Lấy sản phẩm
GET	/products/:id	Chi tiết
POST	/orders	Tạo đơn
...
📌 Tính năng nâng cao (optional)
Refresh Token
Role-based Authorization (Admin/User)
Upload file (Cloudinary)
Swagger API Docs
📄 License

MIT