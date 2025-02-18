import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider, useDispatch, useSelector } from 'react-redux';
import App from './App';
import store from './store/store';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import AuthComponent from './components/AuthComponent';
import ProfilePage from './components/ProfilePage';
import UserProfile from './components/UserProfile'; // Ensure this is imported
import UserDetails from './components/UserDetails';
import Dashboard from './components/Dashboard';
import Home from './pages/Home';
import AuthLayout from './components/ProtectedLayout/AuthLayout'
import Login from './components/Login/login';
import Admin from './pages/Admin';
import { AdminDashboard } from './pages/AdminDashboard';
import Events from './pages/Events';
import { TimeLine } from './pages/TimeLine';
import CommunityProfiles from './components/CommunityProfile/Community-profile';
import Schedule from './pages/Schedule';
import Team from './pages/Team';
import About from './pages/About';
import Sponsor from './pages/Sponsor';
import Department from './pages/Department';
import Clubs from './pages/Clubs';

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
        path: '/community-profile',
        element: (
          <CommunityProfiles />
        ),
      },
      {
        path: '/schedule',
        element: (
          <Schedule />
        ),
      },
      {
        path: '/team',
        element: (
          <Team />
        ),
      },
      {
        path: '/about',
        element: (
          <About />
        ),
      },
      {
        path: '/sponsor',
        element: (
          <Sponsor />
        ),
      },
      {
        path: '/departments',
        element: (
          <AuthLayout authentication={true}>
          <Department />
          </AuthLayout>
        ),
      },
      {
        path: '/clubs',
        element: (
          <AuthLayout authentication={true}>
          <Clubs />
          </AuthLayout>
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