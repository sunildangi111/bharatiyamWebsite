import { useState, useEffect, useCallback } from "react";
import { debounce } from "lodash";
import { Check, X, Loader2 } from "lucide-react";
import { userService } from "../supabase/userService";
import { useNavigate } from "react-router-dom";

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
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-500" size={48} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
                <div className="bg-blue-500 text-white p-6 text-center">
                    <h1 className="text-3xl font-bold">Create Your Profile</h1>
                    <p className="text-blue-100 mt-2">Let's get you set up!</p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="relative">
                        <label htmlFor="profileId" className="block text-gray-600 font-medium mb-2">
                            Profile ID
                        </label>

                        <input
                            type="text"
                            id="profileId"
                            value={profileId}
                            onChange={(e) => setProfileId(e.target.value)}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            disabled={isLoading}
                        />
                        {profileId && (
                            <div className="absolute right-3 top-14 transform -translate-y-1/2">
                                {isCheckingAvailability ? (
                                    <Loader2 className="animate-spin text-blue-500" size={24} />
                                ) : isProfileIdAvailable ? (
                                    <Check className="text-green-500" />
                                ) : (
                                    <X className="text-red-500" />
                                )}
                            </div>
                        )}
                        {!isProfileIdAvailable && (
                            <p className="text-red-500 text-sm mt-1">Profile ID is already taken</p>
                        )}
                    </div>

                    {message && (
                        <div
                            className={`p-3 rounded-lg text-center ${message.includes("Successfully")
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                                }`}
                        >
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading || profileId.length === 0 || !isProfileIdAvailable || isCheckingAvailability}
                        className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-[1.02] disabled:bg-blue-300"
                    >
                        {isLoading ? "Saving..." : "Save Profile"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default ProfilePage;
