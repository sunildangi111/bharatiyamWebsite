import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { supabase } from "../supabase/supabaseClient";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import loading_indicator from "../assets/animation/loading-indicator.json";
import bg from "../assets/images/UserProfile/bg.png";
import Loading from "./Loading";
import { Download, Camera } from "lucide-react";

const User_profile = () => {
  const navigate = useNavigate();
  const [userTickets, setUserTickets] = useState([]);
  const [profileData, setProfileData] = useState({
    full_name: "",
    bio: "",
    phone_number: "",
    college_name: "",
    address: "",
    tickets: "",
    photo_url: "",
    profile_id: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const user = useSelector((state) => state.userAuth.user);
  const [imageUploadLoading, setImageUploadLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch user tickets
  const fetchUserTickets = async () => {
    try {
      const { data: tickets, error } = await supabase
        .from("tickets")
        .select("*")
        .eq("email", user.email);

      if (error) throw error;
      setUserTickets(tickets || []);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  // Fetch profile data
  const fetchProfileData = async () => {
    try {
      const { data, error } = await supabase
        .from("userprofile")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (error) throw error;

      setProfileData({
        full_name: data?.full_name || "",
        bio: data?.bio || "",
        phone_number: data?.phone_number || "",
        college_name: data?.college_name || "",
        address: data?.address || "",
        tickets: data?.tickets || "",
        photo_url: data?.photo_url || "",
        profile_id: data?.profile_id || "",
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchProfileData();
      fetchUserTickets();
    }
  }, [user]);

  const [formData, setFormData] = useState({
    full_name: "",
    bio: "",
    phone_number: "",
    college_name: "",
    address: "",
    tickets: "",
  });

  useEffect(() => {
    setFormData({
      full_name: profileData.full_name || "",
      bio: profileData.bio || "",
      phone_number: profileData.phone_number || "",
      college_name: profileData.college_name || "",
      address: profileData.address || "",
      tickets: profileData.tickets || "",
    });
  }, [profileData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes

  const handleImageUpload = async (e) => {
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
    const folderPath = `${userId}/`;
    const fileName = `${folderPath}${Date.now()}-${file.name}`;

    try {
      setImageUploadLoading(true);
      setMessage("");

      const { data: existingFiles, error: listError } = await supabase.storage
        .from("profile-photo")
        .list(folderPath);

      if (listError) {
        console.error("Error listing files:", listError);
        setMessage("Error listing files: " + listError.message);
        return;
      }

      if (existingFiles && existingFiles.length > 0) {
        const filePathsToDelete = existingFiles.map(
          (f) => `${folderPath}${f.name}`
        );
        const { error: deleteError } = await supabase.storage
          .from("profile-photo")
          .remove(filePathsToDelete);

        if (deleteError) {
          console.error("Error deleting old file:", deleteError);
          setMessage("Error deleting old file: " + deleteError.message);
          return;
        }
      }

      const { data, error: uploadError } = await supabase.storage
        .from("profile-photo")
        .upload(fileName, file);

      if (uploadError) {
        console.error("Error uploading new file:", uploadError);
        setMessage("Error uploading new file: " + uploadError.message);
      } else {
        const imageUrl = supabase.storage
          .from("profile-photo")
          .getPublicUrl(data.path);

        setProfileData((prev) => ({
          ...prev,
          photo_url: imageUrl.data.publicUrl,
        }));

        setMessage("Successfully updated!");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setMessage("Unexpected error during update.");
    } finally {
      setImageUploadLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);

    try {
      const updatedData = {
        ...formData,
        photo_url: profileData.photo_url,
      };

      const { error } = await supabase
        .from("userprofile")
        .update(updatedData)
        .eq("user_id", user.id);

      if (error) throw error;

      await fetchProfileData();
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile. Please try again.");
    } finally {
      setUpdateLoading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f17]">
        <Loading />
      </div>
    );

  if (error) {
    return (
      <div className="text-center p-4 text-red-600 font-jersey-25">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={bg} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 w-full">
        <h1 className="text-6xl font-jersey-25 text-white text-center mb-12 mt-20 py-10">
          User Profile
        </h1>

        {!isEditing ? (
          <div className="rounded-lg p-8">
            <div className="flex flex-col items-center mb-8">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-pink-500 mb-4">
                <img
                  src={profileData.photo_url || ""}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-2xl font-jersey-25 text-white">
                {profileData.profile_id}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-pink-300/10 rounded-lg p-6">
                  <div className="space-y-4">
                    <div className="mb-4">
                      <label className="block text-white font-medium font-jersey-25 text-xl mb-2">
                        Full Name
                      </label>
                      <input
                        disabled
                        value={profileData.full_name}
                        className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-white font-medium font-jersey-25 text-xl mb-2">
                        Phone
                      </label>
                      <input
                        disabled
                        value={profileData.phone_number}
                        className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-white font-medium font-jersey-25 text-xl mb-2">
                        College Name
                      </label>
                      <input
                        disabled
                        value={profileData.college_name}
                        className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-pink-300/10 rounded-lg p-6">
                  <h3 className="text-2xl font-jersey-25 text-white mb-4">
                    Your Tickets
                  </h3>
                  <div className="max-h-96 overflow-y-auto space-y-4">
                    {userTickets.length === 0 ? (
                      <p className="text-gray-300 text-center font-jersey-25 text-xl">
                        No tickets purchased yet
                      </p>
                    ) : (
                      userTickets.map((ticket, index) => (
                        <div
                          key={index}
                          className="bg-white rounded-lg p-4 flex justify-between items-center"
                        >
                          <span className="font-jersey-25 text-lg">
                            {ticket.ticket_name}
                          </span>
                          <a
                            href={ticket.ticket_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition-colors"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </a>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="mb-4">
                <label className="block text-white font-bold font-jersey-25 text-2xl mb-2">
                  Bio
                </label>
                <input
                  disabled
                  value={profileData.bio}
                  className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                />
              </div>

              <div className="mb-4">
                <label className="block text-white font-bold font-jersey-25 text-2xl mb-2">
                  Address
                </label>
                <input
                  disabled
                  value={profileData.address}
                  className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                />
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-3 bg-white text-pink-500 font-jersey-25 text-xl rounded hover:bg-pink-500 hover:text-white transition-colors"
              >
                Update Profile
              </button>
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 bg-white text-pink-500 font-jersey-25 text-xl rounded hover:bg-pink-500 hover:text-white transition-colors"
              >
                View Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col items-center mb-8">
                {imageUploadLoading ? (
                  <div className="w-48 h-48 flex items-center justify-center">
                    <Lottie
                      animationData={loading_indicator}
                      loop={true}
                      style={{ width: 70, height: 70 }}
                    />
                  </div>
                ) : (
                  <div className="relative inline-block">
                    <img
                      src={
                        profileData.photo_url ||
                        "https://via.placeholder.com/150"
                      }
                      alt="Profile"
                      className="w-48 h-48 rounded-full object-cover border-4 border-pink-500"
                    />
                    {/* Camera button positioned inside the image */}
                    <label className="absolute bottom-3 right-3 w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-colors shadow-lg">
                      <Camera className="w-5 h-5 text-white" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
                {message && (
                  <p className="mt-2 text-sm text-white font-jersey-25">
                    {message}
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="mb-4">
                    <label className="block text-white font-medium font-jersey-25 text-xl mb-2">
                      Full Name
                    </label>
                    <input
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-white font-medium font-jersey-25 text-xl mb-2">
                      Phone
                    </label>
                    <input
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleInputChange}
                      maxLength={12}
                      className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-white font-medium font-jersey-25 text-xl mb-2">
                      College Name
                    </label>
                    <input
                      name="college_name"
                      value={formData.college_name}
                      onChange={handleInputChange}
                      className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="mb-4">
                  <label className="block text-white font-bold font-jersey-25 text-2xl mb-2">
                    Bio
                  </label>
                  <input
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-white font-bold font-jersey-25 text-2xl mb-2">
                    Address
                  </label>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full p-3 bg-pink-300 border-4 text-gray-700 border-pink-500 text-lg font-jersey-25"
                  />
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 bg-gray-500 text-white font-jersey-25 text-xl rounded hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateLoading}
                  className="px-6 py-3 bg-pink-500 text-white font-jersey-25 text-xl rounded hover:bg-pink-600 transition-colors"
                >
                  {updateLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default User_profile;
