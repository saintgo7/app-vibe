import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiUser, FiLogOut, FiSearch } from 'react-icons/fi';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              App Vibe
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              <FiHome size={24} />
            </Link>

            <Link
              to="/search"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              <FiSearch size={24} />
            </Link>

            {user && (
              <>
                <Link
                  to={`/profile/${user._id}`}
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <FiUser size={24} />
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-600 transition-colors"
                >
                  <FiLogOut size={24} />
                </button>

                <Link to={`/profile/${user._id}`} className="flex items-center">
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-8 h-8 rounded-full"
                  />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
