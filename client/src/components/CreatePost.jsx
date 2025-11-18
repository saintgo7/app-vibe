import { useState } from 'react';
import { FiImage } from 'react-icons/fi';
import { postAPI } from '../services/api';
import useAuthStore from '../store/authStore';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuthStore();
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !image) return;

    setLoading(true);
    try {
      const response = await postAPI.createPost({ content, image });
      setContent('');
      setImage('');
      if (onPostCreated) onPostCreated(response.data);
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex space-x-4">
        <img
          src={user?.avatar}
          alt={user?.username}
          className="w-12 h-12 rounded-full"
        />
        <form onSubmit={handleSubmit} className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-primary-500"
            rows="3"
          />

          {image && (
            <div className="mt-2 relative">
              <img
                src={image}
                alt="Preview"
                className="w-full max-h-64 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => setImage('')}
                className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          )}

          <div className="flex justify-between items-center mt-4">
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => {
                  const url = prompt('Enter image URL:');
                  if (url) setImage(url);
                }}
                className="flex items-center space-x-1 text-gray-600 hover:text-primary-600 transition-colors"
              >
                <FiImage size={20} />
                <span className="text-sm">Photo</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || (!content.trim() && !image)}
              className="px-6 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
