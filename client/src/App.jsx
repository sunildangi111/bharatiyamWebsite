import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import { setUser, setLoading } from './store/userAuthSlice';

const App = () => {
  const { isAuthenticated } = useSelector((state) => state.userAuth);
  const user = useSelector((state) => state.userAuth.user);

  const dispatch = useDispatch();

  useEffect(() => {
    // Check if the user is already authenticated (e.g., from localStorage)
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

    if (isAuthenticated) {
      dispatch(setUser({})); // Update Redux state
    }

    dispatch(setLoading(false)); // Mark Redux state as initialized
  }, [dispatch]);


  return (
    <div className="min-h-screen flex flex-wrap content-between bg-white">
      <div className="w-full block">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;