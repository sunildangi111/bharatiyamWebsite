import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { authService } from "../../supabase/authService";

const Login = () => {
    const navigate = useNavigate();
    const [loading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);

    // Redirect to /profile immediately after user is set
    useEffect(() => {
        if (user?.id) {
            console.log("User authenticated, navigating to /profile...");
            navigate("/profile");
        }
    }, [user, navigate]);

    const login = async () => {
        setIsLoading(true);
        try {
            const { data, error } = await authService.signInWithGoogle();
            if (error) {
                console.error("Google Sign-In Error:", error.message);
                setIsLoading(false);
                return;
            }

            console.log("Google Auth Response:", data);

            if (!data || !data.user) {
                console.error("Sign-in failed: User data is missing.");
                setIsLoading(false);
                return;
            }

            const user = data.user;

            // Save authentication status and user data in localStorage
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("user", JSON.stringify(user));

            // Update Redux store with user data
            dispatch(setUser(user));
            console.log("User dispatched to Redux:", user);

        } catch (error) {
            console.error("Sign-in Error:", error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-h-screen flex justify-center items-center bg-gray-100"
        >
            <div className="bg-white rounded-md shadow-lg p-8 w-80 text-center">
                <h2 className="text-2xl font-semibold mb-6">Sign in with Google</h2>
                <button
                    onClick={login}
                    disabled={loading}
                    className="flex items-center justify-center bg-blue-600 text-white px-6 py-2 rounded-md w-full"
                >
                    {loading ? "Loading..." : "Sign in with Google"}
                </button>
            </div>
        </motion.div>
    );
};

export default Login;
