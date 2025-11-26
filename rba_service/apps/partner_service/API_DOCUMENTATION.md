# Partner Service API Documentation

**Base URL:** `http://localhost:3002` (default port)

**Authentication:** All endpoints require JWT authentication via Bearer token in headers.

**Note:** Order endpoints require partner verification (PartnerVerifiedGuard).

---

## Profile Endpoints

### POST `/profile`
Create partner profile.

**Input:**
```json
{
  "name": "string",
  "dob": "string",
  "address": "string",
  "postalCode": "number",
  "city": "string",
  "state": "string",
  "country": "string",
  "vehicleType": "string",
  "description": "string",
  "vehicleNumber": "string (4-12 characters)"
}
```

**Output:** Created partner profile object

---

### GET `/profile`
Get partner profile information.

**Input:** None (user info extracted from JWT token)

**Output:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "dob": "string",
  "profileImage": "string | null",
  "vehicle": {
    "vehicleType": "string",
    "vehicleNumber": "string",
    "vehicleImage": "string | null",
    "description": "string"
  }
}
```

---

### PATCH `/profile`
Update partner profile.

**Input:**
```json
{
  "name": "string",
  "dob": "string",
  "address": "string",
  "postalCode": "number",
  "city": "string",
  "state": "string",
  "country": "string",
  "vehicleType": "string",
  "description": "string",
  "vehicleNumber": "string"
}
```

**Output:** Updated profile object

---

### PUT `/profile/avatar`
Update partner profile image.

**Input:**
- Form-data with field `file` (image file)

**Output:** Updated profile with image URL

---

### PUT `/profile/vehicle/image`
Update vehicle image.

**Input:**
- Form-data with field `file` (image file)

**Output:** Updated vehicle with image URL

---

## Order Endpoints

**Note:** All order endpoints require partner verification.

### POST `/orders/accepted`
Accept an order.

**Input:**
```json
{
  "orderId": "string"
}
```

**Output:** Order acceptance confirmation

---

### POST `/orders/cancel`
Cancel an order (partner-initiated).

**Input:**
```json
{
  "orderId": "string"
}
```

**Output:** Order cancellation confirmation

---

### POST `/orders/reject`
Reject an order.

**Input:**
```json
{
  "orderId": "string"
}
```

**Output:** Order rejection confirmation

---

### POST `/orders/pickedup`
Mark order as picked up.

**Input:**
```json
{
  "orderId": "string"
}
```

**Output:** Pickup confirmation

---

### POST `/orders/delivered`
Mark order as delivered.

**Input:**
```json
{
  "orderId": "string"
}
```

**Output:** Delivery confirmation

---

## Payment Endpoints

### POST `/payment/:id/verify`
Manually verify payment for an order.

**Input:**
- Path parameter: `id` (request/payment ID)

**Output:** Payment verification status

---

### GET `/payment/:id`
Get payment/order details.

**Input:**
- Path parameter: `id` (order ID)

**Output:** Order and payment details

---

## Internal gRPC Endpoints

### GetPartner
Internal service method (gRPC) to get partner details.

**Input:**
```json
{
  "id": "string (partner id)"
}
```

**Output:**
```json
{
  "message": "string",
  "partner": {
    "id": "string",
    "name": "string",
    "phone": "string",
    "profileImage": "string | undefined",
    "dob": "string",
    "vehicle": {
      "vehicleImage": "string | undefined",
      "vehicleNumber": "string",
      "vehicleType": "string",
      "description": "string"
    }
  }
}
```

