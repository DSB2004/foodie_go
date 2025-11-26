# Restaurants Service API Documentation

**Base URL:** `http://localhost:3002` (default port)

**Authentication:** All endpoints require JWT authentication via Bearer token in headers.

**Authorization:** Most endpoints require `RESTAURANT` role.

---

## Restaurant Endpoints

### POST `/restaurant/admin/create`
Create a new restaurant account.

**Authorization:** `RESTAURANT` role required

**Input:**
```json
{
  "name": "string",
  "description": "string (optional)",
  "cuisine": "INDIAN | ITALIAN | CHINESE | MEXICAN | JAPANESE | THAI | AMERICAN | CONTINENTAL",
  "foodType": "VEG | NON_VEG | VEGAN",
  "address": "string",
  "lat": "string",
  "lon": "string",
  "landmark": "string (optional)",
  "postalCode": "string",
  "city": "string",
  "state": "string",
  "phoneNo": "string",
  "website": "string (URL, optional)",
  "alternativePhoneNo": "string (optional)"
}
```

**Output:** Created restaurant object

---

### PATCH `/restaurant/admin/:id`
Update restaurant information.

**Authorization:** `RESTAURANT` role required

**Input:**
- Path parameter: `id` (restaurant UUID)
- Body:
```json
{
  "name": "string (optional)",
  "description": "string (optional)",
  "cuisine": "INDIAN | ITALIAN | CHINESE | MEXICAN | JAPANESE | THAI | AMERICAN | CONTINENTAL (optional)",
  "foodType": "VEG | NON_VEG | VEGAN (optional)",
  "phoneNo": "string (optional)",
  "website": "string (URL, optional)",
  "alternativePhoneNo": "string (optional)"
}
```

**Output:** Updated restaurant object

---

### POST `/restaurant/admin/activation`
Activate or deactivate restaurant.

**Authorization:** `RESTAURANT` role required

**Input:**
```json
{
  "id": "string (restaurant id)",
  "isActive": "boolean"
}
```

**Output:** Activation status

---

### POST `/restaurant/bank-details`
Add or update bank details.

**Authorization:** `RESTAURANT` role required

**Input:**
```json
{
  "restaurantId": "string",
  "accountNumber": "string",
  "IFSC_code": "string",
  "bankName": "string"
}
```

**Output:** Bank details confirmation

---

## Dish Endpoints

### POST `/dish/create`
Create a new dish.

**Authorization:** `RESTAURANT` role required

**Input:**
```json
{
  "restaurantId": "uuid",
  "name": "string",
  "description": "string (optional)",
  "price": "number",
  "category": "STARTER | MAIN_COURSE | DESSERT | BEVERAGE | SNACK | SALAD | SOUP",
  "foodType": "VEG | NON_VEG | VEGAN"
}
```

**Output:** Created dish object

---

### GET `/dish/:id`
Get dish details.

**Input:**
- Path parameter: `id` (dish UUID)

**Output:**
```json
{
  "id": "string",
  "name": "string",
  "description": "string | null",
  "price": "number",
  "category": "string",
  "foodType": "string",
  "isAvailable": "boolean",
  "restaurantId": "string"
}
```

---

### PATCH `/dish/:id`
Update dish information.

**Authorization:** `RESTAURANT` role required

**Input:**
- Path parameter: `id` (dish UUID)
- Body:
```json
{
  "name": "string (optional)",
  "description": "string (optional)",
  "price": "number (optional)",
  "category": "STARTER | MAIN_COURSE | DESSERT | BEVERAGE | SNACK | SALAD | SOUP (optional)",
  "foodType": "VEG | NON_VEG | VEGAN (optional)"
}
```

**Output:** Updated dish object

---

### DELETE `/dish/:id`
Delete a dish.

**Authorization:** `RESTAURANT` role required

**Input:**
- Path parameter: `id` (dish UUID)

**Output:** Deletion confirmation

---

### POST `/dish/availability`
Update dish availability.

**Authorization:** `RESTAURANT` role required

**Input:**
```json
{
  "dishId": "uuid",
  "isAvailable": "boolean"
}
```

**Output:** Availability update confirmation

---

### POST `/dish/update-price`
Update dish price.

**Authorization:** `RESTAURANT` role required

**Input:**
```json
{
  "dishId": "uuid",
  "price": "number"
}
```

**Output:** Price update confirmation

---

## Promo Code Endpoints

### GET `/promo`
Get promocodes for a restaurant.

**Input:**
- Query parameters:
  - `restaurantId`: string (required)
  - `userId`: string (optional)

**Output:** Array of promocode objects

---

### PATCH `/promo/:id`
Update a promocode.

**Input:**
- Path parameter: `id` (promocode UUID)
- Body:
```json
{
  "id": "string",
  "forId": "string",
  "code": "string",
  "singleUse": "boolean",
  "label": "string",
  "discountType": "string",
  "discountValue": "number",
  "minOrderValue": "number",
  "maxDiscount": "number",
  "forType": "string"
}
```

**Output:** Updated promocode object

---

### DELETE `/promo/:id`
Delete a promocode.

**Input:**
- Path parameter: `id` (promocode UUID)

**Output:** Deletion confirmation

---

## Order Endpoints

### POST `/order/accept`
Accept an order (internal/restaurant).

**Input:**
```json
{
  "restaurantId": "string"
}
```

**Output:** Order acceptance confirmation

---

### POST `/order/cancel`
Cancel an order (restaurant-initiated).

**Input:**
```json
{
  "restaurantId": "string"
}
```

**Output:** Order cancellation confirmation

---

### POST `/order/ready`
Mark order as ready for pickup.

**Input:**
```json
{
  "restaurantId": "string"
}
```

**Output:** Order ready confirmation

---

## Internal gRPC Endpoints

### GetRestaurant
Internal service method (gRPC) to get restaurant details.

**Input:**
```json
{
  "id": "string (restaurant id)"
}
```

**Output:**
```json
{
  "message": "string",
  "restaurant": {
    "id": "string",
    "name": "string",
    "description": "string | undefined",
    "phoneNo": "string",
    "alternativePhoneNo": "string | undefined",
    "address": {
      "address": "string",
      "city": "string",
      "long": "string",
      "lat": "string",
      "postalCode": "string",
      "state": "string",
      "country": "string"
    }
  }
}
```

---

### GetPricing
Internal service method (gRPC) to get pricing information.

**Input:**
```json
{
  "restaurantId": "string",
  "dishIds": ["string"]
}
```

**Output:**
```json
{
  "pricing": [
    {
      "dishId": "string",
      "price": "number"
    }
  ],
  "message": "string"
}
```

