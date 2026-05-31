import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Eye,
  Heart,
  MessageCircle,
  MessageSquare,
  Send,
  Tag,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import discussionService from '../services/discussionService';
import commentService from '../services/commentService';
import messageService from '../services/messageService';
import ChatInput from '../components/ChatInput';
import ChatMessage from '../components/ChatMessage';
import CommentItem from '../components/CommentItem';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import {
  formatRelativeTime,
  getAvatarColor,
  getCategoryColor,
  getInitials,
} from '../utils/helpers';

const DiscussionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    joinRoom,
    leaveRoom,
    onMessage,
    onRoomStatus,
    onlineUsers,
    typingUsers,
  } = useSocket();
  const [discussion, setDiscussion] = useState(null);
  const [comments, setComments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [roomUsers, setRoomUsers] = useState([]);
  const [commentContent, setCommentContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    let active = true;

    const loadDiscussion = async () => {
      try {
        setLoading(true);
        const discussionResponse = await discussionService.getDiscussion(id);
        if (!active) return;

        setDiscussion(discussionResponse.data);

        try {
          await discussionService.joinDiscussion(id);
        } catch (error) {
          if (error.response?.status !== 400) {
            throw error;
          }
        }

        const [commentsResponse, messagesResponse] = await Promise.all([
          commentService.getComments(id),
          messageService.getMessages(id),
        ]);

        if (!active) return;
        setComments(commentsResponse.data || []);
        setMessages(messagesResponse.data || []);
        joinRoom(id);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Discussion not found.');
        navigate('/discussions');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDiscussion();

    return () => {
      active = false;
      leaveRoom(id);
    };
  }, [id, joinRoom, leaveRoom, navigate]);

  useEffect(() => {
    const cleanupMessage = onMessage((message) => {
      if (message.discussion?.toString() === id) {
        setMessages((prev) => {
          if (prev.some((item) => item._id === message._id)) return prev;
          return [...prev, message];
        });
      }
    });

    const cleanupRoomStatus = onRoomStatus((status) => {
      if (status.discussionId === id) {
        setRoomUsers(status.users || []);
      }
    });

    return () => {
      cleanupMessage();
      cleanupRoomStatus();
    };
  }, [id, onMessage, onRoomStatus]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const refreshComments = async () => {
    const response = await commentService.getComments(id);
    setComments(response.data || []);
  };

  const handleLikeDiscussion = async () => {
    try {
      const response = await discussionService.likeDiscussion(id);
      setDiscussion((prev) => ({
        ...prev,
        likes: response.data.liked
          ? [...(prev.likes || []), user._id]
          : (prev.likes || []).filter((likeId) => likeId !== user._id),
      }));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update like.');
    }
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    if (!commentContent.trim()) return;

    setSubmittingComment(true);
    try {
      await commentService.createComment({
        content: commentContent.trim(),
        discussionId: id,
      });
      setCommentContent('');
      await refreshComments();
      toast.success('Comment added.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not add comment.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleReply = async (commentId, content) => {
    try {
      await commentService.createComment({
        content,
        discussionId: id,
        parentCommentId: commentId,
      });
      await refreshComments();
      toast.success('Reply added.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not add reply.');
    }
  };

  const handleEditComment = async (commentId, content) => {
    try {
      await commentService.updateComment(commentId, { content });
      await refreshComments();
      toast.success('Comment updated.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update comment.');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      await refreshComments();
      toast.success('Comment deleted.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete comment.');
    }
  };

  const handleLikeComment = async (commentId) => {
    try {
      await commentService.likeComment(commentId);
      await refreshComments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update like.');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!discussion) return null;

  const hasLiked = discussion.likes?.some(
    (likeId) => likeId?.toString() === user?._id
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/discussions"
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to discussions
        </Link>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_520px]">
          <div className="space-y-6">
            <article className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`badge ${getCategoryColor(discussion.category)}`}>
                  {discussion.category}
                </span>
                <span className="text-sm text-gray-500">
                  {formatRelativeTime(discussion.createdAt)}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {discussion.title}
              </h1>
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {discussion.description}
              </p>

              {discussion.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-5">
                  {discussion.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-5 border-t border-gray-100">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${getAvatarColor(
                      discussion.author?.username
                    )}`}
                  >
                    {getInitials(discussion.author?.username)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {discussion.author?.username}
                    </p>
                    <p className="text-xs text-gray-500">Discussion author</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="inline-flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {discussion.views}
                  </span>
                  <span className="inline-flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {discussion.participants?.length || 0}
                  </span>
                  <button
                    onClick={handleLikeDiscussion}
                    className={`inline-flex items-center ${
                      hasLiked ? 'text-red-500' : 'hover:text-red-500'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 mr-1 ${hasLiked ? 'fill-current' : ''}`}
                    />
                    {discussion.likes?.length || 0}
                  </button>
                </div>
              </div>
            </article>

            <section className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center space-x-2 mb-5">
                <MessageCircle className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Comments
                </h2>
              </div>

              <form onSubmit={handleAddComment} className="mb-6">
                <textarea
                  value={commentContent}
                  onChange={(event) => setCommentContent(event.target.value)}
                  className="input min-h-[96px]"
                  placeholder="Add a comment..."
                />
                <div className="flex justify-end mt-3">
                  <button
                    type="submit"
                    disabled={submittingComment || !commentContent.trim()}
                    className="btn btn-primary inline-flex items-center space-x-2 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submittingComment ? 'Posting...' : 'Post Comment'}</span>
                  </button>
                </div>
              </form>

              <div className="space-y-5">
                {comments.length === 0 ? (
                  <p className="text-gray-500 text-center py-6">
                    No comments yet. Start the discussion.
                  </p>
                ) : (
                  comments.map((comment) => (
                    <CommentItem
                      key={comment._id}
                      comment={comment}
                      onReply={handleReply}
                      onEdit={handleEditComment}
                      onDelete={handleDeleteComment}
                      onLike={handleLikeComment}
                    />
                  ))
                )}
              </div>
            </section>
          </div>

          <aside className="bg-white rounded-lg border border-gray-200 overflow-hidden h-[calc(100vh-120px)] min-h-[560px] flex">
            <div className="flex-1 flex flex-col min-w-0">
              <div className="px-4 py-3 border-b border-gray-200">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-2 min-w-0">
                    <MessageSquare className="w-5 h-5 text-primary-600 flex-shrink-0" />
                    <h2 className="font-semibold text-gray-900 truncate">
                      Live Chat
                    </h2>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                    {roomUsers.length || onlineUsers.length} online
                  </span>
                </div>
                {(roomUsers.length ? roomUsers : onlineUsers).length > 0 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                    {(roomUsers.length ? roomUsers : onlineUsers)
                      .slice(0, 8)
                      .map((roomUser) => (
                        <span
                          key={roomUser.userId || roomUser.username}
                          className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700 whitespace-nowrap"
                        >
                          {roomUser.username}
                        </span>
                      ))}
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-gray-50">
                {messages.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-center text-gray-500">
                    <p>No chat messages yet.</p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <ChatMessage
                      key={message._id}
                      message={message}
                      isOwnMessage={message.sender?._id === user?._id}
                    />
                  ))
                )}
                {Object.values(typingUsers).length > 0 && (
                  <p className="text-xs text-gray-500 px-2">
                    {Object.values(typingUsers).join(', ')} typing...
                  </p>
                )}
                <div ref={messagesEndRef} />
              </div>

              <ChatInput discussionId={id} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DiscussionDetail;
