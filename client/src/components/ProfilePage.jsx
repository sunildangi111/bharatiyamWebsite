import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/supabaseClient";
import { userService } from "../supabase/userService"; // Assuming userService handles Supabase queries
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../store/profileSlice";

const ProfilePage = () => {
    const [profileId, setProfileId] = useState("");
    const [fullName, setFullName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [bio, setBio] = useState("");
    const [address, setAddress] = useState("");
    const [collegeName, setCollegeName] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [isProfileIdAvailable, setIsProfileIdAvailable] = useState(true);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);
    const profile = useSelector((state) => state.profile.isProfile);

    // const isProfileExist = async () =>
    //     {
    //         const profile = await userService.getUserProfile(user.id);
    //         if (profile) {
    //             console.log("Profile found:", profile);
    //             dispatch(setProfile(true));
    //             navigate("/");  // Navigate to homepage if profile exists
    //         }
    //     }

        useEffect(() => {

            // isProfileExist();
            // Check if profileId is unique in real-time
            const checkProfileIdAvailability = async (profileId) => {
                if (!profileId) {
                    console.error("Profile ID is undefined or empty");
                    return false; // Prevent query execution
                }

                try {
                    const { data, error } = await supabase
                        .from("userprofile")
                        .select("profile_id")
                        .eq("profile_id", profileId);

                    if (error) {
                        console.error("Error checking profile ID:", error.message);
                        return false;
                    }

                    if (!data || data.length === 0) {
                        return true; // Profile ID is available
                    }

                    console.warn("Profile ID already exists:", profileId);
                    return false; // Profile ID is taken
                } catch (err) {
                    console.error("Unexpected error:", err);
                    return false;
                }
            };


            checkProfileIdAvailability();
        }, [profileId]);

        const handleProfilePictureUpload = async (e) => {
            const file = e.target.files[0];
            if (!file) {
                setMessage("No file selected.");
                return;
            }

            const fileName = `${Date.now()}-${file.name}`;
            try {
                const { data, error } = await supabase.storage
                    .from("profile-photo")
                    .upload(fileName, file);

                if (error) {
                    console.error("Error uploading profile picture:", error);  // Log detailed error
                    setMessage("Error uploading profile picture: " + error.message); // Display error message
                } else {
                    const imageUrl = supabase.storage
                        .from("profile-photo")
                        .getPublicUrl(data.path);  // Generate public URL

                    console.log(imageUrl.data.publicUrl);

                    setPhotoUrl(imageUrl.data.publicUrl);  // Store the public URL
                    console.log("File uploaded successfully:", imageUrl.data.publicUrl);// Set the URL of the uploaded image
                }
            } catch (err) {
                console.error("Unexpected error:", err); // Log unexpected errors
                setMessage("Unexpected error during upload.");
            }
        };

        const handleSubmit = async (e) => {
            e.preventDefault();
            setLoading(true);
            setMessage("");

            if (!isProfileIdAvailable) {
                setMessage("Profile ID is already taken. Please choose a different one.");
                setLoading(false);
                return;
            }
            console.log(user.id);

            if (user && user.id) {
                console.log("User ID:", user.id);
            } else {
                console.error("User data is null or 'id' is missing.");
            }

            try {
                const userProfile = {
                    user_id: user.id,
                    profile_id: profileId,
                    full_name: fullName,
                    phone_number: phoneNumber,
                    bio: bio,
                    photo_url: photoUrl,
                    address: address,
                    college_name: collegeName,
                };

                await userService.createUserProfile(userProfile);
                console.log("hey1");
                dispatch(setProfile());
                navigate("/"); // Redirect to the home page after profile creation
            } catch (error) {
                console.log("hey2");

                setMessage(error.message);
            }

            setLoading(false);
            navigate("/");
        };

        return (
            <div className="p-4 max-w-md mx-auto">
                <h1 className="text-2xl font-bold mb-4">Create Your Profile</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="profileId" className="block">Profile ID</label>
                        <input
                            type="text"
                            id="profileId"
                            value={profileId}
                            onChange={(e) => setProfileId(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                        {!isProfileIdAvailable && <p className="text-red-500">Profile ID is already taken</p>}
                    </div>

                    <div>
                        <label htmlFor="fullName" className="block">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label htmlFor="phoneNumber" className="block">Phone Number</label>
                        <input
                            type="tel"
                            id="phoneNumber"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label htmlFor="bio" className="block">Bio</label>
                        <textarea
                            id="bio"
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label htmlFor="address" className="block">Address</label>
                        <input
                            type="text"
                            id="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label htmlFor="collegeName" className="block">College Name</label>
                        <input
                            type="text"
                            id="collegeName"
                            value={collegeName}
                            onChange={(e) => setCollegeName(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label htmlFor="photoUrl" className="block">Profile Picture</label>
                        <input
                            type="file"
                            id="photoUrl"
                            accept="image/*"
                            onChange={handleProfilePictureUpload}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    {message && <p className="text-red-500">{message}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        {loading ? "Saving..." : "Save Profile"}
                    </button>
                </form>
            </div>
        );
    };

    export default ProfilePage;
