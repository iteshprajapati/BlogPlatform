const express = require('express');
const { body } = require('express-validator');
const { verifyToken, optionalAuth } = require('../middleware/auth');
const {
  createBlog,
  getPublishedBlogs,
  getTrendingBlogs,
  getBlogById,
  searchBlogs,
  getMyBlogs,
  toggleLike,
  addComment
} = require('../controllers/blogController');

const router = express.Router();

// Mock data for when MongoDB is not connected
const mockBlogs = [
  {
    _id: '1',
    title: 'Welcome to VibeHack Blog Platform',
    content: 'This is a sample blog post to demonstrate the platform. You can create your own blogs once you set up MongoDB!',
    excerpt: 'Welcome to our amazing blogging platform built with MERN stack...',
    author: {
      _id: '1',
      name: 'VibeHack Team',
      avatar: 'https://via.placeholder.com/150'
    },
    status: 'published',
    tags: ['welcome', 'introduction'],
    likes: [],
    comments: [],
    views: 42,
    readTime: 2,
    featuredImage: 'https://via.placeholder.com/800x400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    title: 'Getting Started with MERN Stack',
    content: 'Learn how to build full-stack applications with MongoDB, Express.js, React, and Node.js. This comprehensive guide will walk you through the entire process.',
    excerpt: 'MERN stack is a popular choice for building modern web applications...',
    author: {
      _id: '2',
      name: 'Tech Writer',
      avatar: 'https://via.placeholder.com/150'
    },
    status: 'published',
    tags: ['mern', 'tutorial', 'web-development'],
    likes: ['1'],
    comments: [
      {
        _id: '1',
        user: { _id: '1', name: 'User1', avatar: 'https://via.placeholder.com/150' },
        content: 'Great tutorial! Very helpful.',
        createdAt: new Date()
      }
    ],
    views: 156,
    readTime: 8,
    featuredImage: 'https://via.placeholder.com/800x400',
    createdAt: new Date(Date.now() - 86400000), // 1 day ago
    updatedAt: new Date()
  }
];

// Validation middleware
const createBlogValidation = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('content')
    .trim()
    .isLength({ min: 50 })
    .withMessage('Content must be at least 50 characters long'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('tags.*')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 20 })
    .withMessage('Each tag must be a string with max 20 characters'),
  body('featuredImage')
    .optional()
    .isURL()
    .withMessage('Please provide a valid URL for featured image')
];

const commentValidation = [
  body('content')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Comment must be between 1 and 500 characters')
];

// Mock data middleware
const useMockData = (req, res, next) => {
  if (!req.app.locals.mongoConnected) {
    req.mockData = true;
  }
  next();
};

// Public routes
router.get('/', useMockData, optionalAuth, (req, res) => {
  if (req.mockData) {
    return res.json({
      success: true,
      data: {
        blogs: mockBlogs,
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalBlogs: mockBlogs.length,
          hasNext: false,
          hasPrev: false
        }
      }
    });
  }
  getPublishedBlogs(req, res);
});

router.get('/trending', useMockData, (req, res) => {
  if (req.mockData) {
    const trending = mockBlogs.sort((a, b) => (b.likes.length + b.comments.length) - (a.likes.length + a.comments.length));
    return res.json({
      success: true,
      data: { blogs: trending.slice(0, 5) }
    });
  }
  getTrendingBlogs(req, res);
});

router.get('/search', useMockData, (req, res) => {
  if (req.mockData) {
    const { q } = req.query;
    if (!q) {
      return res.json({
        success: true,
        data: {
          blogs: mockBlogs,
          pagination: {
            currentPage: 1,
            totalPages: 1,
            totalBlogs: mockBlogs.length,
            hasNext: false,
            hasPrev: false
          }
        }
      });
    }
    
    const filtered = mockBlogs.filter(blog => 
      blog.title.toLowerCase().includes(q.toLowerCase()) ||
      blog.content.toLowerCase().includes(q.toLowerCase()) ||
      blog.tags.some(tag => tag.toLowerCase().includes(q.toLowerCase()))
    );
    
    return res.json({
      success: true,
      data: {
        blogs: filtered,
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalBlogs: filtered.length,
          hasNext: false,
          hasPrev: false
        }
      }
    });
  }
  searchBlogs(req, res);
});

router.get('/:id', useMockData, optionalAuth, (req, res) => {
  if (req.mockData) {
    const blog = mockBlogs.find(b => b._id === req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    return res.json({
      success: true,
      data: { blog }
    });
  }
  getBlogById(req, res);
});

// Protected routes
router.post('/', verifyToken, createBlogValidation, createBlog);
router.get('/my-blogs', verifyToken, getMyBlogs);
router.post('/:id/like', verifyToken, toggleLike);
router.post('/:id/comment', verifyToken, commentValidation, addComment);

module.exports = router; 