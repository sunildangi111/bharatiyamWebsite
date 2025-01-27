import React, { useState } from 'react'
import { Menu, X, User, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom';
import { authService } from '../supabase/authService';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false)
    authService.signOut();
    navigate('/');
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center relative">
        {/* Logo */}
        <a 
          href="/" 
          className="text-2xl font-bold tracking-wider hover:text-gray-200 transition-colors duration-300"
        >
          Bhartiyam2025
        </a>

        {isLoggedIn && (
          <div className="flex items-center space-x-4">

            {/* User Profile Icon */}
            <div className="hidden md:block">
              <User 
                size={28} 
                className="text-white hover:text-gray-200 cursor-pointer transition-colors" 
                onClick={() => {
                  navigate('/user-profile')
                }}
              />
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button 
                onClick={toggleMenu} 
                className="text-white focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <a 
                href="/" 
                className="px-3 py-2 rounded-md hover:bg-indigo-500 transition-colors"
              >
                Dashboard
              </a>
              <button
                onClick={handleLogout}
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          </div>
        )}

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && isLoggedIn && (
          <div className="md:hidden absolute top-full left-0 w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-4 shadow-lg z-50">
            <div className="container mx-auto flex flex-col space-y-4 px-4">
              <a 
                href="/search"
                className="text-white hover:text-gray-200 transition-colors flex items-center"
              >
                <Search size={24} className="mr-2" />
                Search
              </a>
              <a 
                href="/user-profile"
                className="text-white hover:text-gray-200 transition-colors flex items-center"
              >
                <User size={24} className="mr-2" />
                Profile
              </a>
              <a 
                href="/dashboard" 
                className="text-white hover:text-gray-200 transition-colors"
                onClick={toggleMenu}
              >
                Dashboard
              </a>
              <button
                onClick={() => {
                  handleLogout()
                  toggleMenu()
                }}
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 w-full text-left"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar