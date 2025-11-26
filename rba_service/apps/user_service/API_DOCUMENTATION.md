# User Service API Documentation

**Base URL:** `http://localhost:3001` (default port)

**Authentication:** All endpoints require JWT authentication via Bearer token in headers.

---

## Profile Endpoints

### GET `/profile/`
Get user profile information.

**Input:** None (user info extracted from JWT token)

**Output:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "profileImg": "string | null",
  "alternativePhoneNo": {
    "phone": "string"
  }
}
```

---

### POST `/profile`
Create user profile.

**Input:**
```json
{
  "name": "string"
}
```

**Output:** Created profile object

---

### PATCH `/profile`
Update user profile name.

**Input:**
```json
{
  "name": "string"
}
```

**Output:** Updated profile object

---

### PUT `/profile/avatar`
Upload profile avatar image.

**Input:** 
- Form-data with field `avatar` (file)

**Output:** Updated profile with image URL

---

## Address Endpoints

### POST `/address`
Add a new address.

**Input:**
```json
{
  "label": "string",
  "lat": "string (latitude)",
  "lon": "string (longitude)",
  "address": "string",
  "landmark": "string (optional)",
  "city": "string",
  "state": "string",
  "postalCode": "string",
  "country": "string"
}
```

**Output:** Created address object

---

### GET `/address`
Get all user addresses.

**Input:** None

**Output:** Array of address objects

---

### PATCH `/address`
Update an existing address.

**Input:**
```json
{
  "addressId": "uuid",
  "label": "string",
  "lat": "string",
  "lon": "string",
  "address": "string",
  "landmark": "string (optional)",
  "city": "string",
  "state": "string",
  "postalCode": "string",
  "country": "string"
}
```

**Output:** Updated address object

---

### DELETE `/address/:id`
Delete an address.

**Input:** 
- Path parameter: `id` (address UUID)

**Output:** Success message

---

## Order Endpoints

### POST `/order/`
Place a new order.

**Input:**
```json
{
  "products": [
    {
      "id": "string (dish id)",
      "quantity": "number"
    }
  ],
  "restaurantId": "string",
  "addressId": "string",
  "extraInfo": {
    "addCutlery": "boolean (optional)",
    "note": "string (optional)",
    "spiceLevel": "LOW | MEDIUM | HIGH",
    "allergies": "string (optional)",
    "dietPreferences": "string (optional)",
    "saucePreferences": "string (optional)",
    "extraToppings": "string (optional)",
    "removeIngredients": "string (optional)",
    "contactlessDelivery": "boolean (optional)",
    "deliveryInstructions": "string (optional)",
    "ecoFriendlyPackaging": "boolean (optional)",
    "separatePackaging": "boolean (optional)",
    "occasionNote": "string (optional)"
  },
  "tip": "number",
  "paymentMethod": "CASH | CARD | UPI | WALLET",
  "promocodeId": "string"
}
```

**Output:** Order creation status

---

### POST `/order/cancel`
Cancel an order.

**Input:**
```json
{
  "orderId": "string"
}
```

**Output:** Cancellation confirmation

---

### GET `/order/:id`
Get order details.

**Input:**
- Path parameter: `id` (order UUID)

**Output:** Order details object

---

## Payment Endpoints

### POST `/payment/bill`
Get billing information for an order.

**Input:**
```json
{
  "products": [
    {
      "id": "string (dish id)",
      "quantity": "number"
    }
  ],
  "tip": "number",
  "promocodeId": "string",
  "restaurantId": "string"
}
```

**Output:**
```json
{
  "bill": {
    "subtotal": "number",
    "tax": "number",
    "discount": "number",
    "tip": "number",
    "total": "number"
  },
  "message": "string"
}
```

---

### POST `/payment/payment-order`
Create a payment order.

**Input:**
```json
{
  "requestId": "string"
}
```

**Output:**
```json
{
  "status": "SUCCESS | FAILED",
  "message": "string",
  "orderId": "string (if successful)"
}
```

---

## Internal gRPC Endpoints

### GetUser
Internal service method (gRPC) to get user details with address.

**Input:**
```json
{
  "id": "string (user id)",
  "addressId": "string"
}
```

**Output:**
```json
{
  "message": "string",
  "user": {
    "id": "string",
    "name": "string",
    "phone": "string",
    "profileImg": "string | undefined",
    "altPhone": {
      "phone": "string"
    },
    "address": {
      "label": "string",
      "landmark": "string | undefined",
      "lat": "string",
      "lon": "string",
      "state": "string",
      "city": "string",
      "country": "string",
      "address": "string",
      "postalCode": "string"
    }
  }
}
```

