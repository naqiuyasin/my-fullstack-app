# My Fullstack Application

## Overview
This is a full-stack web application that provides a user registration and login system. It features a modern responsive UI and utilizes a Node.js backend with Express, a MariaDB/MySQL database, and JWT for authentication.

## Features
- User Registration
  - Full Name
  - Email
  - Phone Number
  - Username
  - Password (minimum 8 characters)
  - Confirm Password
  - Validation for all fields
  - Prevents duplicate email and username
  - Success and error messages
- User Login
  - Login using email or username and password
  - JWT token generation upon successful login
  - Proper error messages for invalid login
- User Dashboard
  - Displays user information: Full Name, Email, Phone Number, Registration Date
  - Logout button
- Responsive Design
  - Mobile-friendly UI
  - Centered registration card
  - Clean and professional styling

## Project Structure
```
my-fullstack-app
├── backend
│   ├── controllers
│   ├── middleware
│   ├── routes
│   ├── config
│   ├── models
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── README.md
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── README.md
├── sql
│   └── schema.sql
└── README.md
```

## Installation Steps

### Backend
1. Navigate to the `backend` directory:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file based on `.env.example` and configure your database credentials and JWT secret.
4. Start the server:
   ```
   node server.js
   ```

### Frontend
1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the frontend application:
   ```
   npm start
   ```

## Database Setup
Run the SQL schema located in `sql/schema.sql` to create the `users` table.

## API Endpoints
- `POST /api/register` - Register a new user
- `POST /api/login` - Login an existing user
- `GET /api/profile` - Get user profile information

## Example API Responses
- Successful registration:
  ```json
  {
    "message": "User registered successfully."
  }
  ```
- Successful login:
  ```json
  {
    "token": "your_jwt_token_here"
  }
  ```
- User profile:
  ```json
  {
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "registration_date": "2023-01-01"
  }
  ```

## Additional Notes
- Ensure to validate user input to prevent SQL injection.
- Use bcrypt for password hashing and JWT for secure authentication.
- Implement toast notifications for user feedback.

This README provides a comprehensive overview of the application, its features, and instructions for setup and usage.