# 🌯 Oqtepa Lavash — Full Stack

Full stack fast-food website inspired by Oqtepa Lavash: React + Redux frontend and a Node.js / Express / MongoDB REST API with JWT auth and image upload.

🔗 **Live demo:** [oqtepa-lavash-kappa.vercel.app](https://oqtepa-lavash-kappa.vercel.app)  
⚙️ **API:** [oqtepa-lavash-api.onrender.com](https://oqtepa-lavash-api.onrender.com) _(free Render instance — the first request may take ~50 s to wake up)_


![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white) ![Redux](https://img.shields.io/badge/Redux-764ABC?style=flat-square&logo=redux&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)

## ✨ Features

- Product catalogue, product details, cart and favourites (Redux)
- Pages: Home, About, Branches, Contact, Profile and language selector (UZ / RU / EN)
- REST API with full CRUD for products and users
- Password hashing with bcrypt, JWT-based auth middleware, Joi validation
- Image upload with Multer

## 🚀 Getting Started

```bash
git clone https://github.com/DevShohruhmirzo/oqtepa-lavash.git
cd oqtepa-lavash
# backend
cd backend
cp .env.example .env   # fill in your values
npm install
npm start

# frontend (new terminal)
cd frontend
npm install
npm start
```

## 📁 Project Structure

```
backend/
├── middleware/  (auth, uploader)
├── models/      (productSchema, userSchema)
├── router/      (products, user)
└── index.js
frontend/
└── src/ (api, components, router, static)
```

## 👤 Author

**Shohruhmirzo Nomonjonov** — [GitHub](https://github.com/DevShohruhmirzo) · [Telegram](https://t.me/Shohruhmirzo03)
