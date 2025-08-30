# VibeHack Blog Platform

A complete MERN stack blogging and article platform with user authentication, admin dashboard, and modern UI.

## 🚀 Features

### User Side
- ✅ User registration and login with JWT authentication
- ✅ Create and submit blogs for admin approval
- ✅ Profile management with submitted and published blogs
- ✅ Homepage with latest published blogs
- ✅ Search and filter blogs by title, tags, or author
- ✅ Trending blogs section based on engagement
- ✅ Like and comment on blogs
- ✅ Responsive design for mobile and desktop

### Admin Side
- ✅ Admin dashboard with pending blog management
- ✅ Approve/Reject/Hide/Delete blogs
- ✅ Analytics dashboard with platform statistics
- ✅ User management

### Technical Features
- ✅ JWT authentication with bcrypt password hashing
- ✅ MongoDB Atlas integration
- ✅ Express.js REST API with validation
- ✅ React frontend with Vite
- ✅ TailwindCSS for styling
- ✅ Responsive and modern UI
- ✅ Real-time notifications with toast messages

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (Atlas)
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security middleware
- **cors** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **TailwindCSS** - CSS framework
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **React Markdown** - Markdown rendering
- **date-fns** - Date utilities

## 📁 Project Structure

```
vibehack-blog-platform/
├── server/                 # Backend API
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── server.js          # Express server
│   └── package.json       # Backend dependencies
├── client/                # Frontend React app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # React entry point
│   ├── index.html         # HTML template
│   └── package.json       # Frontend dependencies
├── package.json           # Root package.json
└── README.md             # Project documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd vibehack-blog-platform
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (server + client)
npm run install-all
```

### 3. Environment Setup

#### Backend Environment
Create a `.env` file in the `server/` directory:
```env
# MongoDB Atlas Connection String
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/vibehack-blog?retryWrites=true&w=majority

# JWT Secret Key (generate a strong secret)
JWT_SECRET=your-super-secret-jwt-key-here

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

#### Frontend Environment
Create a `.env` file in the `client/` directory:
```env
# Backend API URL (for production, use your deployed backend URL)
VITE_API_URL=http://localhost:5000/api
```

### 4. Database Setup
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Replace the `MONGO_URI` in your server `.env` file

### 5. Run the Application

#### Development Mode
```bash
# Run both server and client concurrently
npm run dev
```

#### Production Mode
```bash
# Build the client
npm run build

# Start the server
npm run server
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Blogs
- `GET /api/blogs` - Get published blogs
- `GET /api/blogs/trending` - Get trending blogs
- `GET /api/blogs/search` - Search blogs
- `GET /api/blogs/:id` - Get blog by ID
- `POST /api/blogs` - Create new blog
- `GET /api/blogs/my-blogs` - Get user's blogs
- `POST /api/blogs/:id/like` - Like/unlike blog
- `POST /api/blogs/:id/comment` - Add comment

### Admin (Protected)
- `GET /api/admin/stats` - Get dashboard stats
- `GET /api/admin/pending-blogs` - Get pending blogs
- `PUT /api/admin/blogs/:id/approve` - Approve blog
- `PUT /api/admin/blogs/:id/reject` - Reject blog
- `PUT /api/admin/blogs/:id/hide` - Hide blog
- `DELETE /api/admin/blogs/:id` - Delete blog
- `GET /api/admin/users` - Get all users

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. Users register/login to receive a JWT token
2. Token is stored in localStorage
3. Token is automatically included in API requests
4. Protected routes check for valid token
5. Admin routes require additional admin role check

## 🎨 UI Components

### Reusable Components
- `Navbar` - Navigation with responsive menu
- `BlogCard` - Blog preview card
- `SearchBar` - Search functionality
- `TrendingSection` - Trending blogs sidebar
- `ProtectedRoute` - Route protection for authenticated users
- `AdminRoute` - Route protection for admin users

### Pages
- `Home` - Landing page with blogs and trending section
- `Login` - User authentication
- `Signup` - User registration
- `Profile` - User profile and blog management
- `CreateBlog` - Blog creation form
- `BlogDetail` - Individual blog view with comments
- `AdminDashboard` - Admin panel for blog management

## 🚀 Deployment

### Backend Deployment (Render/Railway)
1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables
4. Deploy Node.js application

### Frontend Deployment (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Set environment variables
6. Deploy

### Environment Variables for Production
```env
# Backend
MONGO_URI=your-production-mongo-uri
JWT_SECRET=your-production-jwt-secret
NODE_ENV=production

# Frontend
VITE_API_URL=https://your-backend-url.com/api
```

## 🔧 Customization

### Adding New Features
1. Create new routes in `server/routes/`
2. Add controllers in `server/controllers/`
3. Create React components in `client/src/components/`
4. Add pages in `client/src/pages/`
5. Update navigation and routing

### Styling
- Uses TailwindCSS utility classes
- Custom components defined in `client/src/index.css`
- Responsive design with mobile-first approach

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🎯 Future Enhancements

- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Image upload functionality
- [ ] Social media sharing
- [ ] Newsletter subscription
- [ ] Advanced search filters
- [ ] Blog categories
- [ ] User roles and permissions
- [ ] API rate limiting
- [ ] Caching implementation

---

**Happy Blogging! 🚀** 