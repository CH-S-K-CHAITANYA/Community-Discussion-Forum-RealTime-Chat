import React, { useState } from 'react';
import { Heart, MessageCircle, Edit2, Trash2, Reply } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatRelativeTime, getInitials, getAvatarColor } from '../utils/helpers';

/**
 * Comment Item Component
 * Displays a single comment with actions
 */
const CommentItem = ({ comment, onReply, onEdit, onDelete, onLike }) => {
  const { user } = useAuth();
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);

  const isOwner = user?._id === comment.author?._id;

  const handleReply = () => {
    if (replyContent.trim()) {
      onReply(comment._id, replyContent);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  const handleEdit = () => {
    if (editContent.trim()) {
      onEdit(comment._id, editContent);
      setIsEditing(false);
    }
  };

  return (
    <div className="group">
      <div className="flex space-x-3">
        {/* Avatar */}
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0 ${
            getAvatarColor(comment.author?.username)
          }`}
        >
          {getInitials(comment.author?.username)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-gray-50 rounded-lg px-4 py-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-900">
                  {comment.author?.username}
                </span>
                <span className="text-xs text-gray-500">
                  {formatRelativeTime(comment.createdAt)}
                </span>
                {comment.isEdited && (
                  <span className="text-xs text-gray-400 italic">(edited)</span>
                )}
              </div>
            </div>

            {/* Comment Text */}
            {isEditing ? (
              <div className="mt-2">
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="input text-sm"
                  rows={3}
                />
                <div className="flex space-x-2 mt-2">
                  <button onClick={handleEdit} className="btn btn-primary text-sm py-1">
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="btn btn-secondary text-sm py-1"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-700 text-sm">{comment.content}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 mt-2 px-2">
            <button
              onClick={() => onLike(comment._id)}
              className={`flex items-center space-x-1 text-sm ${
                comment.likes?.includes(user?._id)
                  ? 'text-red-500'
                  : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${comment.likes?.includes(user?._id) ? 'fill-current' : ''}`} />
              <span>{comment.likes?.length || 0}</span>
            </button>

            <button
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="flex items-center space-x-1 text-sm text-gray-500 hover:text-primary-600"
            >
              <Reply className="w-4 h-4" />
              <span>Reply</span>
            </button>

            {isOwner && (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-1 text-sm text-gray-500 hover:text-primary-600"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => onDelete(comment._id)}
                  className="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </>
            )}
          </div>

          {/* Reply Form */}
          {showReplyForm && (
            <div className="mt-3 flex space-x-2">
              <input
                type="text"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write a reply..."
                className="input text-sm flex-1"
                onKeyPress={(e) => e.key === 'Enter' && handleReply()}
              />
              <button onClick={handleReply} className="btn btn-primary text-sm">
                Reply
              </button>
            </div>
          )}

          {/* Replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-3 space-y-3 border-l-2 border-gray-200 pl-4">
              {comment.replies.map((reply) => (
                <div key={reply._id} className="flex space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0 ${
                      getAvatarColor(reply.author?.username)
                    }`}
                  >
                    {getInitials(reply.author?.username)}
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-sm text-gray-900">
                          {reply.author?.username}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatRelativeTime(reply.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{reply.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentItem;