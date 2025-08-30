const Blog = require('../models/Blog');
const User = require('../models/User');

// @desc    Get all pending blogs
// @route   GET /api/admin/pending-blogs
// @access  Private/Admin
const getPendingBlogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const blogs = await Blog.find({ 
      status: 'pending',
      isActive: true 
    })
    .populate('author', 'name email avatar')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

    const total = await Blog.countDocuments({ 
      status: 'pending',
      isActive: true 
    });

    res.json({
      success: true,
      data: {
        blogs,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalBlogs: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get pending blogs error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Approve a blog
// @route   PUT /api/admin/blogs/:id/approve
// @access  Private/Admin
const approveBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    if (blog.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Blog is not in pending status'
      });
    }

    blog.status = 'published';
    await blog.save();

    await blog.populate('author', 'name email');

    res.json({
      success: true,
      message: 'Blog approved successfully',
      data: { blog }
    });
  } catch (error) {
    console.error('Approve blog error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Reject a blog
// @route   PUT /api/admin/blogs/:id/reject
// @access  Private/Admin
const rejectBlog = async (req, res) => {
  try {
    const { reason } = req.body;
    
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    if (blog.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Blog is not in pending status'
      });
    }

    blog.status = 'rejected';
    await blog.save();

    await blog.populate('author', 'name email');

    res.json({
      success: true,
      message: 'Blog rejected successfully',
      data: { blog }
    });
  } catch (error) {
    console.error('Reject blog error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Hide a published blog
// @route   PUT /api/admin/blogs/:id/hide
// @access  Private/Admin
const hideBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    if (blog.status !== 'published') {
      return res.status(400).json({
        success: false,
        message: 'Only published blogs can be hidden'
      });
    }

    blog.status = 'hidden';
    await blog.save();

    await blog.populate('author', 'name email');

    res.json({
      success: true,
      message: 'Blog hidden successfully',
      data: { blog }
    });
  } catch (error) {
    console.error('Hide blog error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Delete a blog permanently
// @route   DELETE /api/admin/blogs/:id
// @access  Private/Admin
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    console.error('Delete blog error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalBlogs,
      pendingBlogs,
      publishedBlogs,
      rejectedBlogs,
      hiddenBlogs
    ] = await Promise.all([
      User.countDocuments({ isActive: true }),
      Blog.countDocuments({ isActive: true }),
      Blog.countDocuments({ status: 'pending', isActive: true }),
      Blog.countDocuments({ status: 'published', isActive: true }),
      Blog.countDocuments({ status: 'rejected', isActive: true }),
      Blog.countDocuments({ status: 'hidden', isActive: true })
    ]);

    // Get recent activity (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentBlogs = await Blog.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
      isActive: true
    });

    const recentUsers = await User.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
      isActive: true
    });

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalBlogs,
          pendingBlogs,
          publishedBlogs,
          rejectedBlogs,
          hiddenBlogs,
          recentBlogs,
          recentUsers
        }
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Get all users (admin only)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const users = await User.find({ isActive: true })
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments({ isActive: true });

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalUsers: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getPendingBlogs,
  approveBlog,
  rejectBlog,
  hideBlog,
  deleteBlog,
  getDashboardStats,
  getAllUsers
}; 