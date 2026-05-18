# Backend README

## Overview
This is the backend for the User Registration and Login System built with Node.js and Express. It provides RESTful API endpoints for user registration, login, and profile retrieval, utilizing JWT for authentication and bcrypt for password hashing.

## Features
- User Registration
- User Login
- User Profile Retrieval
- JWT Authentication
- Input Validation
- Password Hashing

## Technologies Used
- Node.js
- Express
- MariaDB/MySQL
- JWT
- bcrypt
- dotenv

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the backend directory:
   ```
   cd my-fullstack-app/backend
   ```

3. Install the required npm packages:
   ```
   npm install
   ```

4. Create a `.env` file based on the `.env.example` provided and fill in your database credentials and JWT secret.

5. Set up the database:
   - Use the SQL schema provided in the `sql/schema.sql` file to create the `users` table.

## Running the Application

1. Start the server:
   ```
   node server.js
   ```

2. The server will run on `http://localhost:5000` (or the port specified in your environment variables).

## API Endpoints

- **POST /api/register**
  - Registers a new user.
  
- **POST /api/login**
  - Logs in a user and returns a JWT token.
  
- **GET /api/profile**
  - Retrieves the user profile information (requires authentication).

## Testing the API
You can use Postman to test the API endpoints. Make sure to set the appropriate headers and body for each request.

## Security
- Passwords are hashed using bcrypt before being stored in the database.
- JWT tokens are used for authenticating protected routes.

## Contributing
Feel free to submit issues or pull requests for any improvements or features you'd like to see.

## License
This project is licensed under the MIT License.