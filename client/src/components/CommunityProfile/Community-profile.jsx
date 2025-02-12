import { createClient } from '@supabase/supabase-js';
import React, { useEffect, useState } from 'react';
import { useSelector } from "react-redux";

const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

const CommunityProfiles = () => {
    const user = useSelector((state) => state.userAuth?.user);
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchProfiles() {
            if (!user?.id) return;

            try {
                const { data, error } = await supabase
                    .from("userprofile")
                    .select("*")
                    .neq("user_id", user.id)
                    .order("full_name");

                if (error) throw error;
                setProfiles(data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfiles();
    }, [user]);

    if (!user) return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#0d0c1d] via-[#3c3b60] to-[#170e34]">
            <div className="text-pink-500 p-8 bg-[#1a1a2e] rounded-lg shadow-2xl text-center border border-pink-600 ">
                <h2 className="text-3xl font-bold mb-4 text-neon-pink drop-shadow-glow">Please log in to see community profiles</h2>
                <a href="/login" className="text-cyan-300 hover:text-cyan-200 underline text-lg">
                    Go to Login
                </a>
            </div>
        </div>
    );

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f0f17]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-blue"></div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f0f17]">
            <div className="text-red-400 bg-red-900 p-4 rounded-lg shadow-md border border-red-600">
                Error: {error}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-r from-[#0d0c1d] via-[#3c3b60] to-[#170e34] py-12 px-6 md:px-12 ">
            <div className="max-w-7xl mx-auto mt-10">
                {/* Title */}
                <h1 className="text-5xl text-white font-bold text-center mb-12 text-neon-pink drop-shadow-glow">
                    Our Users...
                </h1>

                {/* Profiles Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {profiles.map((profile) => (
                        <div key={profile.user_id}
                            className="bg-[#1e1e2f] rounded-lg shadow-xl p-6 flex flex-col items-center border-4 border-neon-pink hover:shadow-neon-glow transition-all duration-300 text-white hover:bg-gradient-to-r from-[#0a0c1f] via-[#0b4e7d] to-[#a7375b] transform hover:scale-105">

                            {/* Profile Picture */}
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-neon-blue shadow-neon-glow">
                                <img
                                    src={profile.photo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.full_name)}&background=random`}
                                    alt={profile.full_name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Profile Name */}
                            <h2 className="text-2xl font-mono text-neon-pink mt-6">
                                {profile.full_name}
                            </h2>

                            {/* Bio */}
                            {profile.bio && (
                                <p className="text-gray-300 text-center mt-3 text-sm font-mono">
                                    {profile.bio}
                                </p>
                            )}

                            {/* Role */}
                            {profile.role && (
                                <div className="flex items-center mt-4 text-cyan-300 text-sm font-mono">
                                    <span className="mr-1">👤</span> <strong>Role : </strong> {profile.role}
                                </div>
                            )}

                            {/* College */}
                            {profile.college_name && (
                                <div className="flex items-center mt-1 text-cyan-300 text-sm font-mono">
                                    <span className="mr-1">🏫</span> <strong>College : </strong> {profile.college_name}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CommunityProfiles;
