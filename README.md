# 🌿 Seva Northeast — Local Services Marketplace

> **Northeast India's first dedicated local services platform.**  
> Connecting customers with trusted service providers across all 8 NE states — Assam, Nagaland, Manipur, Meghalaya, Tripura, Mizoram, Arunachal Pradesh & Sikkim.

---

## 📌 Project Overview

Seva Northeast solves a real gap: Northeast India has high demand for local services but almost no organized platform to connect customers with providers. This marketplace enables:

- 🔍 **Location-based discovery** — Find services by city, district, or state
- 📅 **Instant booking system** — Schedule services with date/time selection
- ⭐ **Ratings & reviews** — Verified reviews from completed bookings
- 💬 **WhatsApp integration** — Direct communication with providers
- 💰 **Monetization-ready** — Commission system + featured listing ads built in

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router v6, Axios    |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB + Mongoose                  |
| Auth       | JWT (JSON Web Tokens)               |
| Images     | Cloudinary                          |
| Payments   | Razorpay (India-focused)            |
| Styling    | Custom CSS (no UI framework)        |
| Deployment | Vercel (client) + Railway (server)  |

---

## 🗂️ Project Structure

```
seva-northeast/
├── client/                   # React frontend
│   └── src/
│       ├── components/
│       │   ├── common/       # Navbar, Footer
│       │   └── services/     # ServiceCard
│       ├── context/          # AuthContext (global auth state)
│       ├── pages/            # All page components
│       ├── styles/           # Global CSS variables & resets
│       └── utils/            # API helpers, constants
│
├── server/                   # Node.js + Express backend
│   ├── models/               # Mongoose schemas
│   │   ├── User.js
│   │   ├── Service.js
│   │   ├── Booking.js
│   │   └── Review.js
│   ├── routes/               # API route handlers
│   │   ├── auth.js           # Register, login, /me
│   │   ├── services.js       # CRUD + search/filter
│   │   ├── bookings.js       # Create, status updates
│   │   ├── reviews.js        # Post & fetch reviews
│   │   ├── users.js          # Profile management
│   │   └── upload.js         # Cloudinary image upload
│   ├── middleware/
│   │   └── auth.js           # JWT protect + role authorize
│   ├── seed.js               # Sample data for development
│   └── index.js              # Express app entry point
│
├── package.json              # Root scripts (concurrently)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) — free tier)
- Git

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/seva-northeast.git
cd seva-northeast
```

### 2. Install all dependencies
```bash
npm run install-all
```

### 3. Set up environment variables
```bash
cp server/.env.example server/.env
```

Edit `server/.env` with your values:
```env
MONGO_URI=mongodb://localhost:27017/seva-northeast
JWT_SECRET=your_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

> 💡 **Minimum required:** Just `MONGO_URI` and `JWT_SECRET` to run locally. Cloudinary is only needed for image uploads.

### 4. Seed sample data (optional but recommended)
```bash
node server/seed.js
```
This creates 8 providers, 3 customers, and 8 sample services with realistic Northeast India data.

**Test accounts** (password: `password123`):
- Provider: `rajesh.borah@sevatest.com`
- Customer: `amit.kalita@sevatest.com`

### 5. Run in development
```bash
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/api/health

---

## 🔌 API Reference

### Auth
| Method | Endpoint              | Access  | Description          |
|--------|-----------------------|---------|----------------------|
| POST   | `/api/auth/register`  | Public  | Create new account   |
| POST   | `/api/auth/login`     | Public  | Login, returns JWT   |
| GET    | `/api/auth/me`        | Private | Get current user     |

### Services
| Method | Endpoint                        | Access   | Description              |
|--------|---------------------------------|----------|--------------------------|
| GET    | `/api/services`                 | Public   | Search & filter services |
| GET    | `/api/services/:id`             | Public   | Get service details      |
| POST   | `/api/services`                 | Provider | Create new service       |
| PUT    | `/api/services/:id`             | Provider | Update service           |
| DELETE | `/api/services/:id`             | Provider | Delete service           |
| GET    | `/api/services/categories/list` | Public   | List all categories      |

**Query params for GET /api/services:**
```
?category=Electrician&city=Guwahati&state=Assam
&minPrice=100&maxPrice=500&rating=4
&featured=true&search=wiring
&sortBy=rating&page=1&limit=12
```

### Bookings
| Method | Endpoint                    | Access   | Description          |
|--------|-----------------------------|----------|----------------------|
| POST   | `/api/bookings`             | Customer | Create booking       |
| GET    | `/api/bookings/my`          | Private  | Get my bookings      |
| GET    | `/api/bookings/:id`         | Private  | Get booking details  |
| PATCH  | `/api/bookings/:id/status`  | Private  | Update status        |

**Booking status flow:**
```
pending → confirmed → in-progress → completed
pending → rejected
pending/confirmed → cancelled
```

### Reviews
| Method | Endpoint                        | Access   | Description        |
|--------|---------------------------------|----------|--------------------|
| GET    | `/api/reviews/service/:id`      | Public   | Get service reviews|
| POST   | `/api/reviews`                  | Customer | Post a review      |

---

## 💡 Key Features

### 🔐 Role-based Access
Three roles: `customer`, `provider`, `admin`
- Customers can browse, book, and review
- Providers can list services, manage bookings, view dashboard
- Admins can approve services and manage the platform

### 💬 WhatsApp Integration
Every service & booking has direct WhatsApp deeplinks:
```js
`https://wa.me/91${phone}?text=${encodeURIComponent(message)}`
```
Customers can contact providers without leaving the app.

### 💰 Monetization
- **Commission (10%)** — Auto-calculated on every booking in `Booking.js`
- **Featured listings** — `isFeatured: true` + `featuredUntil` date on services
- **Razorpay integration** — Payment fields ready in Booking model

### 📍 NE India Focus
- All 8 NE states pre-configured with districts and major cities
- Northeast-specific categories and pricing (in INR)
- WhatsApp-first approach suited to NE India internet usage patterns

---

## 🚢 Deployment

### Option 1: Vercel + Railway (Recommended — Free)
1. Push to GitHub
2. Deploy `server/` to [Railway](https://railway.app) — add MongoDB plugin
3. Deploy `client/` to [Vercel](https://vercel.com) — set `REACT_APP_API_URL`

### Option 2: Single VPS (DigitalOcean / AWS EC2)
```bash
# Build frontend
cd client && npm run build

# Serve with Express static + PM2
pm2 start server/index.js --name seva-api
```

---

## 📈 Roadmap

- [ ] Admin panel for approving services
- [ ] Razorpay payment gateway integration
- [ ] Push notifications for booking updates
- [ ] Provider verification with Aadhaar/PAN
- [ ] Google Maps location picker
- [ ] Mobile app (React Native)
- [ ] SMS OTP via MSG91 / Twilio
- [ ] Multi-language support (Assamese, Bodo)

---

## 🤝 Contributing

Pull requests are welcome! For major changes, open an issue first.

1. Fork the repo
2. Create your branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add some feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

MIT — free to use for personal and commercial projects.

---

**Made with ❤️ in Assam** 🌿
