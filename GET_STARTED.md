# 🚀 Get Started with MovieBook

Welcome to MovieBook - Your Production-Ready Movie Ticket Booking System!

## 📋 What You Have

A complete, production-grade MERN stack application with:
- ✅ 200+ features implemented
- ✅ 30+ API endpoints
- ✅ 10 frontend pages
- ✅ 7 database models
- ✅ Full authentication & authorization
- ✅ Admin dashboard with analytics
- ✅ Payment integration ready
- ✅ QR code ticketing system
- ✅ Location-based filtering
- ✅ Real-time seat booking

## 🎯 Quick Start (3 Steps)

### Step 1: Install Dependencies

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**Manual:**
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Step 2: Configure Database

1. Create MongoDB Atlas account (free): https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Edit `backend/.env`:
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.mongodb.net/movieBooking
JWT_SECRET=your_random_secret_key_at_least_32_characters_long
```

### Step 3: Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
npm run seed    # Add sample data (first time only)
npm run dev     # Start backend server
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev     # Start frontend server
```

**Access:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🎓 Sample Credentials

After running `npm run seed`:

**Admin:**
- Email: admin@moviebook.com
- Password: admin123

**User:**
- Email: user@moviebook.com
- Password: user123

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| `README.md` | Complete project documentation |
| `QUICKSTART.md` | Detailed setup guide |
| `API_DOCUMENTATION.md` | All API endpoints |
| `PROJECT_SUMMARY.md` | Technical overview |
| `FEATURES_CHECKLIST.md` | All implemented features |

## 🎬 User Flow Demo

1. **Sign Up** → Create account with age verification
2. **Select Location** → Choose state, district, language
3. **Browse Movies** → Filter by genre, language, status
4. **Movie Details** → View cast, crew, watch trailer
5. **Select Show** → Choose date, time, theatre
6. **Book Seats** → Visual seat selection
7. **Payment** → Complete payment (simulated)
8. **Get Ticket** → QR code generated
9. **My Bookings** → View all bookings

## 👨💼 Admin Flow Demo

1. **Login** → Use admin credentials
2. **Dashboard** → View analytics and charts
3. **Add Movie** → Create new movie with details
4. **Add Theatre** → Create theatre with location
5. **Add Screen** → Configure seat layout
6. **Add Show** → Schedule movie shows
7. **View Reports** → Revenue and booking analytics

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT + bcrypt
- Stripe (payment)
- QRCode

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Axios

## 📁 Project Structure

```
movie_booking_system/
├── backend/              # Node.js + Express API
│   ├── api-function/    # Controllers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & error handling
│   └── db-connect/      # Database connection
│
├── frontend/            # React + Vite app
│   └── src/
│       ├── pages/       # Route pages
│       ├── components/  # Reusable components
│       ├── context/     # Global state
│       ├── services/    # API calls
│       └── utils/       # Constants & helpers
│
└── Documentation files
```

## 🎨 Key Features

### For Users
- Location-based movie filtering
- Visual seat selection
- QR code tickets
- Booking history
- Age-restricted content handling
- Real-time seat availability

### For Admins
- Complete content management
- Revenue analytics with charts
- User management
- Booking reports
- Show scheduling

## 🔧 Customization

### Change Theme Colors
`frontend/tailwind.config.js`:
```javascript
colors: {
  primary: '#e50914',    // Your brand color
  secondary: '#831010',  // Secondary color
}
```

### Add More Locations
`frontend/src/utils/constants.js`:
```javascript
export const STATES = ['Tamil Nadu', 'Kerala', ...];
export const DISTRICTS = { ... };
```

### Add More Genres
`frontend/src/utils/constants.js`:
```javascript
export const GENRES = ['Action', 'Comedy', ...];
```

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Whitelist your IP in MongoDB Atlas
- Check username/password in connection string
- Ensure network access is configured

### Port Already in Use
```bash
# Windows
npx kill-port 5000
npx kill-port 3000

# Mac/Linux
lsof -ti:5000 | xargs kill
lsof -ti:3000 | xargs kill
```

### CORS Errors
- Ensure backend is running on port 5000
- Check `vite.config.js` proxy settings

## 📱 Testing

### Test User Flow
1. Create account (age > 18)
2. Select location
3. Browse movies
4. Book a show
5. Complete payment
6. View booking with QR code

### Test Admin Flow
1. Login as admin
2. Add a movie
3. Add a theatre
4. Create a show
5. View analytics

## 🚀 Deployment

### Backend (Railway/Render/Heroku)
1. Push to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Run `npm run build`
2. Deploy `dist` folder
3. Set API URL environment variable

## 💡 Tips

- Use MongoDB Compass for database management
- Install React DevTools for debugging
- Use Postman for API testing
- Check browser console for errors
- Read API_DOCUMENTATION.md for endpoint details

## 🎯 Next Steps

1. ✅ Run the application
2. ✅ Test all features
3. ✅ Customize branding
4. ✅ Add your own data
5. ✅ Deploy to production
6. ✅ Add to portfolio

## 📞 Support

- Check documentation files
- Review code comments
- Test with sample data
- Verify environment variables

## 🏆 What Makes This Special

- **Production-Ready:** Not a tutorial project
- **Real Features:** Actual booking system logic
- **Clean Code:** Industry-standard practices
- **Complete:** Frontend + Backend + Database
- **Documented:** Comprehensive documentation
- **Tested:** Sample data included
- **Scalable:** Ready for growth

## 🎓 Learning Outcomes

By exploring this project, you'll understand:
- Full-stack MERN development
- RESTful API design
- Database schema design
- Authentication & authorization
- State management
- Payment integration
- Real-time features
- Production deployment

## 📈 Portfolio Ready

This project demonstrates:
- Complex business logic
- Real-world application
- Clean architecture
- Security best practices
- Modern UI/UX
- Complete documentation

---

## 🎬 Ready to Start?

```bash
# 1. Install dependencies
setup.bat  # or ./setup.sh

# 2. Configure backend/.env

# 3. Seed database
cd backend && npm run seed

# 4. Start servers
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev

# 5. Open http://localhost:3000
```

**Happy Coding! 🚀**

---

**Built with ❤️ using MERN Stack**

For detailed information, see `README.md` and other documentation files.
