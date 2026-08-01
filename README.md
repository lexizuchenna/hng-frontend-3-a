# Audiophile E-commerce API

## Overview

This project is a full-stack e-commerce application built with Next.js and TypeScript. The backend logic is powered by Convex for real-time database operations, and a Next.js API route handles transactional email notifications.

## Features

- **Next.js**: Handles server-side rendering, file-based routing, and API endpoint creation.
- **Convex**: Provides the backend-as-a-service, managing database schemas and mutations for order processing.
- **TypeScript**: Ensures type safety and improves code quality across the entire application.
- **Nodemailer**: Facilitates sending order confirmation emails to customers after a successful checkout.

## Getting Started

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/lexizuchenna/hng-frontend-3-a.git
    ```

2.  Navigate to the project directory:

    ```bash
    cd frontend-3
    ```

3.  Install the required dependencies:

    ```bash
    npm install
    ```

4.  Set up and run the Convex backend. This command will guide you through authentication and generate your environment variables.

    ```bash
    npx convex dev
    ```

5.  In a separate terminal, run the frontend development server:
    ```bash
    npm run dev
    ```

### Environment Variables

Create a `.env.local` file in the root directory and add the following variables. The Convex variables will be provided after running `npx convex dev`.

```env
# Deployment identifier used by `npx convex dev` (auto-generated)
CONVEX_DEPLOYMENT="dev:..."

# Public URL for your Convex backend (auto-generated)
NEXT_PUBLIC_CONVEX_URL="https://your-project.convex.site"

# Credentials for the email service (Nodemailer)
MAIL_USER="your-email@example.com"
MAIL_PASS="your-email-app-password"
```

## API Documentation

### Base URL

The API is part of the Next.js application, typically running at:
`http://localhost:3000`

### Endpoints

#### CONVEX MUTATION createOrder

This mutation creates a new order record in the database. It is called from the client-side application upon checkout submission.

**Request**:
The mutation expects an object with the following structure.

```json
{
  "customer": {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890"
  },
  "shipping": {
    "address": "123 Main St",
    "city": "Anytown",
    "zip": "12345",
    "country": "USA"
  },
  "items": [
    {
      "id": "xx99-mark-two-headphones",
      "name": "XX99 Mark II",
      "price": 2999,
      "quantity": 1
    }
  ],
  "totals": {
    "subtotal": 2999,
    "shipping": 50,
    "taxes": 150,
    "grandTotal": 3199
  },
  "payment": {
    "method": "e-money",
    "number": "123456789",
    "pin": "1234"
  }
}
```

**Response**:
A successful mutation returns the unique `_id` of the newly created order document as a string.

```json
"j7y2x9q8z4f6v..."
```

**Author**
Alexander Ukwueze

**Errors**:

- **Convex Validation Error**: The mutation will fail if the provided payload does not match the schema defined in `convex/schema.ts`.

---

#### POST /api/send-mail

This endpoint sends an order confirmation email to the customer after an order is successfully created.

**Request**:
The request body must contain all the necessary details for the email template.

```json
{
  "name": "John Doe",
  "orderId": "j7y2x9q8z4f6v...",
  "items": [
    {
      "name": "XX99 Mark II",
      "price": 2999,
      "quantity": 1
    }
  ],
  "subtotal": 2999,
  "shipping": 50,
  "tax": 150,
  "grandTotal": 3199,
  "shippingInfo": {
    "address": "123 Main St",
    "city": "Anytown",
    "zip": "12345",
    "country": "USA"
  },
  "orderLink": "http://localhost:3000/checkout/j7y2x9q8z4f6v...",
  "mail": "john.doe@example.com"
}
```

**Response**:
A successful response indicates that the email has been accepted for delivery by the email service.

```json
{
  "message": "Email sent",
  "info": {
    "accepted": ["john.doe@example.com"],
    "rejected": [],
    "response": "250 OK",
    "envelope": {
      "from": "your-email@example.com",
      "to": ["john.doe@example.com"]
    },
    "messageId": "<message-id@example.com>"
  }
}
```

**Author**
Alexander Ukwueze

**Errors**:

- **400 Bad Request**: `{"message": "Missing required fields"}` - Returned if one or more required fields are missing from the request body.
- **500 Internal Server Error**: `{"message": "Email failed", "error": "Error details..."}` - Returned if the Nodemailer service fails to send the email due to misconfiguration or other server-side issues.
