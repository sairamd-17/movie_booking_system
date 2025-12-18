# 🚀 Quick Start Guide

## Prerequisites
- Node.js v16+ installed
- MongoDB Atlas account (or local MongoDB)
- Git installed

## Step-by-Step Setup

### 1. Clone & Install

```bash
# Navigate to project
cd movie_booking_system

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Backend

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.mongodb.net/movieBooking
JWT_SECRET=your_random_secret_key_min_32_chars
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_your_stripe_key
NODE_ENV=development
```

**Get MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Replace `<username>` and `<password>`

### 3. Start Backend

```bash
cd backend
npm run dev
```

✅ Backend running on `http://localhost:5000`

### 4. Start Frontend

Open new terminal:

```bash
cd frontend
npm run dev
```

✅ Frontend running on `http://localhost:3000`

## 🎯 First Steps

### Create Admin User

Use MongoDB Compass or Atlas to manually create an admin:

```javascript
{
  "name": "Admin User",
  "email": "admin@moviebook.com",
  "password": "$2a$12$...", // Use bcrypt to hash "admin123"
  "phone": "9876543210",
  "age": 30,
  "role": "ADMIN",
  "createdAt": new Date(),
  "updatedAt": new Date()
}
```

Or use this Node.js script:

```javascript
const bcrypt = require('bcryptjs');
const password = await bcrypt.hash('admin123', 12);
console.log(password); // Copy this to MongoDB
```

### Add Sample Data

**Sample Movie:**
```javascript
{
  "title": "Inception",
  "description": "A thief who steals corporate secrets...",
  "duration": 148,
  "genre": ["Action", "Sci-Fi", "Thriller"],
  "language": ["English", "Hindi"],
  "rating": "UA",
  "cast": [
    {
      "name": "Leonardo DiCaprio",
      "role": "Cobb",
      "image": "https://example.com/leo.jpg"
    }
  ],
  "poster": "https://example.com/inception-poster.jpg",
  "banner": "https://example.com/inception-banner.jpg",
  "trailer": "https://www.youtube.com/embed/YoHD9XEInc0",
  "releaseDate": new Date(),
  "status": "NOW_SHOWING"
}
```

**Sample Theatre:**
```javascript
{
  "name": "PVR Cinemas",
  "location": {
    "state": "Tamil Nadu",
    "district": "Chennai",
    "address": "Phoenix Market City",
    "pincode": "600001"
  },
  "facilities": ["Parking", "Food Court", "Wheelchair Access"],
  "contactNumber": "9876543210",
  "isActive": true
}
```

## 🧪 Testing the Application

### User Flow:
1. Go to `http://localhost:3000`
2. Click "Sign Up"
3. Create account with age > 18
4. Select location (State → District → Language)
5. Browse movies
6. Click on a movie
7. Select date and show time
8. Choose seats
9. Proceed to payment
10. Complete booking
11. View QR code

### Admin Flow:
1. Login with admin credentials
2. Click "Dashboard"
3. View analytics
4. Add movies, theatres, screens, shows

## 📝 Common Issues

### MongoDB Connection Failed
- Check if IP is whitelisted in MongoDB Atlas
- Verify username/password in connection string
- Ensure network access is configured

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 3000
npx kill-port 3000
```

### CORS Errors
- Ensure backend is running on port 5000
- Check Vite proxy configuration in `vite.config.js`

## 🎨 Customization

### Change Theme Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: '#e50914',    // Change this
  secondary: '#831010',  // Change this
}
```

### Add New Movie Genres
Edit `frontend/src/utils/constants.js`:
```javascript
export const GENRES = [
  'Action',
  'Comedy',
  // Add more...
];
```

## 📚 API Testing

Use Postman or Thunder Client:

**Login:**
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "user@example.com",
  "password": "password123"
}
```

**Get Movies:**
```
GET http://localhost:5000/api/movies?status=NOW_SHOWING&state=Tamil Nadu
```

## 🚀 Production Deployment

### Backend (Heroku/Railway/Render)
1. Push code to GitHub
2. Connect to hosting platform
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Run `npm run build` in frontend
2. Deploy `dist` folder
3. Set API base URL to backend URL

## 💡 Tips

- Use MongoDB Compass for easier database management
- Install React DevTools for debugging
- Use Postman for API testing
- Check browser console for errors
- Enable MongoDB Atlas monitoring

## 🆘 Need Help?

- Check `README.md` for detailed documentation
- Review code comments
- Check MongoDB connection
- Verify all environment variables
- Ensure both servers are running

---

**Happy Coding! 🎬**
