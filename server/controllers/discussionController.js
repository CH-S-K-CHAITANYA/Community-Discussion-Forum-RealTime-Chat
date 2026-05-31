const Discussion = require('../models/Discussion');
const Comment = require('../models/Comment');
const Message = require('../models/Message');
const Notification = require('../models/Notification');
const { idsEqual, hasObjectId } = require('../utils/objectId');

/**
 * @desc    Get all discussions with filtering and pagination
 * @route   GET /api/discussions
 * @access  Public/Private
 */
exports.getDiscussions = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    // Build query
    const query = { isActive: true };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build sort object
    const sort = {};
    sort[sortBy] = order === 'asc' ? 1 : -1;

    // Execute query
    const discussions = await Discussion.find(query)
      .populate('author', 'username avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Get total count
    const total = await Discussion.countDocuments(query);

    res.status(200).json({
      success: true,
      data: discussions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single discussion
 * @route   GET /api/discussions/:id
 * @access  Public/Private
 */
exports.getDiscussion = async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate('author', 'username avatar bio')
      .populate('participants', 'username avatar isOnline');

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    // Increment views
    discussion.views += 1;
    await discussion.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      data: discussion,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new discussion
 * @route   POST /api/discussions
 * @access  Private
 */
exports.createDiscussion = async (req, res, next) => {
  try {
    const { title, description, category, tags } = req.body;

    // Create discussion
    const discussion = await Discussion.create({
      title,
      description,
      category,
      tags: tags || [],
      author: req.user._id,
      participants: [req.user._id],
    });

    // Populate author info
    await discussion.populate('author', 'username avatar');

    res.status(201).json({
      success: true,
      message: 'Discussion created successfully',
      data: discussion,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update discussion
 * @route   PUT /api/discussions/:id
 * @access  Private (Owner only)
 */
exports.updateDiscussion = async (req, res, next) => {
  try {
    let discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    // Check ownership
    if (!idsEqual(discussion.author, req.user._id) &&
        req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this discussion',
      });
    }

    const { title, description, category, tags } = req.body;

    discussion = await Discussion.findByIdAndUpdate(
      req.params.id,
      { title, description, category, tags },
      { new: true, runValidators: true }
    ).populate('author', 'username avatar');

    res.status(200).json({
      success: true,
      message: 'Discussion updated successfully',
      data: discussion,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete discussion
 * @route   DELETE /api/discussions/:id
 * @access  Private (Owner only)
 */
exports.deleteDiscussion = async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    // Check ownership
    if (!idsEqual(discussion.author, req.user._id) &&
        req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this discussion',
      });
    }

    // Delete related comments
    await Comment.deleteMany({ discussion: req.params.id });

    // Delete related messages
    await Message.deleteMany({ discussion: req.params.id });

    // Delete related notifications
    await Notification.deleteMany({ discussion: req.params.id });

    // Delete discussion
    await Discussion.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Discussion deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Join discussion (add to participants)
 * @route   POST /api/discussions/:id/join
 * @access  Private
 */
exports.joinDiscussion = async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    // Check if already a participant
    if (hasObjectId(discussion.participants, req.user._id)) {
      return res.status(400).json({
        success: false,
        message: 'Already a participant',
      });
    }

    discussion.participants.push(req.user._id);
    await discussion.save();

    res.status(200).json({
      success: true,
      message: 'Joined discussion successfully',
      data: discussion,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Like/unlike discussion
 * @route   POST /api/discussions/:id/like
 * @access  Private
 */
exports.likeDiscussion = async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id);

    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    const likes = discussion.likes;
    const userId = req.user._id;

    // Check if already liked
    const alreadyLiked = hasObjectId(likes, userId);

    if (alreadyLiked) {
      // Unlike
      discussion.likes = likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      // Like
      discussion.likes.push(userId);
    }

    await discussion.save();

    res.status(200).json({
      success: true,
      message: alreadyLiked ? 'Discussion unliked' : 'Discussion liked',
      data: { likes: discussion.likes.length, liked: !alreadyLiked },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's discussions
 * @route   GET /api/discussions/user/my-discussions
 * @access  Private
 */
exports.getMyDiscussions = async (req, res, next) => {
  try {
    const discussions = await Discussion.find({
      $or: [
        { author: req.user._id },
        { participants: req.user._id },
      ],
    })
      .populate('author', 'username avatar')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: discussions.length,
      data: discussions,
    });
  } catch (error) {
    next(error);
  }
};
