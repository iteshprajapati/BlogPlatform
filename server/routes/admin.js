const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/auth');
const {
  getPendingBlogs,
  approveBlog,
  rejectBlog,
  hideBlog,
  deleteBlog,
  getDashboardStats,
  getAllUsers
} = require('../controllers/adminController');

const router = express.Router();

// All admin routes require authentication and admin privileges
router.use(verifyToken);
router.use(isAdmin);

// Dashboard and stats
router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);

// Blog management
router.get('/pending-blogs', getPendingBlogs);
router.put('/blogs/:id/approve', approveBlog);
router.put('/blogs/:id/reject', rejectBlog);
router.put('/blogs/:id/hide', hideBlog);
router.delete('/blogs/:id', deleteBlog);

module.exports = router; 