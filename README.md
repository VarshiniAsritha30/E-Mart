# E-Commerce Management API

This project is a Node.js + Express backend for an E-Commerce Management System.
It uses a layered architecture with in-memory storage for Users, Products, and Orders.

## Run the application

```bash
npm install
npm start
```

The API runs on `http://localhost:3000` by default.

## API Endpoints

### User APIs

- POST `/users`
  - Body:
    ```json
    {
      "name": "Alice",
      "email": "alice@example.com"
    }
    ```
  - Expected: `201 Created`

- GET `/users`
  - Expected: `200 OK`

- PUT `/users/:id`
  - Body:
    ```json
    {
      "name": "Alice Smith",
      "email": "alice.smith@example.com"
    }
    ```
  - Expected: `200 OK`

- DELETE `/users/:id`
  - Expected: `204 No Content`

### Product APIs

- POST `/products`
  - Body:
    ```json
    {
      "name": "Laptop",
      "description": "High-end laptop",
      "price": 1500
    }
    ```
  - Expected: `201 Created`

- GET `/products`
  - Expected: `200 OK`

- PUT `/products/:id`
  - Body:
    ```json
    {
      "price": 1400
    }
    ```
  - Expected: `200 OK`

- DELETE `/products/:id`
  - Expected: `204 No Content`

### Order APIs

- POST `/orders`
  - Body:
    ```json
    {
      "userId": 1,
      "productIds": [1, 2],
      "total": 250.0
    }
    ```
  - Expected: `201 Created`

- GET `/orders`
  - Expected: `200 OK`

- PUT `/orders/:id`
  - Body:
    ```json
    {
      "status": "shipped"
    }
    ```
  - Expected: `200 OK`

- DELETE `/orders/:id`
  - Expected: `204 No Content`

## Postman Testing

1. Create a new request in Postman.
2. Set the request URL to `http://localhost:3000` plus the endpoint.
3. Choose the correct HTTP method.
4. For POST and PUT requests, select `Body` > `raw` > `JSON` and paste the sample body.
5. Send the request and inspect the response.

## Notes

- The API uses in-memory arrays only, so data is reset on server restart.
- The app includes centralized error handling and a JSON 404 response for unknown routes.
