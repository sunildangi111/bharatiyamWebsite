import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom'; // Import useHistory for navigation
import { authService } from "../supabase/authService";
import { setUser, clearUser } from "../store/userAuthSlice";
import { supabase } from "../supabase/supabaseClient";
import { userService } from "../supabase/userService";

const AuthComponent = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);
    const navigate = useNavigate(); // Initialize useHistory
    const [session, setSession] = useState(null);
    const [authMode, setAuthMode] = useState("select");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        authService.getSession().then((session) => {
            if (session) {
                dispatch(setUser(session.user)); // Store user in Redux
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

    // Function to check if the user's profile exists in the database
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
                navigate("/");  // Navigate to homepage if profile exists
            }
        } catch (error) {
            console.error("Error checking user profile:", error);
            navigate("/profile");  // Redirect to profile setup if any error occurs
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const user = await authService.signInWithGoogle();
            dispatch(setUser(user));
            checkUserProfile(user.id); // Check if the profile exists after login
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleEmailSignIn = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const user = await authService.signInWithEmail(email);
            setMessage("Check your email for the login link!");
            dispatch(setUser(user));
            checkUserProfile(user.id); // Check if the profile exists after login
        } catch (error) {
            setMessage(error.message);
        }
        setLoading(false);
    };

    const handlePhoneSignIn = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const { error } = await supabase.auth.signInWithOtp({ phone });

            if (error) {
                console.error("Supabase Error:", error.message);
                setMessage(error.message);
            } else {
                setMessage("Check your phone for the OTP!");
            }
        } catch (error) {
            console.error("Unexpected Error:", error);
            setMessage(error.message);
        }

        setLoading(false);
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            await authService.verifyOtp(phone, otp);
            setMessage("Successfully logged in!");
        } catch (error) {
            setMessage(error.message);
        }

        setLoading(false);
    };

    const handleSignOut = async () => {
        try {
            await authService.signOut();
            dispatch(clearUser());
        } catch (error) {
            setMessage(error.message);
        }
    };

    if (session) {
        return (
            <div className="p-4">
                <h2 className="text-xl font-bold mb-4">
                    Welcome, {session.user.email || session.user.phone}
                </h2>
                <div className="space-x-4">
                    <button 
                        onClick={() => navigate('/user-profile')} 
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        View Profile
                    </button>
                    <button 
                        onClick={handleSignOut} 
                        className="bg-red-500 text-white px-4 py-2 rounded"
                    >
                        Sign out
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 max-w-md mx-auto">
            {authMode === "select" && (
                <div className="space-y-4">
                    <button onClick={handleGoogleSignIn} className="w-full bg-blue-500 text-white px-4 py-2 rounded">
                        Sign in with Google
                    </button>
                    <button onClick={() => setAuthMode("email")} className="w-full bg-green-500 text-white px-4 py-2 rounded">
                        Sign in with Email
                    </button>
                    <button onClick={() => setAuthMode("phone")} className="w-full bg-purple-500 text-white px-4 py-2 rounded">
                        Sign in with Phone
                    </button>
                </div>
            )}

            {authMode === "email" && (
                <form onSubmit={handleEmailSignIn} className="space-y-4">
                    <input type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <button type="submit" disabled={loading}>
                        {loading ? "Loading..." : "Send magic link"}
                    </button>
                </form>
            )}

            {authMode === "phone" && (
                <form onSubmit={otp ? handleVerifyOtp : handlePhoneSignIn} className="space-y-4">
                    {!otp && (
                        <input
                            type="tel"
                            placeholder="Phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    )}
                    {otp && (
                        <input
                            type="text"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />
                    )}
                    <button type="submit" disabled={loading}>
                        {loading ? "Loading..." : otp ? "Verify OTP" : "Send OTP"}
                    </button>
                </form>
            )}

            {message && <div>{message}</div>}
        </div>
    );
};

export default AuthComponent;
