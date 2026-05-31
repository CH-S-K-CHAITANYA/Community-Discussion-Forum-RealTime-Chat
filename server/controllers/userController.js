const User = require('../models/User');
const Discussion = require('../models/Discussion');
const Comment = require('../models/Comment');
const Message = require('../models/Message');

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Private
 */
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find({})
      .select('-password')
      .sort({ isOnline: -1, username: 1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single user profile
 * @route   GET /api/users/:id
 * @access  Private
 */
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Get user stats
    const discussionCount = await Discussion.countDocuments({
      author: req.params.id,
    });
    const commentCount = await Comment.countDocuments({
      author: req.params.id,
    });

    res.status(200).json({
      success: true,
      data: {
        user,
        stats: {
          discussionCount,
          commentCount,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get online users
 * @route   GET /api/users/online
 * @access  Private
 */
exports.getOnlineUsers = async (req, res, next) => {
  try {
    const users = await User.find({ isOnline: true })
      .select('username avatar isOnline lastSeen')
      .sort({ lastSeen: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};