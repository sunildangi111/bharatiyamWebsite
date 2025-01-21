import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import store from './store/store';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import AuthComponent from './components/AuthComponent';
import ProfilePage from './components/ProfilePage';
import UserProfile from './components/UserProfile'; // Ensure this is imported
import { useSelector } from 'react-redux';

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