import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { useSocket } from '../context/SocketContext';

/**
 * Chat Input Component
 * Handles message input and sending
 */
const ChatInput = ({ discussionId }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const { sendMessage, sendTyping, isConnected } = useSocket();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && isConnected) {
      sendMessage(message.trim(), discussionId);
      setMessage('');
      setIsTyping(false);
      sendTyping(discussionId, false);
      
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value);

    // Typing indicator
    if (!isTyping) {
      setIsTyping(true);
      sendTyping(discussionId, true);
    }

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set new timeout to stop typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      sendTyping(discussionId, false);
    }, 1000);
  };

  return (
    <div className="border-t border-gray-200 bg-white p-3 sm:p-4">
      <div className="flex items-end gap-3">
        <div className="flex-1 min-w-0 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            placeholder={isConnected ? "Type a message..." : "Connecting..."}
            disabled={!isConnected}
            className="input resize-none min-h-[48px] max-h-[120px] leading-relaxed overflow-y-auto"
            rows={1}
          />
        </div>
        <button
          onClick={handleSend}
          disabled={!message.trim() || !isConnected}
          className="btn btn-primary h-12 w-12 flex-shrink-0 p-0 inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Send message"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
      {!isConnected && (
        <p className="text-xs text-red-500 mt-2">
          Disconnected from chat. Trying to reconnect...
        </p>
      )}
    </div>
  );
};

export default ChatInput;
