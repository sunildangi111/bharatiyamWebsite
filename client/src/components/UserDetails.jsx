import { useState, useEffect } from "react";
import { Camera, Check, X, Loader2 } from "lucide-react";
import { userService } from "../supabase/userService";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../store/profileSlice";
import { useNavigate } from 'react-router-dom';
import { supabase } from "../supabase/supabaseClient"; // Import your Supabase client
import register_bg from "../assets/images/UserDetails/bg.png";

const UserDetails = () => {
    const [fullName, setFullName] = useState("");
    const [prn, setPrn] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [address, setAddress] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [collegeName, setCollegeName] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes
    const [message, setMessage] = useState("");

    const user = useSelector((state) => state.userAuth.user);
    const location = useLocation();
    const { profile_id } = location.state || {};
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleProfilePictureUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) {
            setMessage("No file selected.");
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setMessage("File size exceeds the limit of 2MB.");
            return;
        }

        const userId = user.id;
        const fileName = `${Date.now()}-${file.name}`;
        const filePath = `${userId}/${fileName}`;

        try {
            setLoading(true);

            const { data: existingFiles, error: listError } = await supabase.storage
                .from("profile-photo")
                .list(userId);

            if (listError && listError.message !== 'Not Found') {
                console.error("Error listing files:", listError);
                setMessage("Error accessing storage.");
                return;
            }

            if (existingFiles && existingFiles.length > 0) {
                const filesToRemove = existingFiles.map(file => `${userId}/${file.name}`);
                const { error: removeError } = await supabase.storage
                    .from("profile-photo")
                    .remove(filesToRemove);

                if (removeError) {
                    console.error("Error deleting files:", removeError);
                    setMessage("Error deleting existing profile pictures.");
                    return;
                }
            }

            const { data, error: uploadError } = await supabase.storage
                .from("profile-photo")
                .upload(filePath, file, {
                    cacheControl: '3600',
                    upsert: false
                });

            if (uploadError) {
                console.error("Error uploading profile picture:", uploadError);
                setMessage("Error uploading profile picture: " + uploadError.message);
                return;
            }

            const { data: { publicUrl } } = supabase.storage
                .from("profile-photo")
                .getPublicUrl(filePath);

            setPhotoUrl(publicUrl);
            setMessage("Successfully uploaded!");

        } catch (err) {
            console.error("Unexpected error:", err);
            setMessage("Unexpected error during upload.");
        } finally {
            setLoading(false);
        }
    };

    const allFieldsAreFilled = () => {
        return (
            fullName.trim() !== "" &&
            phoneNo.trim().length === 10 &&
            bio.trim() !== "" &&
            address.trim() !== "" &&
            collegeName.trim() !== "" &&
            prn.trim() !== ""
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const userProfile = {
                user_id: user.id,
                profile_id: profile_id,
                full_name: fullName,
                phone_number: phoneNo, // Fixed: Changed phoneNumber to phoneNo
                bio: bio,
                photo_url: photoUrl,
                address: address,
                college_name: collegeName,
                prn: prn,
                email: email,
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
        <div
            className="min-h-screen bg-cover bg-fixed overflow-y-auto bg-center flex flex-col"
            style={{ backgroundImage: `url(${register_bg})` }}
        >
            <div className="flex min-h-screen p-6 md:p-16 items-center justify-center flex-col w-full">
                <h1 className="text-5xl font-bold text-white font-jersey mb-4">Create Your Profile</h1>
                {message && (
                    <div className={`p-3 rounded-lg text-center ${message.includes('Successfully')
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                        }`}>
                        {message}
                    </div>
                )}

                <div className="w-48 h-48 rounded-full mb-6 bg-gradient-to-t from-pink-200 to-pink-200 border-4 border-pink-500 flex items-center justify-center relative">
                    {loading ? (
                        <div className="w-full h-full bg-blue-100 rounded-full flex items-center justify-center">
                            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
                        </div>
                    ) : photoUrl ? (
                        <img
                            src={photoUrl}
                            alt="Profile"
                            className="rounded-full object-cover w-full h-full"
                        />
                    ) : (
                        <div className="w-full h-full bg-blue-100 rounded-full flex items-center justify-center">
                            <Camera className="text-blue-500 w-12 h-12" />
                        </div>
                    )}

                    <label
                        htmlFor="photoUrl"
                        className="absolute bottom-6 right-0 bg-blue-500 text-white rounded-full p-2 shadow-lg cursor-pointer hover:bg-blue-600 transition-colors"
                    >
                        <Camera className="w-5 h-5" />
                    </label>
                </div>

                <label htmlFor="photoUrl" className="block text-white font-bold text-xl md:text-2xl font-jersey mb-12">
                    Profile Picture
                </label>

                {/* Add the missing file input */}
                <input
                    type="file"
                    id="photoUrl"
                    onChange={handleProfilePictureUpload}
                    accept="image/*"
                    className="hidden"
                />

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="flex flex-wrap p-6 md:p-16 justify-center w-full max-w-4xl border-4 border-pink-500">
                        {/* Form fields remain the same */}
                        <div className="w-full mb-4">
                            <label htmlFor="fullName" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">Full Name</label>
                            <input
                                placeholder="Enter your full name"
                                type="text"
                                id="fullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full p-3 border-4 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-medium"
                            />
                        </div>

                        <div className="flex flex-col md:flex-row w-full justify-between mb-4 gap-4">
                            <div className="w-full md:w-1/2">
                                <label htmlFor="PRN" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">PRN</label>
                                <input
                                    type="number"
                                    placeholder="Enter your PRN"
                                    id="PRN"
                                    value={prn}
                                    onChange={(e) => setPrn(e.target.value)}
                                    className="w-full p-3 border-4 hover:ring-blue-300 hover:ring-2 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 focus:ring-blue-500 transition font-medium"
                                />
                            </div>

                            <div className="w-full md:w-1/2">
                                <label htmlFor="PhoneNumber" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">Phone Number</label>
                                <input
                                    placeholder="Enter your phone number"
                                    type="number"
                                    id="PhoneNumber"
                                    value={phoneNo}
                                    onChange={(e) => setPhoneNo(e.target.value)}
                                    className="w-full p-3 border-4 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none hover:ring-blue-300 hover:ring-2 focus:ring-2 focus:ring-blue-500 transition font-medium"
                                />
                            </div>
                        </div>

                        <div className="w-full mb-4">
                            <label htmlFor="address" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">Address</label>
                            <input
                                placeholder="Enter your Address"
                                type="text"
                                id="address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="w-full p-3 border-4 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none hover:ring-blue-300 hover:ring-2 focus:ring-2 focus:ring-blue-500 transition font-medium"
                            />
                        </div>

                        <div className="w-full mb-4">
                            <label htmlFor="Email" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">E-mail</label>
                            <input
                                placeholder="Enter your Email"
                                type="email"
                                id="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 border-4 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none hover:ring-blue-300 hover:ring-2 focus:ring-2 focus:ring-blue-500 transition font-medium"
                            />
                        </div>

                        <div className="w-full mb-4">
                            <label htmlFor="bio" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">Add Bio</label>
                            <input
                                placeholder="Enter your Bio"
                                type="text"
                                id="bio"
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                className="w-full p-3 border-4 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none hover:ring-blue-300 hover:ring-2 focus:ring-2 focus:ring-blue-500 transition font-medium"
                            />
                        </div>

                        <div className="flex flex-col md:flex-row w-full justify-between mb-4 gap-4">
                            <div className="w-full md:w-1/2">
                                <label htmlFor="CollegeName" className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2">College Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your College Name"
                                    id="CollegeName"
                                    value={collegeName}
                                    onChange={(e) => setCollegeName(e.target.value)}
                                    className="w-full p-3 border-4 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none hover:ring-blue-300 hover:ring-2 focus:ring-2 focus:ring-blue-500 transition font-medium"
                                />
                            </div>

                            <div className="w-full md:w-1/4 mt-6 md:mt-36">
                                <button
                                    type="submit"
                                    disabled={loading || !allFieldsAreFilled()}
                                    className="w-full text-xl md:text-2xl font-jersey bg-white border-2 border-pink-500 hover:bg-pink-500 hover:border-white hover:ease-in-out hover:text-white hover:duration-300"
                                >
                                    {loading ? "Saving..." : "Save Profile"}
                                </button>
                            </div>
                        </div>
                    </div>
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