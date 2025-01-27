import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider, useSelector } from 'react-redux';
import App from './App';
import store from './store/store';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import AuthComponent from './components/AuthComponent';
import ProfilePage from './components/ProfilePage';
import UserProfile from './components/UserProfile'; // Ensure this is imported
import UserDetails from './components/UserDetails';
import Dashboard from './components/Dashboard';
// import { createClient } from '@supabase/supabase-js'

// const supabase_url = process.env.VITE_SUPABASE_URL
// const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY
// const supabase = createClient(supabase_url, supabaseKey)

// ProtectedRoute for the profile page
const ProtectedProfileRoute = () => {
  const { isAuthenticated } = useSelector((state) => state.userAuth);
  const { isProfile } = useSelector((state) => state.profile);

  // Redirect unauthenticated users to login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Redirect users with completed profiles to the home page
  if (isProfile) {
    return <Navigate to="/" replace />;
  }

  // Allow access to the profile creation page
  return <ProfilePage />;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <AuthComponent />, // Login page or landing page
      },
      {
        path: '/profile',
        element: <ProtectedProfileRoute />, // Protected profile creation route
      },
      {
        path: '/user-profile',
        element: <UserProfile />, // Public or restricted user profile page
      },
      {
        path: '/user-details',
        element: <UserDetails />
      },
      {
        path: '/user-dashboard',
        element: <Dashboard />
      }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);