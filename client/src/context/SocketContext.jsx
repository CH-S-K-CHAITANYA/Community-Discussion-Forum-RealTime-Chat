import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

// Create context
const SocketContext = createContext(null);

// Socket server URL
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

/**
 * Socket Provider Component
 * Manages Socket.IO connection and provides socket functions
 */
export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState({});
  const { token, isAuthenticated } = useAuth();

  // Initialize socket connection
  useEffect(() => {
    if (isAuthenticated && token) {
      const newSocket = io(SOCKET_URL, {
        auth: { token },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      // Connection events
      newSocket.on('connect', () => {
        console.log('✅ Socket connected');
        setIsConnected(true);
      });

      newSocket.on('disconnect', () => {
        console.log('❌ Socket disconnected');
        setIsConnected(false);
      });

      newSocket.on('connect_error', (error) => {
        console.error('Socket connection error:', error.message);
        setIsConnected(false);
      });

      // Online users event
      newSocket.on('online_users', (users) => {
        setOnlineUsers(users);
      });

      // Typing indicator event
      newSocket.on('user_typing', ({ userId, username, isTyping }) => {
        setTypingUsers((prev) => {
          if (isTyping) {
            return { ...prev, [userId]: username };
          } else {
            const updated = { ...prev };
            delete updated[userId];
            return updated;
          }
        });
      });

      setSocket(newSocket);

      // Cleanup on unmount
      return () => {
        newSocket.close();
      };
    } else {
      // Disconnect socket if not authenticated
      if (socket) {
        socket.close();
        setSocket(null);
        setIsConnected(false);
      }
    }
  }, [isAuthenticated, token]);

  // Join room function
  const joinRoom = useCallback((discussionId) => {
    if (socket && isConnected) {
      socket.emit('join_room', discussionId);
    }
  }, [socket, isConnected]);

  // Leave room function
  const leaveRoom = useCallback((discussionId) => {
    if (socket && isConnected) {
      socket.emit('leave_room', discussionId);
    }
  }, [socket, isConnected]);

  // Send message function
  const sendMessage = useCallback((content, discussionId) => {
    if (socket && isConnected) {
      socket.emit('send_message', { content, discussionId });
    }
  }, [socket, isConnected]);

  // Send typing indicator
  const sendTyping = useCallback((discussionId, isTyping) => {
    if (socket && isConnected) {
      socket.emit('typing', { discussionId, isTyping });
    }
  }, [socket, isConnected]);

  // Listen for messages
  const onMessage = useCallback((callback) => {
    if (socket) {
      socket.on('receive_message', callback);
      return () => socket.off('receive_message', callback);
    }
    return () => {};
  }, [socket]);

  // Listen for room status
  const onRoomStatus = useCallback((callback) => {
    if (socket) {
      socket.on('room_status', callback);
      return () => socket.off('room_status', callback);
    }
    return () => {};
  }, [socket]);

  // Listen for user joined
  const onUserJoined = useCallback((callback) => {
    if (socket) {
      socket.on('user_joined', callback);
      return () => socket.off('user_joined', callback);
    }
    return () => {};
  }, [socket]);

  // Listen for user left
  const onUserLeft = useCallback((callback) => {
    if (socket) {
      socket.on('user_left', callback);
      return () => socket.off('user_left', callback);
    }
    return () => {};
  }, [socket]);

  // Listen for notifications
  const onNotification = useCallback((callback) => {
    if (socket) {
      socket.on('new_notification', callback);
      return () => socket.off('new_notification', callback);
    }
    return () => {};
  }, [socket]);

  // Listen for errors
  const onError = useCallback((callback) => {
    if (socket) {
      socket.on('error', callback);
      return () => socket.off('error', callback);
    }
    return () => {};
  }, [socket]);

  // Context value
  const value = {
    socket,
    isConnected,
    onlineUsers,
    typingUsers,
    joinRoom,
    leaveRoom,
    sendMessage,
    sendTyping,
    onMessage,
    onRoomStatus,
    onUserJoined,
    onUserLeft,
    onNotification,
    onError,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};

// Custom hook to use socket context
export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export default SocketContext;
