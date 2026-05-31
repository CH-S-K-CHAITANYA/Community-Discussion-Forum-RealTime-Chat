const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getComments,
  createComment,
  updateComment,
  deleteComment,
  likeComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

// Validation rules
const createValidation = [
  body('content')
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Comment must be 1-2000 characters'),
  body('discussionId')
    .isMongoId()
    .withMessage('Valid discussion ID is required'),
];

// Public routes
router.get('/discussion/:discussionId', getComments);

// Protected routes
router.post('/', protect, createValidation, validate, createComment);
router.put('/:id', protect, [
  body('content')
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Comment must be 1-2000 characters'),
], validate, updateComment);
router.delete('/:id', protect, deleteComment);
router.post('/:id/like', protect, likeComment);

module.exports = router;