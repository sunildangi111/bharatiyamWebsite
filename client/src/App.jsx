import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import { setUser, setLoading } from './store/userAuthSlice';
import { userService } from './supabase/userService';
import Navbar from './components/Navbar/Navbar';
import ScrollToTop from './ScrollToTop';

const App = () => {
  const { isAuthenticated } = useSelector((state) => state.userAuth);
  const user = useSelector((state) => state.userAuth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const checkProfileOnce = async () => {
      const profileChecked = sessionStorage.getItem("profileChecked");
      if (isAuthenticated && user?.id && !profileChecked) {
        try {
          const profile = await userService.getUserProfile(user.id);
          console.log("Profile data received:", profile);
          if (!profile || (typeof profile === 'object' && Object.keys(profile).length === 0)) {
            console.log("No profile found, redirecting to /profile...");
            navigate("/profile");
          } else {
            console.log("Profile exists, no need to redirect.");
          }
          sessionStorage.setItem("profileChecked", "true");
        } catch (error) {
          console.error("Error checking user profile:", error);
          navigate("/profile");
        }
      } else {
        console.log("Conditions not met for profile check:", {
          isAuthenticated,
          userId: user?.id,
          profileChecked
        });
      }
    };
    checkProfileOnce();
  }, [isAuthenticated, user, navigate]);



  return (
    <div className="min-h-screen flex flex-wrap content-between">
      <div className="w-full block">
        <Header />
        {/* <Navbar/> */}
        <main>
          <ScrollToTop/>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
