import React, { useState } from 'react';
import axios from 'axios';
import { PhotoIcon } from '@heroicons/react/24/outline';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [generateImage, setGenerateImage] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post('https://arcoirislogics-socialmediaapp.onrender.com/api/posts', {
        content,
        generateImageFromText: generateImage
      });

      setContent('');
      setGenerateImage(false);
      onPostCreated(response.data.post);
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="3"
          maxLength="280"
        />
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={generateImage}
                onChange={(e) => setGenerateImage(e.target.checked)}
                className="rounded"
              />
              <PhotoIcon className="w-5 h-5 text-gray-500" />
              <span className="text-sm text-gray-600">Generate Image</span>
            </label>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">
              {content.length}/280
            </span>
            <button
              type="submit"
              disabled={!content.trim() || loading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
