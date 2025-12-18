# Payment & Ticket System API Documentation

## Phase 4: Complete Payment & QR Ticket System

### Payment Endpoints

#### 1. Simulate Payment (Testing)
```
POST /api/payments/simulate
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "bookingId": "string",
  "paymentMethod": "CARD|UPI|RAZORPAY"
}
```

**Response:**
```json
{
  "success": true,
  "payment": {
    "_id": "payment_id",
    "transactionId": "SIM_1234567890_1234",
    "status": "SUCCESS"
  },
  "booking": {
    "_id": "booking_id",
    "bookingId": "BK1234567890123",
    "qrCode": "data:image/png;base64,iVBOR...",
    "bookingStatus": "CONFIRMED",
    "paymentStatus": "COMPLETED"
  }
}
```

#### 2. Create Payment Intent (Stripe)
```
POST /api/payments/create-intent
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "bookingId": "string",
  "amount": 500
}
```

#### 3. Confirm Payment
```
POST /api/payments/confirm
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "bookingId": "string",
  "transactionId": "string",
  "paymentMethod": "CARD|UPI|RAZORPAY"
}
```

### QR Code Validation

#### Validate QR Code
```
POST /api/bookings/validate-qr
```

**Request Body:**
```json
{
  "qrData": "{\"bookingId\":\"BK123\",\"userId\":\"user_id\",...}"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Ticket validated successfully",
  "booking": {
    "bookingId": "BK1234567890123",
    "movie": "Avengers: Endgame",
    "theatre": "PVR Cinemas",
    "screen": "Screen 1",
    "showTime": "10:00",
    "seats": ["A1", "A2"],
    "scannedAt": "2025-12-18T04:05:45.471Z"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Ticket already scanned at 12/18/2025, 9:35:45 AM"
}
```

### QR Code Data Structure

The QR code contains JSON data with the following structure:

```json
{
  "bookingId": "BK1234567890123",
  "userId": "user_object_id",
  "showId": "show_object_id",
  "movieTitle": "Avengers: Endgame",
  "theatreName": "PVR Cinemas",
  "showDate": "2025-12-17T18:30:00.000Z",
  "showTime": "10:00",
  "seats": ["A1", "A2"],
  "totalAmount": 500,
  "timestamp": "2025-12-18T04:05:45.471Z"
}
```

### Complete Booking Flow

1. **Create Booking** → `POST /api/bookings`
2. **Process Payment** → `POST /api/payments/simulate`
3. **Booking Confirmed** → QR code generated automatically
4. **Ticket Validation** → `POST /api/bookings/validate-qr`

### Frontend Pages

- **Payment Page**: `/payment/:bookingId`
- **Booking Success**: `/booking-success/:bookingId`
- **My Bookings**: `/bookings`
- **QR Scanner**: `/qr-scanner` (for theatre staff)

### Features Implemented

✅ **Payment Simulation** - Mock payment processing
✅ **QR Code Generation** - Automatic QR creation on payment success
✅ **Ticket Validation** - QR scanner for theatre entry
✅ **Booking History** - User can view all bookings
✅ **Download Tickets** - Text file download with booking details
✅ **Real-time Validation** - Prevents duplicate scanning
✅ **Date Validation** - Only valid for show date
✅ **Complete Flow** - From seat selection to ticket validation

### Security Features

- JWT authentication required for all booking/payment operations
- QR codes contain encrypted booking data
- Duplicate scan prevention
- Date-based validation
- User authorization checks

### Testing

Run the payment flow test:
```bash
cd backend
node test-payment-flow.js
```

This will test the complete flow from booking creation to QR validation.