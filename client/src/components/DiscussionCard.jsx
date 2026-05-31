import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Eye,
  Heart,
  Clock,
  User,
  Tag,
} from 'lucide-react';
import { formatRelativeTime, getCategoryColor, getInitials, getAvatarColor } from '../utils/helpers';

/**
 * Discussion Card Component
 * Displays a preview of a discussion
 */
const DiscussionCard = ({ discussion }) => {
  const {
    _id,
    title,
    description,
    category,
    tags,
    author,
    participants,
    views,
    likes,
    createdAt,
  } = discussion;

  return (
    <Link to={`/discussions/${_id}`}>
      <div className="card p-5 hover:border-primary-200 transition-all duration-200 group">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className={`badge ${getCategoryColor(category)}`}>
              {category}
            </span>
            <span className="text-xs text-gray-500 flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {formatRelativeTime(createdAt)}
            </span>
          </div>
          <div className="flex items-center space-x-3 text-xs text-gray-500">
            <span className="flex items-center">
              <Eye className="w-3 h-3 mr-1" />
              {views}
            </span>
            <span className="flex items-center">
              <Heart className="w-3 h-3 mr-1" />
              {likes?.length || 0}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded"
              >
                <Tag className="w-3 h-3 mr-1" />
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-xs text-gray-400">+{tags.length - 3} more</span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          {/* Author */}
          <div className="flex items-center space-x-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                getAvatarColor(author?.username)
              }`}
            >
              {getInitials(author?.username)}
            </div>
            <span className="text-sm text-gray-600">{author?.username}</span>
          </div>

          {/* Participants */}
          <div className="flex items-center space-x-1 text-xs text-gray-500">
            <User className="w-3 h-3" />
            <span>{participants?.length || 0} joined</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DiscussionCard;