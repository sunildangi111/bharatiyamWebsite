import React, { useEffect, useState, useRef } from 'react';
import { Menu, X, User, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../supabase/authService';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, clearUser } from '../store/userAuthSlice';
import { userService } from '../supabase/userService';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const hasCheckedProfile = useRef(false); // Track if profile check has run
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.userAuth.user);

  useEffect(() => {
    const fetchSession = async () => {
      setIsLoading(true);
      try {
        const session = await authService.getSession();
        if (session) {
          dispatch(setUser(session.user));
        } else {
          dispatch(clearUser());
        }
      } catch (error) {
        console.error("Error fetching session:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();

    const { data: authListener } = authService.onAuthStateChange((_event, session) => {
      if (session) {
        dispatch(setUser(session.user));
      } else {
        dispatch(clearUser());
      }
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, [dispatch]);

  // Trigger profile check when user state changes
  useEffect(() => {
    if (user?.id && !hasCheckedProfile.current && window.location.pathname !== "/profile") {
      console.log("User authenticated, checking profile existence...");
      hasCheckedProfile.current = true; // Mark profile check as done
      checkUserProfileExistence(user.id);
    }
  }, [user]);

  const checkUserProfileExistence = async (userId) => {
    if (!userId) {
      console.error("User ID is undefined");
      return;
    }

    setIsLoading(true);
    try {
      console.log("Checking profile existence for user ID:", userId);

      const profile = await userService.getUserProfile(userId);

      if (profile) {
        console.log("Profile exists, redirecting to '/'");
        navigate("/");
      } else {
        console.log("Profile does not exist, redirecting to '/profile'");
        navigate("/profile");
      }
    } catch (error) {
      console.error("Error checking user profile existence:", error);
      navigate("/profile");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle tab visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        console.log("Tab is focused, but not running profile check again.");
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await authService.signOut();
      dispatch(clearUser());
      navigate('/');
    } catch (error) {
      console.error("Error during logout:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await authService.signInWithGoogle();
      if (error) {
        console.error("Google Sign-In Error:", error.message);
        return;
      }

      console.log("Google Auth Response:", data);

      if (!data || !data.user) {
        console.error("Sign-in failed: User data is missing.");
        return;
      }

      const user = data.user;
      dispatch(setUser(user));
      localStorage.setItem("isAuthenticated", "true");
    } catch (error) {
      console.error("Sign-in Error:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // const checkUserProfileExistence = async (userId) => {
  //   setIsLoading(true);
  //   try {
  //     console.log("Checking profile existence for user ID:", userId);

  //     const profile = await userService.getUserProfile(userId);

  //     if (profile) {
  //       console.log("Profile exists, redirecting to '/'");
  //       navigate("/");
  //     } else {
  //       console.log("Profile does not exist, redirecting to '/profile'");
  //       navigate("/profile");
  //     }
  //   } catch (error) {
  //     console.error("Error checking user profile existence:", error);
  //     navigate("/profile");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg max-h-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center relative max-h-40">
        <a href="/" className="text-2xl font-bold tracking-wider hover:text-gray-200 transition-colors duration-300">
          Bhartiyam2025
        </a>

        <div className="flex items-center space-x-4">
          <div className="hidden md:block">
            <User size={28} className="text-white hover:text-gray-200 cursor-pointer transition-colors" onClick={() => navigate('/user-profile')} />
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="/" className="px-3 py-2 rounded-md hover:bg-indigo-500 transition-colors">Dashboard</a>
            {user ? (
              <button
                onClick={handleLogout}
                disabled={isLoading}
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Logging out..." : "Logout"}
              </button>
            ) : (
              <button
                onClick={signInWithGoogle}
                disabled={isLoading}
                className="bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>
            )}
          </div>
          <Link
          to="/admin"
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              > Admin
              </Link>
          <Link
          to="/events"
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              > Events
              </Link>
          <Link
          to="/timeline"
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              > Timeline
              </Link>
        </div>

        {/* Loader */}
        {isLoading && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
          </div>
        )}

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-4 shadow-lg z-50">
            <div className="container mx-auto flex flex-col space-y-4 px-4">
              <a href="/search" className="text-white hover:text-gray-200 transition-colors flex items-center">
                <Search size={24} className="mr-2" /> Search
              </a>
              <a href="/user-profile" className="text-white hover:text-gray-200 transition-colors flex items-center">
                <User size={24} className="mr-2" /> Profile
              </a>
              <a href="/dashboard" className="text-white hover:text-gray-200 transition-colors">Dashboard</a>
              {user && (
                <button
                  onClick={handleLogout}
                  disabled={isLoading}
                  className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 w-full text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Logging out..." : "Logout"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;