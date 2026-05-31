const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUser,
  getOnlineUsers,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.get('/', protect, getUsers);
router.get('/online', protect, getOnlineUsers);
router.get('/:id', protect, getUser);

module.exports = router;