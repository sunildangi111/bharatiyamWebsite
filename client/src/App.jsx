import React from 'react';
import { useSelector } from 'react-redux';
import { Outlet, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';

const App = () => {
  const { isAuthenticated } = useSelector((state) => state.userAuth);
  const user = useSelector((state) => state.userAuth.user);
  
  return (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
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