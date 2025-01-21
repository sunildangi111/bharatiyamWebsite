import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../supabase/supabaseClient';
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
    const navigate = useNavigate();
    const [profileData, setProfileData] = useState({
        full_name: '',
        bio: '',
        phone_number: '',
        college_name: '',
        address: '',
        tickets: '',
        photo_url: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [updateLoading, setUpdateLoading] = useState(false);
    const user = useSelector((state) => state.userAuth.user);
    
    const [formData, setFormData] = useState({
        full_name: '',
        bio: '',
        phone_number: '',
        college_name: '',
        address: '',
        tickets: ''
    });

    useEffect(() => {
        if (user) {
            fetchProfileData();
        }
    }, [user]);

    useEffect(() => {
        setFormData({
            full_name: profileData.full_name || '',
            bio: profileData.bio || '',
            phone_number: profileData.phone_number || '',
            college_name: profileData.college_name || '',
            address: profileData.address || '',
            tickets: profileData.tickets || ''
        });
    }, [profileData]);

    const fetchProfileData = async () => {
        try {
            const { data, error } = await supabase
                .from('userprofile')
                .select('*')
                .eq('user_id', user.id)
                .single();

            if (error) throw error;
            
            setProfileData({
                full_name: data?.full_name || '',
                bio: data?.bio || '',
                phone_number: data?.phone_number || '',
                college_name: data?.college_name || '',
                address: data?.address || '',
                tickets: data?.tickets || '',
                photo_url: data?.photo_url || ''
            });
        } catch (error) {
            console.error('Error fetching profile:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageUpload = async (e) => {
        try {
            const file = e.target.files[0];
            if (!file) {
                alert("Please select a file to upload.");
                return;
            }
    
            setUpdateLoading(true);
    
            // Create a unique file name using timestamp
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}.${fileExt}`;
            const filePath = `${user.id}/${fileName}`;
    
            // Upload image
            const { error: uploadError } = await supabase.storage
                .from("profile-photo")
                .upload(filePath, file, {
                    cacheControl: "3600",
                    upsert: true
                });
    
            if (uploadError) throw uploadError;
    
            // Get the public URL
            const { data: publicUrl } = supabase.storage
                .from("profile-photo")
                .getPublicUrl(filePath);
    
            // Update profile with the new photo URL
            const { error: updateError } = await supabase
                .from("userprofile")
                .update({ photo_url: publicUrl.publicUrl })
                .eq("user_id", user.id);
    
            if (updateError) throw updateError;
    
            // Update local state
            setProfileData(prev => ({
                ...prev,
                photo_url: publicUrl.publicUrl
            }));
            
            // Refresh profile data
            await fetchProfileData();
            
        } catch (error) {
            console.error("Error uploading image:", error.message);
            alert(`Error uploading image: ${error.message}`);
        } finally {
            setUpdateLoading(false);
        }
    };    

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUpdateLoading(true);
    
        try {
            const updatedData = { 
                ...formData,
                photo_url: profileData.photo_url 
            };
            
            const { error } = await supabase
                .from('userprofile')
                .update(updatedData)
                .eq('user_id', user.id);
    
            if (error) throw error;
    
            await fetchProfileData();
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Error updating profile. Please try again.');
        } finally {
            setUpdateLoading(false);
        }
    };    

    if (loading) {
        return <div className="text-center p-4">Loading profile...</div>;
    }

    if (error) {
        return <div className="text-center p-4 text-red-600">Error: {error}</div>;
    }

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">User Profile</h1>

            {!isEditing ? (
                // View Mode
                <div className="space-y-6">
                    {/* Profile Image */}
                    <div className="flex justify-center">
                        <img 
                            src={profileData.photo_url || 'https://via.placeholder.com/150'}
                            alt="Profile" 
                            className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                        />
                    </div>

                    {/* Profile Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-gray-600">Basic Information</h3>
                            <p><span className="font-medium">Full Name:</span> {profileData.full_name}</p>
                            <p><span className="font-medium">Phone:</span> {profileData.phone_number}</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-semibold text-gray-600">Additional Details</h3>
                            <p><span className="font-medium">College:</span> {profileData.college_name}</p>
                            <p><span className="font-medium">Address:</span> {profileData.address}</p>
                            <p><span className="font-medium">Tickets:</span> {profileData.tickets}</p>
                        </div>
                    </div>

                    {/* Bio Section */}
                    {profileData.bio && (
                        <div className="mt-6">
                            <h3 className="font-semibold text-gray-600 mb-2">Bio</h3>
                            <p className="text-gray-700 bg-gray-50 p-4 rounded">{profileData.bio}</p>
                        </div>
                    )}

                    {/* Edit Button */}
                    <div className="mt-6">
                        <button 
                            onClick={() => setIsEditing(true)}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            Update Profile
                        </button>
                    </div>
                    <div className="space-x-4">
                        <button 
                            onClick={() => navigate('/')} 
                            className="bg-blue-500 text-white px-4 py-2 rounded"
                        >
                            View Dashboard
                        </button>
                    </div>
                </div>
            ) : (
                // Edit Mode
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Profile Image Upload */}
                    <div className="space-y-4">
                        <div className="flex flex-col items-center">
                            <img 
                                src={profileData.photo_url || 'https://via.placeholder.com/150'}
                                alt="Profile" 
                                className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 mb-4"
                            />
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
                        </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="text"
                                name="phone_number"
                                value={formData.phone_number}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">College Name</label>
                            <input
                                type="text"
                                name="college_name"
                                value={formData.college_name}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tickets</label>
                            <input
                                type="text"
                                name="tickets"
                                value={formData.tickets}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Address</label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleInputChange}
                                rows="4"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    {/* Submit and Cancel Buttons */}
                    <div className="flex space-x-4">
                        <button
                            type="submit"
                            disabled={updateLoading}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
                        >
                            {updateLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default UserProfile;