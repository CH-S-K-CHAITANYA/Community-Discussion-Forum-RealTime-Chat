const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getMessages,
  sendMessage,
  deleteMessage,
  markAsRead,
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

// Protected routes
router.get('/:discussionId', protect, getMessages);
router.post('/', protect, [
  body('content')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message must be 1-1000 characters'),
  body('discussionId')
    .isMongoId()
    .withMessage('Valid discussion ID is required'),
], validate, sendMessage);
router.delete('/:id', protect, deleteMessage);
router.put('/read/:discussionId', protect, markAsRead);

module.exports = router;