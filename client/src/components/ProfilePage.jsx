import { useState, useEffect, useCallback } from "react";
import { debounce } from "lodash";
import { Check, X, Loader2 } from "lucide-react";
import { userService } from "../supabase/userService";
import { useNavigate } from "react-router-dom";
import login_bg from "../assets/login.png";

const ProfilePage = () => {
    const [profileId, setProfileId] = useState("");
    const [isProfileIdAvailable, setIsProfileIdAvailable] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
    const [message, setMessage] = useState("");
    const [isProfileFetched, setIsProfileFetched] = useState(false); // State to track if profile is fetched
    const navigate = useNavigate();

    const checkUserProfileExistence = async () => {
        setIsLoading(true); // Show loader when fetching profile
        try {
            const user = await userService.getAuthenticatedUser(); // Assuming this function gets the current authenticated user
            console.log("user: ", user);

            if (user) {
                // Fetch user profile from the database
                const data = await userService.getUserProfile(user.id);
                console.log(data); // Should be an object now
                console.log(data ? data.user_id : "No profile found");

                if (data) {
                    // Profile exists, redirect to home page
                    console.log("Profile exists, redirecting to home...");
                    navigate("/");
                } else {
                    console.log("Profile does not exist or no data returned");
                }
            }
        } catch (error) {
            console.error("Error checking user profile existence:", error);
        } finally {
            setIsLoading(false); // Hide loader after fetching
            setIsProfileFetched(true); // Set profile as fetched
        }
    };

    // Checking for profile existence when the component mounts
    useEffect(() => {
        checkUserProfileExistence();
    }, []);

    const checkProfileIdAvailability = useCallback(
        debounce(async (id) => {
            if (!id) return;
            setIsCheckingAvailability(true);
            try {
                const users_list = await userService.listAllUsers();
                const isAvailable = !users_list.find((user) => user.profile_id === id);
                setIsProfileIdAvailable(isAvailable);
                if (!isAvailable) {
                    setMessage("Profile ID is already taken.");
                } else {
                    setMessage("");
                }
            } catch (err) {
                console.error("Error checking profile ID:", err);
            } finally {
                setIsCheckingAvailability(false);
            }
        }, 500),
        []
    );

    useEffect(() => {
        checkProfileIdAvailability(profileId);
        return () => checkProfileIdAvailability.cancel();
    }, [profileId, checkProfileIdAvailability]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage("");

        if (!isProfileIdAvailable || profileId === "") {
            setMessage("Profile ID is already taken.");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(false);
            navigate("/user-details", { state: { profile_id: profileId } });
        } catch (error) {
            setMessage(error.message || "An error occurred");
            setIsLoading(false);
        }
    };

    // If profile data isn't fetched yet, show the loader
    if (!isProfileFetched) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-500" size={48} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#560087] to-[#a802ab] flex items-center justify-center p-4">
            {/* Error Message at the Top Right Corner  */}
            {message && (
                <div className="fixed top-20 mt-5 right-4 bg-red-500 text-white p-3 rounded-md shadow-lg animate-slide-down">
                    {message}
                </div>
            )}


            <div className="relative w-full max-w-4xl flex flex-col items-center">
                {/* Image Container */}
                <img
                    className="w-full max-w-md md:max-w-lg lg:max-w-xl mt-20"
                    src={login_bg}
                    alt="Login Background"
                />

                {/* Form Overlay */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-xs md:max-w-sm flex flex-col items-center">
                    <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col items-center">
                        <div className="relative w-1/2">
                            <input
                                type="text"
                                id="profileId"
                                value={profileId}
                                onChange={(e) => setProfileId(e.target.value)}
                                className="w-full p-3 py-4 rounded-md border-2 font-jersey-25 placeholder-black text-black border-black focus:outline-none focus:ring-2 pr-10" // Add padding-right for the icon
                                placeholder="Enter your Profile ID"
                            />
                            {/* Loading Indicator Inside Input */}
                            <div className="absolute inset-y-0 right-2 flex items-center">
                                {isCheckingAvailability ? (
                                    <Loader2 className="animate-spin text-purple-500" size={20} />
                                ) : isProfileIdAvailable ? (
                                    <Check className="text-green-500" size={20} />
                                ) : (
                                    <X className="text-red-500" size={20} />
                                )}
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading || !isProfileIdAvailable}
                            className="w-2/5 bg-[#3c3c85] border-2 border-black text-white p-2 rounded-sm hover:bg-purple transition-colors"
                        >
                            <h1 className="font-jersey-25">{isLoading ? "Loading..." : "Submit"}</h1>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;