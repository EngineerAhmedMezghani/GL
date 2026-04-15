# API Documentation

## Stock Management System API

Base URL: `http://localhost:5000/api`

### Authentication Endpoints

#### Register User
- **POST** `/auth/register`
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "username": "username",
    "password": "password123"
  }
  ```
- **Response:** 201 Created
  ```json
  {
    "message": "User registered successfully"
  }
  ```

#### Login
- **POST** `/auth/login`
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:** 200 OK
  ```json
  {
    "message": "Login successful",
    "access_token": "eyJhbGc...",
    "username": "username"
  }
  ```

#### Get Profile
- **GET** `/auth/profile`
- **Headers:** `Authorization: Bearer <access_token>`
- **Response:** 200 OK
  ```json
  {
    "email": "user@example.com",
    "username": "username"
  }
  ```

#### Logout
- **POST** `/auth/logout`
- **Headers:** `Authorization: Bearer <access_token>`
- **Response:** 200 OK
  ```json
  {
    "message": "Logout successful"
  }
  ```

### Piece Management Endpoints

#### Get All Pieces
- **GET** `/pieces/`
- **Headers:** `Authorization: Bearer <access_token>`
- **Response:** 200 OK
  ```json
  {
    "user": "user@example.com",
    "count": 5,
    "pieces": [...]
  }
  ```

#### Get Piece by ID
- **GET** `/pieces/<piece_id>`
- **Headers:** `Authorization: Bearer <access_token>`
- **Response:** 200 OK
  ```json
  {
    "id": "uuid",
    "name": "Part Name",
    "description": "Description",
    "quantity": 10,
    "min_quantity": 5,
    "max_quantity": 50,
    "category": "Moteur",
    "status": "OK",
    "created_at": "2024-01-01T00:00:00",
    "updated_at": "2024-01-01T00:00:00"
  }
  ```

#### Add Piece
- **POST** `/pieces/`
- **Headers:** `Authorization: Bearer <access_token>`
- **Request Body:**
  ```json
  {
    "name": "Part Name",
    "description": "Description",
    "quantity": 10,
    "min_quantity": 5,
    "max_quantity": 50,
    "category": "Moteur"
  }
  ```
- **Response:** 201 Created
  ```json
  {
    "message": "Piece added successfully",
    "piece": {...}
  }
  ```

#### Update Piece
- **PUT** `/pieces/<piece_id>`
- **Headers:** `Authorization: Bearer <access_token>`
- **Request Body:** Same as Add Piece
- **Response:** 200 OK
  ```json
  {
    "message": "Piece updated successfully",
    "piece": {...}
  }
  ```

#### Delete Piece
- **DELETE** `/pieces/<piece_id>`
- **Headers:** `Authorization: Bearer <access_token>`
- **Response:** 200 OK
  ```json
  {
    "message": "Piece deleted successfully",
    "piece": {...}
  }
  ```

#### Search Pieces
- **GET** `/pieces/search?q=<query>&category=<category>`
- **Headers:** `Authorization: Bearer <access_token>`
- **Query Parameters:**
  - `q` (optional): Search query
  - `category` (optional): Category filter
- **Response:** 200 OK
  ```json
  {
    "query": "search term",
    "category": "Moteur",
    "count": 2,
    "results": [...]
  }
  ```

#### Get Alerts
- **GET** `/pieces/alerts`
- **Headers:** `Authorization: Bearer <access_token>`
- **Response:** 200 OK
  ```json
  {
    "count": 2,
    "alerts": [
      {
        "piece": {...},
        "alert_type": "LOW" or "OVERSTOCKED"
      }
    ]
  }
  ```

### Error Responses

#### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

#### 401 Unauthorized
```json
{
  "error": "Invalid credentials"
}
```

#### 404 Not Found
```json
{
  "error": "Piece not found"
}
```

#### 409 Conflict
```json
{
  "error": "Email already registered"
}
```

#### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Status Codes

- `200 OK` - Request succeeded
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request
- `401 Unauthorized` - Authentication failed
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource conflict (e.g., duplicate email)
- `500 Internal Server Error` - Server error
