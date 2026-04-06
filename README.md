# ShopHub

ShopHub is a full-stack e-commerce project with a React + Vite frontend and an Express + MongoDB backend. This version focuses on stability first: broken routes were completed, incomplete UI flows were connected, backend validation was tightened, and the storefront was cleaned up into a more consistent experience.

## What Is Working

### Frontend
- Refined home page and product catalog UI
- Product detail page with ratings and review submission
- Cart and checkout flow
- Authentication with session restore
- Wishlist page and synced wishlist state
- Orders page with status, totals, and shipping details
- Responsive navigation and local toast notifications

### Backend
- Authentication routes with JWT
- Product listing, search, filter, sort, create, update, and delete
- Review create, list, update, and delete flow
- Wishlist add, remove, and fetch flow
- Order creation with server-side total calculation
- Stock validation and stock deduction on order creation
- Safer upload handling and improved app startup/config loading

## Tech Stack

### Client
- React
- Vite
- React Router
- Redux Toolkit
- Axios
- Tailwind CSS
- Lucide React

### Server
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer
- Helmet
- CORS
- Express Rate Limit
- Express Mongo Sanitize

## Project Structure

```text
test1/
├─ client/
│  ├─ public/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ pages/
│  │  ├─ services/
│  │  ├─ store/
│  │  └─ utils/
│  └─ package.json
├─ server/
│  ├─ public/images/
│  ├─ src/
│  │  ├─ config/
│  │  ├─ controllers/
│  │  ├─ middleware/
│  │  ├─ models/
│  │  ├─ routes/
│  │  └─ utils/
│  └─ package.json
└─ README.md
```

## Setup

### 1. Install dependencies

Backend:

```bash
cd server
npm install
```

Frontend:

```bash
cd client
npm install
```

### 2. Configure environment variables

Server `.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key-change-in-production-2024-minimum-32-characters
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

Client `.env`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. Start the app

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

## Available Scripts

### Client
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run preview`

### Server
- `npm run dev`
- `npm start`

## Main Routes

### Frontend
- `/`
- `/products`
- `/products/:id`
- `/cart`
- `/checkout`
- `/login`
- `/register`
- `/wishlist`
- `/orders`
- `/admin`

### API
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/products`
- `GET /api/v1/products/:id`
- `POST /api/v1/products`
- `PUT /api/v1/products/:id`
- `DELETE /api/v1/products/:id`
- `POST /api/v1/orders`
- `GET /api/v1/orders`
- `GET /api/v1/orders/:id`
- `PUT /api/v1/orders/:id/status`
- `GET /api/v1/reviews/product/:productId`
- `POST /api/v1/reviews`
- `DELETE /api/v1/reviews/:id`
- `GET /api/v1/wishlist`
- `POST /api/v1/wishlist/:productId`
- `DELETE /api/v1/wishlist/:productId`

## Notes

- Order totals are now calculated on the server instead of trusting the client payload.
- Wishlist membership checks were fixed to work correctly with MongoDB `ObjectId` values.
- Product upload paths are created safely and old uploaded images are cleaned up correctly.
- The admin backend endpoints exist, but the frontend admin area is still a placeholder landing page rather than a full dashboard.

## Verification

These checks were run after the changes:

- `client`: `npm run build`
- `client`: `npm run lint`
- `server`: app import smoke test (`require('./src/app')`)
