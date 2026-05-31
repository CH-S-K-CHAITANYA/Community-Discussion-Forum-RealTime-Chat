const Message = require('../models/Message');
const Discussion = require('../models/Discussion');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { hasObjectId } = require('../utils/objectId');

// Store online users: socketId -> { userId, username }
const onlineUsers = new Map();
// Store room users: discussionId -> Set of userIds
const roomUsers = new Map();

/**
 * Chat Socket Handler
 * Manages real-time chat events
 */
const chatHandler = (io, socket) => {
  const userId = socket.userId;
  const username = socket.username;

  console.log(`🔌 Socket connected: ${socket.id} (User: ${username})`);

  // Add to online users
  onlineUsers.set(socket.id, { userId, username });
  
  // Broadcast updated online users list
  io.emit('online_users', getOnlineUsersList());

  // Join discussion room
  socket.on('join_room', async (discussionId) => {
    try {
      // Check if discussion exists
      const discussion = await Discussion.findById(discussionId);
      if (!discussion) {
        socket.emit('error', { message: 'Discussion not found' });
        return;
      }

      // Check if user is a participant
      if (!hasObjectId(discussion.participants, userId)) {
        // Auto-join as participant
        discussion.participants.push(userId);
        await discussion.save();
      }

      // Leave all previous rooms (except personal room)
      socket.rooms.forEach((room) => {
        if (room !== socket.id) {
          socket.leave(room);
        }
      });

      // Join new room
      socket.join(discussionId);
      socket.currentRoom = discussionId;

      // Track room users
      if (!roomUsers.has(discussionId)) {
        roomUsers.set(discussionId, new Set());
      }
      roomUsers.get(discussionId).add(userId.toString());

      // Notify room of new user
      socket.to(discussionId).emit('user_joined', {
        userId,
        username,
        message: `${username} joined the chat`,
        timestamp: new Date(),
      });

      // Send room status to joining user
      const roomUserList = getRoomUsersList(discussionId);
      socket.emit('room_status', {
        discussionId,
        roomName: discussion.title,
        users: roomUserList,
        message: `Welcome to "${discussion.title}"`,
      });

      console.log(`👤 ${username} joined room: ${discussionId}`);
    } catch (error) {
      console.error('Join room error:', error);
      socket.emit('error', { message: 'Failed to join room' });
    }
  });

  // Send message
  socket.on('send_message', async (data) => {
    try {
      const { content, discussionId } = data;

      if (!content || !content.trim()) {
        socket.emit('error', { message: 'Message cannot be empty' });
        return;
      }

      if (!discussionId) {
        socket.emit('error', { message: 'Discussion ID required' });
        return;
      }

      // Create message in database
      const message = await Message.create({
        content: content.trim(),
        sender: userId,
        discussion: discussionId,
        messageType: 'text',
      });

      // Populate sender info
      await message.populate('sender', 'username avatar');

      const messageData = {
        _id: message._id,
        content: message.content,
        sender: message.sender,
        discussion: message.discussion,
        messageType: message.messageType,
        createdAt: message.createdAt,
      };

      // Send to all users in the room (including sender)
      io.to(discussionId).emit('receive_message', messageData);

      // Create notifications for participants
      const discussion = await Discussion.findById(discussionId);
      if (discussion) {
        const participantsToNotify = discussion.participants.filter(
          (p) => p.toString() !== userId.toString()
        );

        for (const participantId of participantsToNotify) {
          const notification = await Notification.create({
            recipient: participantId,
            sender: userId,
            type: 'message',
            message: `${username}: ${content.substring(0, 50)}${content.length > 50 ? '...' : ''}`,
            discussion: discussionId,
          });

          // Emit notification to specific user
          // Find socket for this user
          for (const [socketId, userData] of onlineUsers.entries()) {
            if (userData.userId.toString() === participantId.toString()) {
              io.to(socketId).emit('new_notification', notification);
              break;
            }
          }
        }
      }

      console.log(`💬 Message in ${discussionId} from ${username}`);
    } catch (error) {
      console.error('Send message error:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Typing indicator
  socket.on('typing', (data) => {
    const { discussionId, isTyping } = data;
    if (discussionId && socket.currentRoom === discussionId) {
      socket.to(discussionId).emit('user_typing', {
        userId,
        username,
        isTyping,
      });
    }
  });

  // Leave room
  socket.on('leave_room', (discussionId) => {
    handleLeaveRoom(io, socket, discussionId);
  });

  // Disconnect
  socket.on('disconnect', async () => {
    console.log(`🔌 Socket disconnected: ${socket.id} (User: ${username})`);

    // Remove from online users
    onlineUsers.delete(socket.id);

    // Update user online status in database
    try {
      await User.findByIdAndUpdate(userId, {
        isOnline: false,
        lastSeen: new Date(),
      });
    } catch (error) {
      console.error('Error updating user status:', error);
    }

    // Leave current room
    if (socket.currentRoom) {
      handleLeaveRoom(io, socket, socket.currentRoom);
    }

    // Broadcast updated online users list
    io.emit('online_users', getOnlineUsersList());
  });
};

// Helper function to handle leaving a room
function handleLeaveRoom(io, socket, discussionId) {
  socket.leave(discussionId);

  // Remove from room users tracking
  if (roomUsers.has(discussionId)) {
    roomUsers.get(discussionId).delete(socket.userId.toString());
    if (roomUsers.get(discussionId).size === 0) {
      roomUsers.delete(discussionId);
    }
  }

  // Notify room
  socket.to(discussionId).emit('user_left', {
    userId: socket.userId,
    username: socket.username,
    message: `${socket.username} left the chat`,
    timestamp: new Date(),
  });

  if (socket.currentRoom === discussionId) {
    socket.currentRoom = null;
  }
}

// Get list of online users
function getOnlineUsersList() {
  const users = [];
  onlineUsers.forEach((userData) => {
    users.push({
      userId: userData.userId,
      username: userData.username,
    });
  });
  return users;
}

// Get list of users in a room
function getRoomUsersList(discussionId) {
  if (!roomUsers.has(discussionId)) return [];
  return Array.from(roomUsers.get(discussionId)).map((userId) => {
    const socketEntry = Array.from(onlineUsers.entries()).find(
      ([, userData]) => userData.userId.toString() === userId
    );
    return socketEntry
      ? { userId, username: socketEntry[1].username }
      : { userId, username: 'Unknown' };
  });
}

module.exports = chatHandler;
