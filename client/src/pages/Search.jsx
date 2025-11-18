import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { userAPI } from '../services/api';
import Navbar from '../components/Navbar';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await userAPI.searchUsers(query);
      setResults(response.data);
    } catch (error) {
      console.error('Error searching users:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Search Users
          </h1>

          <form onSubmit={handleSearch} className="flex space-x-2">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by username or name..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <p className="mt-2 text-gray-600">Searching...</p>
          </div>
        ) : results.length > 0 ? (
          <div className="bg-white rounded-lg shadow-md divide-y">
            {results.map((user) => (
              <Link
                key={user._id}
                to={`/profile/${user._id}`}
                className="flex items-center space-x-4 p-4 hover:bg-gray-50 transition-colors"
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-16 h-16 rounded-full"
                />
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{user.fullName}</p>
                  <p className="text-sm text-gray-600">@{user.username}</p>
                  {user.bio && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                      {user.bio}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : query && !loading ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600">No users found</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Search;
