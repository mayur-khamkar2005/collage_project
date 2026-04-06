# Quick Start Guide

## Prerequisites
- Node.js installed (v16+)
- MongoDB installed and running locally
- Modern web browser

## Step-by-Step Setup

### 1. Install MongoDB
Make sure MongoDB is installed and running on your system:
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **Mac**: `brew install mongodb-community` then `brew services start mongodb-community`
- **Linux**: Follow your distro's MongoDB installation guide

Verify MongoDB is running:
```bash
mongosh
# Should connect successfully
```

### 2. Setup Backend

Open a terminal and run:
```bash
cd server
npm install
```

The `.env` file is already created with default values. **IMPORTANT**: Change the `JWT_SECRET` in production!

Start the backend server:
```bash
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### 3. Setup Frontend

Open another terminal and run:
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### 4. Access the Application

Open your browser and go to: **http://localhost:5173**

## Testing the Application

### 1. Create an Admin User
You'll need to manually create an admin user in MongoDB:

```bash
mongosh
use ecommerce
db.users.insertOne({
  name: "Admin User",
  email: "admin@shophub.com",
  password: "$2a$12$LJ3m4ys3Lk3Ry8Z9XWqNzuPdRbYJjCmYqKj7jF8kF9z0K3qK8qYmG", // "admin123"
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or register a normal user through the UI and update their role:
```bash
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

### 2. Add Products
1. Login as admin
2. Navigate to `/admin` (admin panel is a placeholder - you can use Postman/Thunder Client)
3. Or use Postman to create products:

**Create Product via Postman:**
```
POST http://localhost:5000/api/v1/products
Headers:
  Authorization: Bearer YOUR_JWT_TOKEN
  Content-Type: multipart/form-data

Body (form-data):
  name: "Sample Product"
  description: "This is a sample product description"
  price: 99.99
  category: "electronics"
  stock: 50
  image: [Select an image file]
```

### 3. Test User Flow
1. **Register** a new account
2. **Browse** products on the home page
3. **Filter** products by category, price, search
4. **View** product details
5. **Add** products to cart
6. **Update** cart quantities
7. **Checkout** (requires login)
8. **View** order confirmation

## Common Issues & Solutions

### MongoDB Connection Error
**Error**: `MongoServerError: connect ECONNREFUSED`
**Solution**: Make sure MongoDB is running
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
**Error**: `EADDRINUSE: address already in use`
**Solution**: Kill the process or change port in `.env`
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### CORS Error
**Error**: CORS policy blocking requests
**Solution**: Ensure backend is running on port 5000 and frontend on 5173

### Token Expired
**Solution**: Logout and login again. Token expires in 7 days by default.

## API Testing with Postman/Thunder Client

### Register User
```http
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```http
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Products
```http
GET http://localhost:5000/api/v1/products
```

### Create Product (Admin Only)
```http
POST http://localhost:5000/api/v1/products
Authorization: Bearer YOUR_TOKEN
Content-Type: multipart/form-data

name: "Product Name"
description: "Description"
price: 99.99
category: "electronics"
stock: 100
image: [file]
```

## Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure MongoDB Atlas or production DB
4. Update CORS origin in `server/src/app.js`
5. Deploy to Heroku, Railway, or DigitalOcean

### Frontend
1. Build the app: `npm run build`
2. Deploy the `dist` folder to Vercel, Netlify, or your hosting

## Next Steps

1. Add more products through admin panel or API
2. Customize categories in `ProductList.jsx`
3. Add your own branding and logo
4. Implement payment gateway (Stripe recommended)
5. Add email notifications
6. Enhance admin dashboard

## Support

If you encounter any issues:
1. Check the console for error messages
2. Verify MongoDB is running
3. Ensure both servers are running
4. Check `.env` configuration
5. Clear browser cache and localStorage

Happy coding! 🚀
