# 🛍️ ShopEase – Full Stack E-commerce Application

\<p align="center">   \<img src="[https://img.shields.io/badge/React-Frontend-blue?logo=react](https://img.shields.io/badge/React-Frontend-blue?logo=react)" />   \<img src="[https://img.shields.io/badge/Python-Backend-yellow?logo=python](https://img.shields.io/badge/Python-Backend-yellow?logo=python)" />   \<img src="[https://img.shields.io/badge/Django-Framework-green?logo=django](https://img.shields.io/badge/Django-Framework-green?logo=django)" />   \<img src="[https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss)" />   \<img src="[https://img.shields.io/badge/REST-API-orange](https://img.shields.io/badge/REST-API-orange)" /> \</p>

\<p align="center">   \<b>A modern, responsive, and user-friendly online shopping platform built with React and Django.\</b> \</p>

---

## 🌟 About The Project

**ShopEase** is a full-stack e-commerce web application designed to provide a smooth and convenient online shopping experience.

Users can browse products, search for items, manage their shopping cart and wishlist, create accounts, and place orders through a responsive interface.

This project demonstrates frontend development, backend API integration, authentication, and database management.

## ✨ Features

- 🏠 **Modern Homepage** – Attractive landing page with featured products and promotional offers
- 🛒 **Shopping Cart** – Add, remove, and update product quantities
- ❤️ **Wishlist** – Save favorite products for later
- 🔍 **Product Search** – Find products easily
- 🗂️ **Product Browsing** – Explore product listings and categories
- 👤 **User Authentication** – Register and log in securely
- 🔐 **JWT Authentication** – Token-based authentication with Django REST Framework
- 🙍 **User Profile** – Access your account profile
- 📦 **Order Placement** – Submit orders through the checkout page
- 💾 **Cart & Wishlist Persistence** – Save shopping data separately for each account
- 📱 **Responsive Design** – Optimized for desktop, tablet, and mobile screens

## 🛠️ Tech Stack

| Technology               | Purpose                       |
| ------------------------ | ----------------------------- |
| ⚛️ React.js              | Frontend UI                   |
| 🟨 JavaScript            | Application logic             |
| 🎨 Tailwind CSS          | Styling and responsive design |
| 🔀 React Router          | Page navigation               |
| 🐍 Python                | Backend development           |
| 🌿 Django                | Backend framework             |
| 🔗 Django REST Framework | REST API development          |
| 🔑 Simple JWT            | Authentication                |
| 🗄️ SQLite               | Development database          |

## 📂 Project Structure

```text
ShopEase/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── api/
│   ├── manage.py
│   └── db.sqlite3
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run ShopEase locally.

### 1️⃣ Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ShopEase
```

### 2️⃣ Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

🌐 `http://localhost:5173`

### 3️⃣ Setup Backend

Open a new terminal in the project root:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install django django-cors-headers djangorestframework djangorestframework-simplejwt mysqlclient
```

Navigate to the backend:

```bash
cd backend
python manage.py migrate
python manage.py runserver
```

Backend runs at:

🔗 `http://127.0.0.1:8000`

## 📸 Screenshots

*Add screenshots of the homepage, product listing, cart, checkout, and login pages here.*

## 🔮 Future Enhancements

- 🗄️ MySQL database integration
- 💳 Online payment gateway
- 📋 Order history and tracking
- 🛠️ Admin product management
- ☁️ Live deployment

## 👩‍💻 Author

**Aishwarya Kesarkar**

🔗 [GitHub Profile](https://github.com/aishwaryakesarkar599-arch)

---

\<p align="center">
&#x20; 💙 Built with React, Django, and a passion for web development.
\</p>
