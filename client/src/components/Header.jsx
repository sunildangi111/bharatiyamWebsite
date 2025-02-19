"use client"

import { useEffect, useState, useRef } from "react"
import { Link, useNavigate } from "react-router-dom"
import { authService } from "../supabase/authService"
import { useDispatch, useSelector } from "react-redux"
import { setUser, clearUser } from "../store/userAuthSlice"
import logo from "../assets/pinkLogoBhartiyam.png"
import logo1 from "../assets/Nav.png"
import { User } from "lucide-react"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const hasCheckedProfile = useRef(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.userAuth.user)

  useEffect(() => {
    const fetchSession = async () => {
      setIsLoading(true)
      try {
        const session = await authService.getSession()
        if (session) {
          dispatch(setUser(session.user))
        } else {
          dispatch(clearUser())
        }
      } catch (error) {
        console.error("Error fetching session:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSession()

    const { data: authListener } = authService.onAuthStateChange((_event, session) => {
      if (session) {
        dispatch(setUser(session.user))
      } else {
        dispatch(clearUser())
      }
    })

    return () => {
      authListener?.subscription?.unsubscribe()
    }
  }, [dispatch])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        console.log("Tab is focused, but not running profile check again.")
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await authService.signOut()
      sessionStorage.removeItem("profileChecked")
      dispatch(clearUser())
      navigate("/")
    } catch (error) {
      console.error("Error during logout:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const signInWithGoogle = async () => {
    navigate("/login")
  }

  const MenuIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  const CloseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  return (
    <div className="bg-transparent fixed top-0 left-0 right-0 z-50  mt-2">
      {/* Mobile Navbar */}
      <div className="md:hidden w-full px-4 py-2 ">
        <div className="bg-[#C33873] rounded-full flex justify-between items-center h-16">
          <Link to="/" className="px-4">
            <img
              className="w-[30vw] sm:w-[25vw] h-auto object-contain"
              src={logo1 || "/placeholder.svg"}
              alt="Navbar Logo"
            />
          </Link>
          <div className="px-4 text-white cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <MenuIcon />
          </div>
        </div>
      </div>

      {/* Desktop Navbar */}
      <div className="hidden md:block w-full px-10 relative md:flex flex-row justify-between items-center sm:w-full md:w-auto">
        <svg
          className="relative"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          viewBox="0 0 1800 100"
          fill="none"
        >
          <path
            d="M0 20C0 8.9543 8.95431 0 20 0H1780C1791.05 0 1800 8.95431 1800 20V80C1800 91.0457 1791.05 100 1780 100H1014.92C1003.87 100 994.915 91.0457 994.915 80V59.0988C994.915 48.0531 985.961 39.0988 974.915 39.0988H825.085C814.039 39.0988 805.085 48.0531 805.085 59.0988V80C805.085 91.0457 796.13 100 785.085 100H20C8.95434 100 0 91.0457 0 80V20Z"
            fill="#C33873"
          />
        </svg>

        <div className="hidden md:flex h-min-full left-14 absolute items-center pr-32 justify-evenly w-[50%]">
        <Link to="/" className="text-white font-semibold hover:underline">
            Home
          </Link>
          <Link to="/about" className="text-white font-semibold hover:underline">
            About
          </Link>
          <Link to="/events" className="text-white font-semibold hover:underline">
            Events
          </Link>
          <Link to="/departments" className="text-white font-semibold hover:underline">
            Departments
          </Link>
          <Link to="/clubs" className="text-white font-semibold hover:underline">
            Clubs
          </Link>
          <Link to="/sponsor" className="text-white font-semibold hover:underline">
            Sponsor
          </Link>
        </div>

        <Link to="/" className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 px-2 mt-3 rounded-md sm:px-7 z-30">
          <img className="w-[8vw] h-auto object-contain" src={logo || "/placeholder.svg"} alt="Navbar Logo" />
        </Link>

        <div className="hidden md:flex h-full right-14 space-x-6 absolute pl-32 justify-evenly items-center w-1/2">
          <Link to="/team" className="text-white font-semibold hover:underline">
            Team
          </Link>
          <Link to="/schedule" className="text-white font-semibold hover:underline">
            Schedule
          </Link>
          <Link to="/community-profile" className="text-white font-semibold hover:underline">
            BVPians
          </Link>
          <Link to="/user-profile" className="text-white font-semibold hover:underline">
            <User size={20} className="inline-block mr-2" />
            Profile
          </Link>
          {user ? (
            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="bg-white text-[#C33873] px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Logging out..." : "Logout"}
            </button>
          ) : (
            <button
              onClick={signInWithGoogle}
              disabled={isLoading}
              className="bg-white text-[#C33873] px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-[#C33873] flex flex-col items-center justify-center space-y-6 text-white text-xl font-semibold transition-transform duration-300 z-50 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="absolute top-4 w-full px-6 flex justify-between items-center">
          <img
            className="w-[30vw] sm:w-[25vw] h-auto object-contain"
            src={logo1 || "/placeholder.svg"}
            alt="Navbar Logo"
          />
          <div className="text-3xl cursor-pointer" onClick={() => setIsMenuOpen(false)}>
            <CloseIcon />
          </div>
        </div>

        <Link to="/" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Home
        </Link>
        <Link to="/about" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          About
        </Link>
        <Link to="/events" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Events
        </Link>
        <Link to="/departments" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Departments
        </Link>
        <Link to="/clubs" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Clubs
        </Link>
        <Link to="/sponsor" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Sponsor
        </Link>
        <Link to="/team" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Team
        </Link>
        <Link to="/schedule" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          Schedule
        </Link>
        <Link to="/community-profile" className="hover:underline" onClick={() => setIsMenuOpen(false)}>
          BVPians
        </Link>
        <Link to="/user-profile" className="hover:underline flex items-center" onClick={() => setIsMenuOpen(false)}>
          <User size={24} className="inline-block mr-2" />
          Profile
        </Link>
        {user ? (
          <button
            onClick={handleLogout}
            disabled={isLoading}
            className="bg-white text-[#C33873] px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Logging out..." : "Logout"}
          </button>
        ) : (
          <button
            onClick={signInWithGoogle}
            disabled={isLoading}
            className="bg-white text-[#C33873] px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        )}
      </div>

      {/* Loader */}
      {isLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
        </div>
      )}
    </div>
  )
}

export default Header