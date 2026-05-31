const mongoose = require('mongoose');

/**
 * Discussion Model
 * Represents a discussion thread/topic created by users
 */
const discussionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Discussion title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'general',
        'technology',
        'programming',
        'design',
        'business',
        'education',
        'entertainment',
        'sports',
        'science',
        'other',
      ],
      default: 'general',
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
discussionSchema.index({ title: 'text', description: 'text' });
discussionSchema.index({ category: 1, createdAt: -1 });
discussionSchema.index({ author: 1 });

// Virtual for comment count
discussionSchema.virtual('commentCount', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'discussion',
  count: true,
});

// Virtual for message count
discussionSchema.virtual('messageCount', {
  ref: 'Message',
  localField: '_id',
  foreignField: 'discussion',
  count: true,
});

// Include virtuals in JSON
discussionSchema.set('toJSON', { virtuals: true });
discussionSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Discussion', discussionSchema);