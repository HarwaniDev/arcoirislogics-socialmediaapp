import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({ bio: '', profilePicture: '' });

  const isOwnProfile = !userId || userId === currentUser.id;

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`https://arcoirislogics-socialmediaapp.onrender.com/api/users/profile/${userId || ''}`);
      setProfile(response.data);
      setPosts(response.data.posts || []);
      setEditData({
        bio: response.data.bio || '',
        profilePicture: response.data.profilePicture || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('https://arcoirislogics-socialmediaapp.onrender.com/api/users/profile', editData);
      setProfile(response.data.user);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleFollow = async () => {
    try {
      await axios.post(`https://arcoirislogics-socialmediaapp.onrender.com/api/users/follow/${userId}`);
      fetchProfile(); // Refresh to get updated follower count
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!profile) {
    return <div className="text-center py-8">User not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
              {profile.profilePicture ? (
                <img
                  src={profile.profilePicture}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <span className="text-3xl text-gray-600 font-bold">
                  {profile.username[0].toUpperCase()}
                </span>
              )}
            </div>
            
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{profile.username}</h1>
              <p className="text-gray-600 mt-2">{profile.bio}</p>
              
              <div className="flex space-x-6 mt-4">
                <div className="text-center">
                  <div className="font-bold text-xl">{posts.length}</div>
                  <div className="text-gray-500 text-sm">Posts</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl">{profile.followers?.length || 0}</div>
                  <div className="text-gray-500 text-sm">Followers</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl">{profile.following?.length || 0}</div>
                  <div className="text-gray-500 text-sm">Following</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-3">
            {isOwnProfile ? (
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Edit Profile
              </button>
            ) : (
              <button
                onClick={handleFollow}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {profile.followers?.includes(currentUser.id) ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>
        </div>

        {editing && (
          <form onSubmit={handleUpdateProfile} className="mt-6 pt-6 border-t">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  maxLength="160"
                  placeholder="Tell us about yourself..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Profile Picture URL
                </label>
                <input
                  type="url"
                  value={editData.profilePicture}
                  onChange={(e) => setEditData({ ...editData, profilePicture: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/your-photo.jpg"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-4">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Posts</h2>
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard
              key={post._id}
              post={post}
              onPostUpdate={() => fetchProfile()}
              onPostDelete={() => fetchProfile()}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
