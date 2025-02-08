import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Login from './components/Login/login';
import ProfilePage from './components/ProfilePage';
import AuthLayout from './components/ProtectedLayout/AuthLayout';
import UserDetails from './components/UserDetails';
import UserProfile from './components/UserProfile'; // Ensure this is imported
import Admin from './pages/Admin';
import { AdminDashboard } from './pages/AdminDashboard';
import CommunityProfiles from "./pages/CommunityProfiles";
import Events from './pages/Events';
import Home from './pages/Home';
import { TimeLine } from './pages/TimeLine';
import store from './store/store';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />, // Public landing page (login)
      },
      {
        path: '/events',
        element: (
          <Events />
        ),
      },
      {
        path: '/community',
        element: (
          <AuthLayout authentication={true}>
            <CommunityProfiles />
          </AuthLayout>
        ),
      },
      {
        path: '/timeline',
        element: (
          <TimeLine />
        ),
      },
      {
        path: '/profile',
        element: (
          <AuthLayout authentication={true}>
            <ProfilePage />
          </AuthLayout>
        ),
      },
      {
        path: '/user-profile',
        element: (
          <AuthLayout authentication={true}>
            <UserProfile />
          </AuthLayout>
        ),
      },
      {
        path: '/user-details',
        element: (
          <AuthLayout authentication={true}>
            <UserDetails />
          </AuthLayout>
        ),
      },
      {
        path: '/admin',
        element: (
          <AuthLayout authentication={true}>
            <Admin />
          </AuthLayout>
        ),
      },
      {
        path: '/admin/dashboard',
        element: (
          <AuthLayout authentication={true}>
            <AdminDashboard />
          </AuthLayout>
        ),
      },
      {
        path: '/login',
        element: (
          <Login />
        ),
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