import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiTrash2, FiEdit } from 'react-icons/fi';
import { postAPI } from '../services/api';
import useAuthStore from '../store/authStore';

const PostCard = ({ post, onUpdate, onDelete }) => {
  const { user } = useAuthStore();
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [localPost, setLocalPost] = useState(post);

  const isOwner = user?._id === localPost.user._id;
  const isLiked = localPost.likes.includes(user?._id);

  const handleLike = async () => {
    try {
      const response = await postAPI.likePost(localPost._id);
      setLocalPost(response.data);
      if (onUpdate) onUpdate(response.data);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const response = await postAPI.commentOnPost(localPost._id, { text: comment });
      setLocalPost(response.data);
      setComment('');
      if (onUpdate) onUpdate(response.data);
    } catch (error) {
      console.error('Error commenting:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postAPI.deletePost(localPost._id);
        if (onDelete) onDelete(localPost._id);
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Link
          to={`/profile/${localPost.user._id}`}
          className="flex items-center space-x-3"
        >
          <img
            src={localPost.user.avatar}
            alt={localPost.user.username}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <p className="font-semibold text-gray-900">
              {localPost.user.fullName}
            </p>
            <p className="text-sm text-gray-500">@{localPost.user.username}</p>
          </div>
        </Link>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {formatDate(localPost.createdAt)}
          </span>
          {isOwner && (
            <button
              onClick={handleDelete}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <FiTrash2 size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <p className="text-gray-800 mb-4 whitespace-pre-wrap">
        {localPost.content}
      </p>

      {/* Image */}
      {localPost.image && (
        <img
          src={localPost.image}
          alt="Post"
          className="w-full rounded-lg mb-4 max-h-96 object-cover"
        />
      )}

      {/* Actions */}
      <div className="flex items-center space-x-6 mb-4 pt-4 border-t">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 ${
            isLiked ? 'text-red-500' : 'text-gray-600'
          } hover:text-red-500 transition-colors`}
        >
          <FiHeart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          <span>{localPost.likes.length}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
        >
          <FiMessageCircle size={20} />
          <span>{localPost.comments.length}</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t pt-4">
          {/* Comment Form */}
          <form onSubmit={handleComment} className="mb-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-primary-500"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
              >
                Post
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {localPost.comments.map((comment) => (
              <div key={comment._id} className="flex space-x-3">
                <Link to={`/profile/${comment.user._id}`}>
                  <img
                    src={comment.user.avatar}
                    alt={comment.user.username}
                    className="w-8 h-8 rounded-full"
                  />
                </Link>
                <div className="flex-1 bg-gray-100 rounded-lg px-4 py-2">
                  <Link
                    to={`/profile/${comment.user._id}`}
                    className="font-semibold text-sm text-gray-900 hover:underline"
                  >
                    {comment.user.fullName}
                  </Link>
                  <p className="text-sm text-gray-700">{comment.text}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(comment.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
