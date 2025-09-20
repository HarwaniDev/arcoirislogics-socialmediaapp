import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  HeartIcon as HeartOutline,
  ChatBubbleOvalLeftIcon,
  EllipsisHorizontalIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

const PostCard = ({ post, onPostUpdate, onPostDelete }) => {
  const { user } = useAuth();
  const [liked, setLiked] = useState(post.likes.includes(user.id));
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(post.comments || []);

  const handleLike = async () => {
    try {
      const response = await axios.post(`https://arcoirislogics-socialmediaapp.onrender.com/api/posts/${post._id}/like`);
      setLiked(response.data.isLiked);
      setLikesCount(response.data.likesCount);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await axios.post(`https://arcoirislogics-socialmediaapp.onrender.com/api/posts/${post._id}/comments`, {
        content: newComment
      });
      setComments([...comments, response.data.comment]);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`https://arcoirislogics-socialmediaapp.onrender.com/api/posts/${post._id}`);
        onPostDelete(post._id);
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            {post.author.profilePicture ? (
              <img
                src={post.author.profilePicture}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <span className="text-gray-600 font-semibold">
                {post.author.username[0].toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{post.author.username}</h3>
            <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>
        
        {post.author._id === user.id && (
          <div className="relative">
            <button
              onClick={handleDelete}
              className="text-gray-500 hover:text-red-600 p-1"
            >
              <EllipsisHorizontalIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      <div className="mb-4">
        <p className="text-gray-800 mb-4">{post.content}</p>
        
        {post.generatedImage && (
          <div className="mb-4">
            <img
              src={post.generatedImage}
              alt="Generated"
              className="max-w-full h-auto rounded-lg"
            />
            <a
              href={post.generatedImage}
              download="generated-image.jpg"
              className="inline-block mt-2 text-blue-600 hover:text-blue-700 text-sm"
            >
              Download Image
            </a>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-6 text-gray-500 border-t pt-4">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 hover:text-red-500 transition-colors ${
            liked ? 'text-red-500' : ''
          }`}
        >
          {liked ? (
            <HeartSolid className="w-5 h-5" />
          ) : (
            <HeartOutline className="w-5 h-5" />
          )}
          <span>{likesCount}</span>
        </button>
        
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
        >
          <ChatBubbleOvalLeftIcon className="w-5 h-5" />
          <span>{comments.length}</span>
        </button>
      </div>

      {showComments && (
        <div className="mt-4 border-t pt-4">
          <form onSubmit={handleComment} className="mb-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                maxLength="280"
              />
              <button
                type="submit"
                disabled={!newComment.trim()}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Post
              </button>
            </div>
          </form>
          
          <div className="space-y-3">
            {comments.map((comment, index) => (
              <div key={index} className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-gray-600 font-semibold">
                    {comment.user.username[0].toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <p className="font-semibold text-sm text-gray-800">{comment.user.username}</p>
                    <p className="text-gray-700">{comment.content}</p>
                  </div>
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
