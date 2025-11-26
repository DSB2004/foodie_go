# RBA Service

The **RBA (Role-Based Access) Service** is a core monorepo module of **Foodie Go**, responsible for managing multiple role-specific services.  
It ensures secure, efficient, and streamlined access control across the platform.

## Key Features

### 1. **Authentication & Authorization**

- Role-based access control (RBAC) for **users**, **restaurants** and **drivers**.
- Secure token-based authentication.
- Granular permission handling based on roles.

### 2. **Profile Management**

- Create, view, and update profiles for each role.
- Support for role-specific details (e.g., restaurant menu, driver vehicle info, user preferences).
- Document & ID verification for compliance.

### 3. **Order History**

- Complete tracking of past orders for **users** and **restaurants**.
- Ability to filter orders by date, status, and type.
- Driver delivery history for performance monitoring.

### 4. **Verification Services**

- KYC and identity checks for drivers and restaurants.
- Email and phone verification for all accounts.
- Optional two-factor authentication (2FA).

## Roles & Responsibilities

| Role           | Access & Permissions                                       |
| -------------- | ---------------------------------------------------------- |
| **User**       | Browse menus, place orders, track deliveries, view history |
| **Restaurant** | Manage menu, accept/reject orders, update preparation time |
| **Driver**     | Accept delivery requests, view route, mark delivery status |

---

This service ensures that **Foodie Go** operates with **secure role management**, **verified profiles**, and **consistent user experience** across the platform.
