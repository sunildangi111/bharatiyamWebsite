import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js'; // Import supabase client
import '../index.css';
import { useDispatch, useSelector } from "react-redux";
import { authService } from '../supabase/authService';
import { userService } from '../supabase/userService';
import { setUser, clearUser } from "../store/userAuthSlice";
import { useNavigate } from 'react-router-dom'; // Import useHistory for navigation
import { setProfile } from '../store/profileSlice';
import Lottie from "lottie-react";
import loading_indicator from '../assets/animation/loading-indicator.json'

// Initialize supabase client
const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

const AuthComponent = () => {
    // const [user, setUser] = useState(null);
    const [authMode, setAuthMode] = useState("select");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [collegeName, setCollegeName] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [session, setSession] = useState(null);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);
    const navigate = useNavigate();


    useEffect(() => {
        // authService.signOut()
        setLoading(true)
    }, [])


    const signInWithGoogle = async () => {
        try {
            const { user, error } = await authService.signInWithGoogle();

            if (error) {
                setMessage(error.message);
                return;
            }

            dispatch(setUser(user))
            setMessage("Successfully signed in with Google");
        } catch (error) {
            setMessage(error.message);
        }
    };


    const handleSignOut = async () => {
        try {
            await authService.signOut();
            setUser(null);
            setAuthMode("select");
            setMessage("Signed out successfully");
        } catch (error) {
            setMessage(error.message);
        }
    };

    const checkUserProfile = async (userId) => {

        console.log("Checking profile for userId:", userId);

        if (!userId) {
            console.error("User ID is undefined or null.");
            return; // Prevent further execution
        }

        try {
            const profile = await userService.getUserProfile(userId);
            if (profile) {
                console.log("Profile found:", profile);
                dispatch(setUser(profile))
                dispatch(setProfile())
                navigate("/user-dashboard");  // Navigate to homepage if profile exists
                setLoading(false);
            }
        } catch (error) {
            console.error("Error checking user profile:", error);
            navigate("/profile");  // Redirect to profile setup if any error occurs
            setLoading(false);
        }
    };


    useEffect(() => {
        setLoading(true);
        authService.getSession().then((session) => {
            if (session) {
                console.log("GET SESSION: ", session);
            }
            setSession(session);
        });

        const { data: authListener } = authService.onAuthStateChange(
            (_event, session) => {
                if (session) {
                    dispatch(setUser(session.user)); // Update Redux state when session changes
                    checkUserProfile(session.user.id); // Check if the profile exists in the database
                } else {
                    dispatch(clearUser());
                }
                setSession(session);
            }
        );

        return () => {
            authListener?.subscription?.unsubscribe?.();
        };
    }, []);

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user) return;

            try {
                const { data: { user: fetchedUser }, error: authError } = await supabase.auth.getUser();
                console.log("Retrieved user: ", fetchedUser);
            } catch (err) {
                console.error("Error fetching user profile:", err.message);
            }
        };

        fetchUserData();
    }, [user]);

    setTimeout(() => {
        setLoading(false);
    }, 1500);

    return (
        <>
            {loading ?
                (
                    <div className="flex items-center justify-center min-h-screen">
                        <Lottie animationData={loading_indicator} loop={true} style={{ width: 200, height: 200 }} />
                    </div>
                )
                :
                (<div className="min-h-screen  flex items-center justify-center p-4">
                    {authMode === "select" && (
                        <button
                            onClick={signInWithGoogle}
                            className="max-w-50 bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-100 transition-all"
                        >
                            Sign In
                        </button>

                    )}


                </div>)}
        </>
    );
};

export default AuthComponent;