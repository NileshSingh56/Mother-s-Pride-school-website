# School Website - Full Stack Application

A comprehensive full-stack school website built with React (frontend) and Node.js/Express (backend) with MongoDB database.

## Features

- **Frontend (React)**
  - Modern, responsive UI with Tailwind CSS
  - Home page with featured content
  - About page with school information
  - Courses listing and details
  - Faculty directory
  - News & Announcements
  - Photo Gallery
  - Contact form
  - User authentication (Login/Register)
  - Dashboard for users

- **Backend (Node.js/Express)**
  - RESTful API endpoints
  - MongoDB database with Mongoose
  - JWT authentication
  - Role-based access control (Admin/Student)
  - CRUD operations for:
    - Courses
    - Faculty
    - News
    - Gallery
    - Contact messages

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (JSON Web Tokens)
- bcryptjs for password hashing
- CORS enabled

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_db
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create a `.env` file to override the API base URL used by Axios:
```
REACT_APP_API_BASE_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course (admin only)
- `PUT /api/courses/:id` - Update course (admin only)
- `DELETE /api/courses/:id` - Delete course (admin only)

### Faculty
- `GET /api/faculty` - Get all faculty
- `GET /api/faculty/:id` - Get single faculty member
- `POST /api/faculty` - Create faculty (admin only)
- `PUT /api/faculty/:id` - Update faculty (admin only)
- `DELETE /api/faculty/:id` - Delete faculty (admin only)

### News
- `GET /api/news` - Get all news
- `GET /api/news?category=announcement` - Filter by category
- `GET /api/news?featured=true` - Get featured news
- `GET /api/news/:id` - Get single news
- `POST /api/news` - Create news (admin only)
- `PUT /api/news/:id` - Update news (admin only)
- `DELETE /api/news/:id` - Delete news (admin only)

### Gallery
- `GET /api/gallery` - Get all gallery items
- `GET /api/gallery?category=event` - Filter by category
- `GET /api/gallery/:id` - Get single gallery item
- `POST /api/gallery` - Create gallery item (admin only)
- `PUT /api/gallery/:id` - Update gallery item (admin only)
- `DELETE /api/gallery/:id` - Delete gallery item (admin only)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin only)
- `GET /api/contact/:id` - Get single contact (admin only)
- `PUT /api/contact/:id` - Update contact status (admin only)
- `DELETE /api/contact/:id` - Delete contact (admin only)

### Payments & Enrolments
- `POST /api/payments/order` - Create a Razorpay order & store pending enrolment
- `POST /api/payments/verify` - Verify payment signature and mark as paid
- `GET /api/payments` - List all payments (admin only)
- `GET /api/payments/:id` - Get payment details (admin only)

## Usage

1. Start MongoDB (if running locally)
2. Start the backend server
3. Start the frontend development server
4. Open `http://localhost:3000` in your browser
5. Register a new account or login
6. Explore the website features

## Creating an Admin User

To create an admin user, you can either:
1. Register through the frontend and manually update the role in MongoDB
2. Use MongoDB shell or a tool like MongoDB Compass to create an admin user directly

Example MongoDB command:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## Project Structure

```
Project/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── App.js
│   └── package.json
└── README.md
```

## License

This project is open source and available under the MIT License.

