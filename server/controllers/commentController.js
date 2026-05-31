const Comment = require('../models/Comment');
const Discussion = require('../models/Discussion');
const Notification = require('../models/Notification');
const { idsEqual, hasObjectId } = require('../utils/objectId');

/**
 * @desc    Get comments for a discussion
 * @route   GET /api/comments/discussion/:discussionId
 * @access  Public/Private
 */
exports.getComments = async (req, res, next) => {
  try {
    const { discussionId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    // Check if discussion exists
    const discussion = await Discussion.findById(discussionId);
    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get top-level comments (no parent)
    const comments = await Comment.find({
      discussion: discussionId,
      parentComment: null,
    })
      .populate('author', 'username avatar')
      .populate({
        path: 'parentComment',
        populate: { path: 'author', select: 'username' },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get replies for each comment
    const commentsWithReplies = await Promise.all(
      comments.map(async (comment) => {
        const replies = await Comment.find({
          parentComment: comment._id,
        })
          .populate('author', 'username avatar')
          .sort({ createdAt: 1 });

        return {
          ...comment.toObject(),
          replies,
        };
      })
    );

    const total = await Comment.countDocuments({
      discussion: discussionId,
      parentComment: null,
    });

    res.status(200).json({
      success: true,
      data: commentsWithReplies,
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
 * @desc    Create comment
 * @route   POST /api/comments
 * @access  Private
 */
exports.createComment = async (req, res, next) => {
  try {
    const { content, discussionId, parentCommentId } = req.body;

    // Check if discussion exists
    const discussion = await Discussion.findById(discussionId);
    if (!discussion) {
      return res.status(404).json({
        success: false,
        message: 'Discussion not found',
      });
    }

    // Create comment
    const comment = await Comment.create({
      content,
      author: req.user._id,
      discussion: discussionId,
      parentComment: parentCommentId || null,
    });

    // Populate author info
    await comment.populate('author', 'username avatar');

    // Add user to participants if not already
    if (!hasObjectId(discussion.participants, req.user._id)) {
      discussion.participants.push(req.user._id);
      await discussion.save({ validateBeforeSave: false });
    }

    // Create notification for discussion author
    if (!idsEqual(discussion.author, req.user._id)) {
      await Notification.create({
        recipient: discussion.author,
        sender: req.user._id,
        type: parentCommentId ? 'reply' : 'comment',
        message: parentCommentId
          ? `${req.user.username} replied to your comment`
          : `${req.user.username} commented on your discussion`,
        discussion: discussionId,
        comment: comment._id,
      });
    }

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update comment
 * @route   PUT /api/comments/:id
 * @access  Private (Author only)
 */
exports.updateComment = async (req, res, next) => {
  try {
    let comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check ownership
    if (!idsEqual(comment.author, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this comment',
      });
    }

    comment = await Comment.findByIdAndUpdate(
      req.params.id,
      {
        content: req.body.content,
        isEdited: true,
      },
      { new: true, runValidators: true }
    ).populate('author', 'username avatar');

    res.status(200).json({
      success: true,
      message: 'Comment updated successfully',
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete comment
 * @route   DELETE /api/comments/:id
 * @access  Private (Author or Admin)
 */
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check ownership
    if (
      !idsEqual(comment.author, req.user._id) &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment',
      });
    }

    // Delete replies if it's a parent comment
    if (!comment.parentComment) {
      await Comment.deleteMany({ parentComment: comment._id });
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Like/unlike comment
 * @route   POST /api/comments/:id/like
 * @access  Private
 */
exports.likeComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    const likes = comment.likes;
    const userId = req.user._id;
    const alreadyLiked = hasObjectId(likes, userId);

    if (alreadyLiked) {
      comment.likes = likes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      comment.likes.push(userId);
    }

    await comment.save();

    res.status(200).json({
      success: true,
      message: alreadyLiked ? 'Comment unliked' : 'Comment liked',
      data: { likes: comment.likes.length, liked: !alreadyLiked },
    });
  } catch (error) {
    next(error);
  }
};
