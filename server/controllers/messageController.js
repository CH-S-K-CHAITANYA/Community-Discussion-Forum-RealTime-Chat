const Message = require('../models/Message');
const Discussion = require('../models/Discussion');
const { idsEqual, hasObjectId } = require('../utils/objectId');

/**
 * @desc    Get messages for a discussion
 * @route   GET /api/messages/:discussionId
 * @access  Private
 */
exports.getMessages = async (req, res, next) => {
  try {
    const { discussionId } = req.params;
    const { page = 1, limit = 50, before } = req.query;

    // Check if user is a participant
    const discussion = await Discussion.findById(discussionId);
    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    if (!hasObjectId(discussion.participants, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Join the discussion to view messages',
      });
    }

    // Build query
    const query = { discussion: discussionId };
    if (before) {
      query.createdAt = { $lt: new Date(before) };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const messages = await Message.find(query)
      .populate('sender', 'username avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Reverse to show oldest first
    messages.reverse();

    const total = await Message.countDocuments({
      discussion: discussionId,
    });

    res.status(200).json({
      success: true,
      data: messages,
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
 * @desc    Send message (REST API fallback for socket)
 * @route   POST /api/messages
 * @access  Private
 */
exports.sendMessage = async (req, res, next) => {
  try {
    const { content, discussionId } = req.body;

    // Check if user is a participant
    const discussion = await Discussion.findById(discussionId);
    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    if (!hasObjectId(discussion.participants, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Join the discussion to send messages',
      });
    }

    const message = await Message.create({
      content,
      sender: req.user._id,
      discussion: discussionId,
      messageType: 'text',
    });

    await message.populate('sender', 'username avatar');

    res.status(201).json({
      success: true,
      message: 'Message sent',
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete message
 * @route   DELETE /api/messages/:id
 * @access  Private (Sender only)
 */
exports.deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found',
      });
    }

    if (!idsEqual(message.sender, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this message',
      });
    }

    await Message.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Message deleted',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Mark messages as read
 * @route   PUT /api/messages/read/:discussionId
 * @access  Private
 */
exports.markAsRead = async (req, res, next) => {
  try {
    await Message.updateMany(
      {
        discussion: req.params.discussionId,
        sender: { $ne: req.user._id },
        isRead: false,
      },
      { isRead: true }
    );

    res.status(200).json({
      success: true,
      message: 'Messages marked as read',
    });
  } catch (error) {
    next(error);
  }
};
