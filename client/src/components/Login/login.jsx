import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { authService } from "../../supabase/authService";

const Login = () => {
    const navigate = useNavigate();
    const [loading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);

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

            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("user", JSON.stringify(user));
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
            className="min-h-screen flex justify-center items-center bg-[#4B2A85] px-4"
        >
            <div className="max-w-md w-full">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-4xl md:text-6xl font-jersey-25 text-white font-bold mb-4 drop-shadow-[0_5px_5px_rgba(0,0,0,0.4)]">
                        BHARTIYAM
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    className="bg-white rounded-lg shadow-[0_10px_20px_rgba(0,0,0,0.3)] p-8 w-full text-center 
                             border-2 border-[#E94B97] hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] 
                             transition-all duration-300"
                >
                    <div className="mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#4B2A85] mb-4">
                            Sign in to Continue
                        </h2>
                        <p className="text-[#6B3DAF] text-sm md:text-base">
                            Use your Google account to access all features
                        </p>
                    </div>

                    <button
                        onClick={login}
                        disabled={loading}
                        className="w-full bg-[#E94B97] text-white px-6 py-3 rounded-full font-semibold
                                 hover:bg-[#D63884] transition-colors duration-300 
                                 shadow-[0_5px_15px_rgba(0,0,0,0.2)]
                                 disabled:opacity-70 disabled:cursor-not-allowed
                                 flex items-center justify-center gap-3"
                    >
                        {loading ? (
                            <div className="flex items-center gap-3">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Signing in...</span>
                            </div>
                        ) : (
                            <>
                                <svg className="w-6 h-6" viewBox="0 0 24 24">
                                    <path
                                        fill="currentColor"
                                        d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"
                                    />
                                </svg>
                                <span>Sign in with Google</span>
                            </>
                        )}
                    </button>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Login;