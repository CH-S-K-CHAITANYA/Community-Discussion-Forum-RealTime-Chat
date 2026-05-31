const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getDiscussions,
  getDiscussion,
  createDiscussion,
  updateDiscussion,
  deleteDiscussion,
  joinDiscussion,
  likeDiscussion,
  getMyDiscussions,
} = require('../controllers/discussionController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

// Validation rules
const createValidation = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be 5-200 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 5000 })
    .withMessage('Description must be 10-5000 characters'),
  body('category')
    .isIn([
      'general', 'technology', 'programming', 'design',
      'business', 'education', 'entertainment', 'sports', 'science', 'other'
    ])
    .withMessage('Invalid category'),
];

// Public routes
router.get('/', getDiscussions);
router.get('/user/my-discussions', protect, getMyDiscussions);
router.get('/:id', getDiscussion);

// Protected routes
router.post('/', protect, createValidation, validate, createDiscussion);
router.put('/:id', protect, updateDiscussion);
router.delete('/:id', protect, deleteDiscussion);
router.post('/:id/join', protect, joinDiscussion);
router.post('/:id/like', protect, likeDiscussion);

module.exports = router;