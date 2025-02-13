import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { supabase } from "../supabase/supabaseClient";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import loading_indicator from "../assets/animation/loading-indicator.json";
import bg from "../assets/images/UserProfile/bg.png";
import { Download } from "lucide-react";
import Loading from "./Loading";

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

  // Add this after other async functions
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
    return <div className="text-center p-4 text-red-600">Error: {error}</div>;
  }

  return (
    <div
      className="min-h-screen bg-cover bg-fixed overflow-y-auto bg-center flex flex-col"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="w-full flex items-center justify-center mt-4">
        <h1 className="text-6xl font-jersey-25 text-white mb-10">
          User Profile
        </h1>
      </div>

      {!isEditing ? (
        <div className="flex flex-col items-center justify-center w-full p-4">
          <div className="flex items-center justify-center">
            <div className="w-52 h-52 rounded-full mb-6 bg-gradient-to-t from-pink-200 to-pink-200 border-4 border-pink-500 flex items-center justify-center">
              <img
                src={profileData.photo_url || ""}
                alt=""
                className="rounded-full object-cover w-full h-full"
              />
            </div>
          </div>

          <div className="flex flex-row items-start p-5 justify-between w-full">
            <div className="flex flex-col w-1/2">
              <div className="w-full mb-4">
                <label
                  htmlFor="username"
                  className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                >
                  Username
                </label>
                <input
                  disabled
                  value={profileData.profile_id}
                  type="text"
                  id="fullName"
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>

              <div className="w-full mb-4">
                <label
                  htmlFor="fullName"
                  className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                >
                  Full Name
                </label>
                <input
                  disabled
                  value={profileData.full_name}
                  type="text"
                  id="fullName"
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>

              <div className="w-full mb-4">
                <label
                  htmlFor="phone"
                  className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                >
                  Phone
                </label>
                <input
                  disabled
                  value={profileData.phone_number}
                  type="text"
                  id="phone"
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>

              <div className="w-full mb-4">
                <label
                  htmlFor="collegeName"
                  className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                >
                  College Name
                </label>
                <input
                  disabled
                  type="text"
                  id="collegeName"
                  value={profileData.college_name}
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center w-1/2">
              <label
                htmlFor="tickets"
                className="block text-white font-bold font-jersey text-xl md:text-2xl mb-2"
              >
                Tickets
              </label>
              <div className="w-full p-2 bg-pink-300 border-4 overflow-y-auto border-pink-500 flex items-center justify-center">
                <div className="w-full max-h-96 overflow-y-auto">
                  {userTickets.length === 0 ? (
                    <p className="text-gray-500 text-center font-jersey text-xl">
                      No tickets purchased yet
                    </p>
                  ) : (
                    userTickets.map((ticket, index) => (
                      <div
                        key={index}
                        className="mb-4 p-4 bg-white rounded-lg shadow flex justify-between items-center"
                      >
                        <span className="font-jersey text-lg">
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

          <div className="flex flex-col items-start p-5 justify-between w-full">
            {profileData.bio && (
              <div className="w-full mb-4">
                <div className="">
                  <label
                    htmlFor="bio"
                    className="block text-white font-bold font-jersey text-2xl md:text-4xl mb-2"
                  >
                    BIO
                  </label>
                </div>
                <input
                  value={profileData.bio}
                  type="text"
                  id="bio"
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>
            )}

            <div className="w-full mb-4">
              <div className="">
                <label
                  htmlFor="address"
                  className="block text-white font-bold font-jersey text-2xl md:text-4xl mb-2"
                >
                  Address
                </label>
              </div>
              <input
                value={profileData.address}
                type="text"
                id="address"
                className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
              />
            </div>

            <div className="flex justify-center align-middle w-full mt-5">
              <button
                onClick={() => setIsEditing(true)}
                className="w-36 text-xl md:text-2xl font-jersey bg-white border-2 border-pink-500 hover:bg-pink-500 hover:border-white hover:ease-in-out hover:text-white hover:duration-300"
              >
                Update Profile
              </button>
            </div>

            <div className="flex justify-center align-middle w-full mt-5">
              <button
                onClick={() => navigate("/")}
                className="w-56 text-xl md:text-2xl font-jersey bg-white border-2 border-pink-500 hover:bg-pink-500 hover:border-white hover:ease-in-out hover:text-white hover:duration-300"
              >
                View Dashboard
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="flex flex-col items-center">
                {imageUploadLoading ? (
                  <div className="w-32 h-32 flex items-center justify-center">
                    <Lottie
                      animationData={loading_indicator}
                      loop={true}
                      style={{ width: 50, height: 50 }}
                    />
                  </div>
                ) : (
                  <img
                    src={
                      profileData.photo_url || "https://via.placeholder.com/150"
                    }
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 mb-4"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="block w-full max-w-xs text-sm text-gray-500
                                    file:mr-4 file:py-2 file:px-4
                                    file:rounded-full file:border-0
                                    file:text-sm file:font-semibold
                                    file:bg-blue-50 file:text-blue-700
                                    hover:file:bg-blue-100"
                />
                {message && <p className="text-sm text-gray-600">{message}</p>}
              </div>
            </div>

            <div className="flex flex-row items-start p-5 justify-between w-full">
              <div className="flex flex-col w-1/2">
                <div className="w-full mb-4">
                  <label
                    htmlFor="fullName"
                    className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleInputChange}
                    type="text"
                    id="fullName"
                    className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                  />
                </div>

                <div className="w-full mb-4">
                  <label
                    htmlFor="phone"
                    className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                  >
                    Phone
                  </label>
                  <input
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleInputChange}
                    type="text"
                    id="phone"
                    className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                  />
                </div>

                <div className="w-full mb-4">
                  <label
                    htmlFor="collegeName"
                    className="block text-white font-medium font-jersey text-xl md:text-2xl mb-2"
                  >
                    College Name
                  </label>
                  <input
                    name="college_name"
                    value={formData.college_name}
                    onChange={handleInputChange}
                    type="text"
                    id="collegeName"
                    className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start p-5 justify-between w-full">
              <div className="w-full mb-4">
                <div className="">
                  <label
                    htmlFor="bio"
                    className="block text-white font-bold font-jersey text-2xl md:text-4xl mb-2"
                  >
                    BIO
                  </label>
                </div>
                <input
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  type="text"
                  id="bio"
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>

              <div className="w-full mb-4">
                <div className="">
                  <label
                    htmlFor="address"
                    className="block text-white font-bold font-jersey text-2xl md:text-4xl mb-2"
                  >
                    Address
                  </label>
                </div>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  type="text"
                  id="address"
                  className="w-full p-3 bg-pink-300 border-4 text-gray-500 border-pink-500 text-lg md:text-2xl font-jersey focus:outline-none focus:ring-2 hover:ring-blue-300 hover:ring-2 focus:ring-blue-500 transition font-bold"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="w-36 text-xl md:text-2xl font-jersey bg-white border-2 border-pink-500 hover:bg-pink-500 hover:border-white hover:ease-in-out hover:text-white hover:duration-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updateLoading}
                  className="w-36 text-xl md:text-2xl font-jersey bg-white border-2 border-pink-500 hover:bg-pink-500 hover:border-white hover:ease-in-out hover:text-white hover:duration-300"
                >
                  {updateLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default User_profile;
