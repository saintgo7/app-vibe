import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { userAPI, postAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { FiEdit2 } from 'react-icons/fi';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, updateUser } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: '',
    bio: '',
    avatar: '',
  });

  const isOwnProfile = currentUser?._id === id;

  useEffect(() => {
    fetchProfile();
    fetchUserPosts();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getUserProfile(id);
      setProfile(response.data);
      setIsFollowing(response.data.followers.some((f) => f._id === currentUser?._id));
      setEditForm({
        fullName: response.data.fullName,
        bio: response.data.bio || '',
        avatar: response.data.avatar,
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const response = await postAPI.getUserPosts(id);
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleFollow = async () => {
    try {
      await userAPI.followUser(id);
      setIsFollowing(!isFollowing);
      fetchProfile();
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await userAPI.updateUserProfile(id, editForm);
      setProfile({ ...profile, ...response.data });
      updateUser(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-8">
          <p className="text-gray-600">User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-primary-400 to-primary-600"></div>

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-16 mb-4">
              <img
                src={profile.avatar}
                alt={profile.username}
                className="w-32 h-32 rounded-full border-4 border-white"
              />

              {isOwnProfile ? (
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition-colors flex items-center space-x-2"
                >
                  <FiEdit2 />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <button
                  onClick={handleFollow}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    isFollowing
                      ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {isFollowing ? 'Unfollow' : 'Follow'}
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editForm.fullName}
                    onChange={(e) =>
                      setEditForm({ ...editForm, fullName: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) =>
                      setEditForm({ ...editForm, bio: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-primary-500"
                    rows="3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Avatar URL
                  </label>
                  <input
                    type="text"
                    value={editForm.avatar}
                    onChange={(e) =>
                      setEditForm({ ...editForm, avatar: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h1 className="text-2xl font-bold text-gray-900">
                  {profile.fullName}
                </h1>
                <p className="text-gray-600">@{profile.username}</p>
                {profile.bio && (
                  <p className="mt-3 text-gray-700">{profile.bio}</p>
                )}

                <div className="flex space-x-6 mt-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-900">
                      {profile.postsCount || 0}
                    </span>
                    <span className="text-gray-600"> Posts</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">
                      {profile.followers.length}
                    </span>
                    <span className="text-gray-600"> Followers</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">
                      {profile.following.length}
                    </span>
                    <span className="text-gray-600"> Following</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* User Posts */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Posts</h2>
          {posts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600">No posts yet</p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onUpdate={(updatedPost) =>
                  setPosts(
                    posts.map((p) => (p._id === updatedPost._id ? updatedPost : p))
                  )
                }
                onDelete={(postId) =>
                  setPosts(posts.filter((p) => p._id !== postId))
                }
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
