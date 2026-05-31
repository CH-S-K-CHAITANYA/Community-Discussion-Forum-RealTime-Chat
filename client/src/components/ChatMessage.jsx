import React from 'react';
import { formatTime, getInitials, getAvatarColor } from '../utils/helpers';

/**
 * Chat Message Component
 * Displays a single chat message
 */
const ChatMessage = ({ message, isOwnMessage }) => {
  const { content, sender, createdAt, messageType } = message;

  // System message
  if (messageType === 'system') {
    return (
      <div className="flex justify-center my-2">
        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {content}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4 message-enter`}
    >
      <div
        className={`flex ${
          isOwnMessage ? 'flex-row-reverse' : 'flex-row'
        } items-end max-w-[86%] sm:max-w-[78%]`}
      >
        {/* Avatar */}
        {!isOwnMessage && (
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0 ${
              getAvatarColor(sender?.username)
            } ${isOwnMessage ? 'ml-2' : 'mr-2'}`}
          >
            {getInitials(sender?.username)}
          </div>
        )}

        {/* Message Bubble */}
        <div
          className={`min-w-[96px] px-4 py-3 rounded-2xl shadow-sm ${
            isOwnMessage
              ? 'bg-primary-600 text-white rounded-br-md'
              : 'bg-gray-100 text-gray-900 rounded-bl-md'
          }`}
        >
          {/* Sender Name (for other users) */}
          {!isOwnMessage && (
            <p className="text-xs font-medium text-primary-600 mb-1">
              {sender?.username}
            </p>
          )}

          {/* Message Content */}
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {content}
          </p>

          {/* Timestamp */}
          <p
            className={`text-xs mt-1.5 ${
              isOwnMessage ? 'text-primary-200' : 'text-gray-500'
            }`}
          >
            {formatTime(createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
