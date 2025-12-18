# 📡 API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### 1. User Signup
**POST** `/auth/signup`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "age": 25,
  "location": {
    "state": "Tamil Nadu",
    "district": "Chennai"
  }
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25,
    "role": "USER",
    "location": {
      "state": "Tamil Nadu",
      "district": "Chennai"
    }
  }
}
```

### 2. User Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as signup

### 3. Get Current User
**GET** `/auth/me` 🔒

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25,
    "role": "USER"
  }
}
```

---

## 🎬 Movie Endpoints

### 1. Get All Movies
**GET** `/movies`

**Query Parameters:**
- `status` - NOW_SHOWING | UPCOMING | ENDED
- `language` - Tamil | Hindi | English | etc.
- `genre` - Action | Comedy | Drama | etc.
- `search` - Search by title
- `state` - Filter by state
- `district` - Filter by district

**Example:**
```
GET /movies?status=NOW_SHOWING&language=Tamil&state=Tamil Nadu&district=Chennai
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "movies": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Inception",
      "description": "A thief who steals corporate secrets...",
      "duration": 148,
      "genre": ["Action", "Sci-Fi", "Thriller"],
      "language": ["English", "Hindi", "Tamil"],
      "rating": "UA",
      "poster": "https://example.com/poster.jpg",
      "banner": "https://example.com/banner.jpg",
      "trailer": "https://youtube.com/embed/...",
      "releaseDate": "2023-01-15T00:00:00.000Z",
      "status": "NOW_SHOWING"
    }
  ]
}
```

### 2. Get Movie by ID
**GET** `/movies/:id`

**Response:**
```json
{
  "success": true,
  "movie": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Inception",
    "description": "...",
    "cast": [
      {
        "name": "Leonardo DiCaprio",
        "role": "Cobb",
        "image": "https://example.com/leo.jpg"
      }
    ],
    "crew": [
      {
        "name": "Christopher Nolan",
        "role": "Director"
      }
    ]
  }
}
```

### 3. Get Movie Shows
**GET** `/movies/:movieId/shows`

**Query Parameters:**
- `date` - YYYY-MM-DD format
- `state` - State name
- `district` - District name

**Example:**
```
GET /movies/65a1b2c3d4e5f6g7h8i9j0k1/shows?date=2024-01-15&state=Tamil Nadu&district=Chennai
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "shows": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "movie": { /* movie object */ },
      "theatre": {
        "_id": "...",
        "name": "PVR Cinemas",
        "location": {
          "state": "Tamil Nadu",
          "district": "Chennai",
          "address": "Phoenix Market City"
        }
      },
      "screen": {
        "_id": "...",
        "name": "Screen 1",
        "screenType": "2D"
      },
      "date": "2024-01-15T00:00:00.000Z",
      "startTime": "10:00",
      "endTime": "12:30",
      "language": "English",
      "availableSeats": 150
    }
  ]
}
```

---

## 🎟️ Booking Endpoints

### 1. Create Booking
**POST** `/bookings` 🔒

**Body:**
```json
{
  "showId": "65a1b2c3d4e5f6g7h8i9j0k1",
  "seats": [
    {
      "row": "A",
      "column": 5,
      "seatNumber": "A5",
      "category": "Premium",
      "price": 300
    },
    {
      "row": "A",
      "column": 6,
      "seatNumber": "A6",
      "category": "Premium",
      "price": 300
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "user": "65a1b2c3d4e5f6g7h8i9j0k1",
    "show": "65a1b2c3d4e5f6g7h8i9j0k1",
    "seats": [...],
    "totalAmount": 600,
    "bookingStatus": "PENDING",
    "paymentStatus": "PENDING",
    "bookingId": "BK1705123456789"
  },
  "message": "Booking created successfully"
}
```

### 2. Confirm Booking
**POST** `/bookings/:bookingId/confirm` 🔒

**Response:**
```json
{
  "success": true,
  "booking": {
    "_id": "...",
    "bookingStatus": "CONFIRMED",
    "paymentStatus": "COMPLETED",
    "qrCode": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
    "show": { /* populated show with movie, theatre, screen */ }
  }
}
```

### 3. Get User Bookings
**GET** `/bookings` 🔒

**Response:**
```json
{
  "success": true,
  "count": 5,
  "bookings": [
    {
      "_id": "...",
      "bookingId": "BK1705123456789",
      "show": {
        "movie": { /* movie details */ },
        "theatre": { /* theatre details */ },
        "screen": { /* screen details */ },
        "date": "2024-01-15T00:00:00.000Z",
        "startTime": "10:00"
      },
      "seats": [...],
      "totalAmount": 600,
      "bookingStatus": "CONFIRMED",
      "qrCode": "data:image/png;base64,..."
    }
  ]
}
```

### 4. Cancel Booking
**DELETE** `/bookings/:id` 🔒

**Response:**
```json
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

### 5. Validate QR Code
**POST** `/bookings/validate-qr`

**Body:**
```json
{
  "bookingId": "BK1705123456789"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Ticket validated successfully",
  "booking": { /* booking details */ }
}
```

---

## 💳 Payment Endpoints

### 1. Create Payment Intent
**POST** `/payments/create-intent` 🔒

**Body:**
```json
{
  "bookingId": "65a1b2c3d4e5f6g7h8i9j0k1",
  "amount": 600
}
```

**Response:**
```json
{
  "success": true,
  "clientSecret": "pi_3MtwBwLkdIwHu7ix28a3tqPa_secret_YrKJUKribcBjcG8HVhfZluoGH",
  "paymentIntentId": "pi_3MtwBwLkdIwHu7ix28a3tqPa"
}
```

### 2. Confirm Payment
**POST** `/payments/confirm` 🔒

**Body:**
```json
{
  "bookingId": "65a1b2c3d4e5f6g7h8i9j0k1",
  "transactionId": "TXN1705123456789",
  "paymentMethod": "STRIPE"
}
```

**Response:**
```json
{
  "success": true,
  "payment": {
    "_id": "...",
    "booking": "...",
    "amount": 600,
    "transactionId": "TXN1705123456789",
    "status": "SUCCESS"
  },
  "message": "Payment successful"
}
```

### 3. Get Payment History
**GET** `/payments` 🔒

**Response:**
```json
{
  "success": true,
  "count": 3,
  "payments": [
    {
      "_id": "...",
      "booking": {
        "show": {
          "movie": { /* movie details */ },
          "theatre": { /* theatre details */ }
        }
      },
      "amount": 600,
      "transactionId": "TXN1705123456789",
      "status": "SUCCESS",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

## 👨💼 Admin Endpoints

All admin endpoints require `role: ADMIN`

### Movie Management

#### Create Movie
**POST** `/admin/movies` 🔒👑

**Body:**
```json
{
  "title": "Inception",
  "description": "A thief who steals...",
  "duration": 148,
  "genre": ["Action", "Sci-Fi"],
  "language": ["English", "Hindi"],
  "rating": "UA",
  "cast": [
    {
      "name": "Leonardo DiCaprio",
      "role": "Cobb",
      "image": "https://example.com/leo.jpg"
    }
  ],
  "poster": "https://example.com/poster.jpg",
  "releaseDate": "2024-01-15",
  "status": "NOW_SHOWING"
}
```

#### Update Movie
**PUT** `/admin/movies/:id` 🔒👑

#### Delete Movie
**DELETE** `/admin/movies/:id` 🔒👑

### Theatre Management

#### Create Theatre
**POST** `/admin/theatres` 🔒👑

**Body:**
```json
{
  "name": "PVR Cinemas",
  "location": {
    "state": "Tamil Nadu",
    "district": "Chennai",
    "address": "Phoenix Market City",
    "pincode": "600042"
  },
  "facilities": ["Parking", "Food Court"],
  "contactNumber": "9876543210"
}
```

#### Get All Theatres
**GET** `/admin/theatres` 🔒👑

#### Update Theatre
**PUT** `/admin/theatres/:id` 🔒👑

#### Delete Theatre
**DELETE** `/admin/theatres/:id` 🔒👑

### Screen Management

#### Create Screen
**POST** `/admin/screens` 🔒👑

**Body:**
```json
{
  "name": "Screen 1",
  "theatre": "65a1b2c3d4e5f6g7h8i9j0k1",
  "seatLayout": {
    "rows": 10,
    "columns": 15,
    "categories": [
      {
        "name": "Premium",
        "price": 300,
        "rows": ["A", "B", "C"]
      },
      {
        "name": "Gold",
        "price": 200,
        "rows": ["D", "E", "F"]
      }
    ]
  },
  "totalSeats": 150,
  "screenType": "2D"
}
```

#### Update Screen
**PUT** `/admin/screens/:id` 🔒👑

#### Delete Screen
**DELETE** `/admin/screens/:id` 🔒👑

### Show Management

#### Create Show
**POST** `/admin/shows` 🔒👑

**Body:**
```json
{
  "movie": "65a1b2c3d4e5f6g7h8i9j0k1",
  "theatre": "65a1b2c3d4e5f6g7h8i9j0k1",
  "screen": "65a1b2c3d4e5f6g7h8i9j0k1",
  "date": "2024-01-15",
  "startTime": "10:00",
  "endTime": "12:30",
  "language": "English"
}
```

#### Update Show
**PUT** `/admin/shows/:id` 🔒👑

#### Delete Show
**DELETE** `/admin/shows/:id` 🔒👑

### Analytics

#### Get Analytics
**GET** `/admin/analytics` 🔒👑

**Response:**
```json
{
  "success": true,
  "analytics": {
    "totalUsers": 150,
    "totalBookings": 450,
    "totalRevenue": 135000,
    "dailyRevenue": [
      {
        "_id": "2024-01-15",
        "revenue": 12000,
        "bookings": 40
      }
    ],
    "movieWiseRevenue": [
      {
        "_id": "Inception",
        "revenue": 45000,
        "bookings": 150
      }
    ]
  }
}
```

#### Get All Bookings
**GET** `/admin/bookings` 🔒👑

#### Get All Users
**GET** `/admin/users` 🔒👑

---

## 🚨 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin only."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## 📝 Notes

- 🔒 = Requires authentication
- 👑 = Requires admin role
- All dates in ISO 8601 format
- All times in 24-hour format (HH:MM)
- Amounts in INR (Indian Rupees)

---

## 🧪 Testing with Postman

1. Import collection
2. Set base URL variable: `{{baseUrl}} = http://localhost:5000/api`
3. Login to get token
4. Set token in collection variables: `{{token}}`
5. Use `{{token}}` in Authorization header

---

**API Version:** 1.0.0  
**Last Updated:** January 2024
