# Todo App

A full-stack Todo application built with Node.js, Express, MongoDB, and Pug. This app allows users to manage their personal todos with secure authentication and role-based access control.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Role-Based Access**: Support for user and admin roles
- **Todo Management**: Create, read, update, and delete personal todos
- **API Documentation**: Integrated Swagger UI for API exploration
- **Responsive Views**: Pug-based home page for todo display
- **Error Handling**: Comprehensive error handling and validation

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT), bcrypt for password hashing
- **Views**: Pug templating engine
- **API Documentation**: Swagger UI
- **Development**: Nodemon for hot reloading

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory with the following variables:
   ```env
   MONGO_URI=mongodb://localhost:27017/todoapp
   ACCESS_SECRET=your_access_secret_here_replace_with_random_string
   REFRESH_SECRET=your_refresh_secret_here_replace_with_random_string
   PORT=3000
   ```

4. **Start MongoDB**

   Ensure MongoDB is running on your system or update `MONGO_URI` to point to your MongoDB instance.

5. **Start the application**
   ```bash
   # Development mode with hot reloading
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## Usage

### API Endpoints

#### Authentication
- `POST /users` - Register a new user
- `POST /users/login` - Login and receive JWT tokens
- `POST /users/refresh` - Refresh access token

#### User Management (Admin only)
- `GET /users` - Get all users (admin)
- `PATCH /users/:id` - Update user (admin)
- `DELETE /users/:id` - Delete user (admin)

#### Todo Management
- `POST /todos` - Create a new todo (authenticated)
- `GET /todos` - Get user's todos (authenticated)
- `GET /todos/user/:userId` - Get specific user's todos (admin/user)
- `PATCH /todos/:id` - Update a todo (owner only)
- `DELETE /todos/:id` - Delete a todo (owner only)

#### Views
- `GET /todos/home` - Render home page with todos

### API Documentation

Visit `http://localhost:3000/api-docs` to explore the API using Swagger UI.

### Example Usage

1. **Register a user**
   ```bash
   curl -X POST http://localhost:3000/users \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","password":"password123","firstName":"Test","lastName":"User"}'
   ```

2. **Login**
   ```bash
   curl -X POST http://localhost:3000/users/login \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","password":"password123"}'
   ```
   Response includes `accessToken` and `refreshToken`.

3. **Create a todo**
   ```bash
   curl -X POST http://localhost:3000/todos \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
     -d '{"title":"Complete project","status":"new"}'
   ```

## Project Structure

```
todo-app/
├── auth/                 # Authentication middleware
├── controllers/          # Route controllers
├── models/               # Mongoose models
├── Routes/               # Express routes
├── views/                # Pug templates
├── index.js              # Main application file
├── package.json          # Dependencies and scripts
├── swagger.json          # API documentation
├── .env                  # Environment variables (create this)
└── README.md             # This file
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Input validation and sanitization
- Secure error responses (no sensitive data leakage)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.
