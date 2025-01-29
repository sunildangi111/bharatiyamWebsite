import { useState, useEffect } from "react";
import { Camera, Check, X, Loader2 } from "lucide-react";
import { userService } from "../supabase/userService";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../store/profileSlice";
import { useNavigate } from 'react-router-dom';
import { supabase } from "../supabase/supabaseClient"; // Import your Supabase client

const UserDetails = () => {
    const [profileId, setProfileId] = useState("");
    const [fullName, setFullName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [bio, setBio] = useState("");
    const [address, setAddress] = useState("");
    const [collegeName, setCollegeName] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [showModal, setShowModal] = useState(false);
    const location = useLocation();
    const { profile_id } = location.state || {};
    const user = useSelector((state) => state.userAuth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleProfilePictureUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return setMessage("No file selected.");

        // Check if the file size is greater than 4MB
        if (file.size > 4 * 1024 * 1024) {
            return setMessage("File size must be less than 4MB.");
        }

        try {
            const reader = new FileReader();
            reader.onloadend = async () => {
                setPhotoUrl(reader.result);
                setMessage("Profile Photo Uploaded Successfully!");
                setShowModal(true);

                // Upload to Supabase Storage
                const { data, error } = await supabase.storage
                    .from('profile-photo')
                    .upload(`${user.id}/${file.name}`, file, {
                        cacheControl: '3600',
                        upsert: true
                    });

                if (error) throw error;

                // Get the public URL
                const { data: { publicUrl } } = supabase.storage
                    .from('profile-photo')
                    .getPublicUrl(`${user.id}/${file.name}`);

                setPhotoUrl(publicUrl);
            };
            reader.readAsDataURL(file);
        } catch (err) {
            setMessage("Unexpected error during upload.");
            setShowModal(true);
        }
    };

    const allFieldsAreFilled = () => {
        return (
            fullName.trim() !== "" &&
            phoneNumber.trim().length === 10 &&
            bio.trim() !== "" &&
            address.trim() !== "" &&
            collegeName.trim() !== ""
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const userProfile = {
                user_id: user.id,
                profile_id: profile_id,
                full_name: fullName,
                phone_number: phoneNumber,
                bio: bio,
                photo_url: photoUrl,
                address: address,
                college_name: collegeName,
            };

            await userService.createUserProfile(userProfile);
            setMessage("Profile created successfully!");
            dispatch(setProfile());
            navigate("/");

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () => setShowModal(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
                <div className="bg-blue-500 text-white p-6 text-center">
                    <h1 className="text-3xl font-bold">Create Your Profile</h1>
                    <p className="text-blue-100 mt-2">Let's get you set up!</p>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label htmlFor="photoUrl" className="block text-gray-600 font-medium mb-2">Profile Picture</label>
                        <div className="relative w-32 h-32 mx-auto group">
                            {photoUrl ? (
                                <img
                                    src={photoUrl}
                                    alt="Profile"
                                    className="w-full h-full rounded-full object-cover border-4 border-blue-300"
                                />
                            ) : (
                                <div className="w-full h-full bg-blue-100 rounded-full flex items-center justify-center">
                                    <Camera className="text-blue-500 w-12 h-12" />
                                </div>
                            )}
                            <input
                                type="file"
                                id="photoUrl"
                                accept="image/*"
                                onChange={handleProfilePictureUpload}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <div className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-2 shadow-lg">
                                <Camera className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="fullName" className="block text-gray-600 font-medium mb-2">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <div>
                        <label htmlFor="phoneNumber" className="block text-gray-600 font-medium mb-2">Phone Number</label>
                        <input
                            type="tel"
                            id="phoneNumber"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <div>
                        <label htmlFor="bio" className="block text-gray-600 font-medium mb-2">Bio</label>
                        <textarea
                            id="bio"
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition min-h-[100px]"
                        ></textarea>
                    </div>

                    <div>
                        <label htmlFor="address" className="block text-gray-600 font-medium mb-2">Address</label>
                        <input
                            type="text"
                            id="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <div>
                        <label htmlFor="collegeName" className="block text-gray-600 font-medium mb-2">College Name</label>
                        <input
                            type="text"
                            id="collegeName"
                            value={collegeName}
                            onChange={(e) => setCollegeName(e.target.value)}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    {message && (
                        <div className={`p-3 rounded-lg text-center ${message.includes('Successfully')
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !allFieldsAreFilled()}
                        className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-[1.02] disabled:bg-blue-300"
                    >
                        {loading ? "Saving..." : "Save Profile"}
                    </button>
                </form>
            </div>

            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
                        <div className="text-center">
                            <p className="text-lg">{message}</p>
                        </div>
                        <div className="flex justify-end mt-4">
                            <button
                                onClick={closeModal}
                                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDetails;