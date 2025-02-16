import React, { useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import { createClient } from '@supabase/supabase-js';
import { Search, Users } from 'lucide-react';
import Loading from '../Loading';

const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

const CommunityProfiles = () => {
    const user = useSelector((state) => state.userAuth?.user);
    const [profiles, setProfiles] = useState([]);
    const [filteredProfiles, setFilteredProfiles] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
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
                setFilteredProfiles(data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfiles();
    }, [user]);

    useEffect(() => {
        const filtered = profiles.filter(profile =>
            profile.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (profile.college_name && profile.college_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (profile.role && profile.role.toLowerCase().includes(searchTerm.toLowerCase()))
        );
        setFilteredProfiles(filtered);
    }, [searchTerm, profiles]);

    if (!user) return (
        <div className="min-h-screen flex items-center justify-center bg-[#4B2A85]">
            <div className="text-white p-8 bg-[#6B3DAF] rounded-lg shadow-[0_10px_20px_rgba(0,0,0,0.7)] text-center border-2 border-white mx-4">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white drop-shadow-lg">Please log in to see community profiles</h2>
                <a href="/login" className="inline-block px-6 py-2 bg-[#E94B97] text-white rounded-full hover:bg-[#D63884] transition-colors shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
                    Go to Login
                </a>
            </div>
        </div>
    );

    if (loading)
        return (
          <div className="min-h-screen flex items-center justify-center bg-[#0f0f17]">
            <Loading />
          </div>
    );

    if (error) return (
        <div className="min-h-screen flex items-center justify-center bg-[#4B2A85]">
            <div className="text-white bg-[#E94B97] p-4 rounded-lg shadow-[0_10px_20px_rgba(0,0,0,0.7)] border-2 border-white mx-4">
                Error: {error}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#4B2A85] py-6 md:py-12 px-4 md:px-12">
            <div className="max-w-7xl mx-auto mt-4 md:mt-10">
                <h1 className="text-4xl md:text-6xl font-jersey-25 text-white font-bold text-center mb-8 md:mb-12 drop-shadow-[0_5px_5px_rgba(0,0,0,0.4)] py-6 md:py-12">
                    COMMUNITY USERS
                </h1>

                {/* User Count Badge */}
                <div className="flex justify-center mb-6">
                    <div className="bg-[#E94B97] text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2 border-2 border-white">
                        <Users size={24} />
                        <span className="text-lg font-bold">{profiles.length} Total Registered Users</span>
                    </div>
                </div>
                
                <div className="max-w-md mx-auto mb-8 md:mb-12 px-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search by name, college, or role..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-3 pl-12 rounded-full bg-white border-2 border-[#E94B97] 
                                     focus:outline-none focus:ring-2 focus:ring-[#E94B97] focus:border-transparent 
                                     text-[#4B2A85] shadow-[0_5px_15px_rgba(0,0,0,0.3)]"
                        />
                        <Search className="absolute left-4 top-3.5 text-[#6B3DAF]" size={20} />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 px-2 md:px-0">
                    {filteredProfiles.map((profile) => (
                        <div key={profile.user_id} 
                             className="bg-white rounded-lg p-4 md:p-6 flex flex-col items-center 
                                      border-2 border-[#E94B97] hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] 
                                      shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition-all duration-300
                                      transform hover:scale-105 hover:bg-[#F8F0FF] hover:-translate-y-2 relative">
                            {/* Role Badge */}
                            {profile.role && (
                                <div className="absolute -top-3 -left-3 bg-gradient-to-r from-[#E94B97] to-[#D63884] 
                                               text-white rounded-lg w-16 h-10 flex items-center justify-center 
                                               shadow-lg border-2 border-white">
                                    <span className="text-sm font-bold text-center">{profile.role.toUpperCase()}</span>
                                </div>
                            )}
                            
                            <div className="w-24 md:w-32 h-24 md:h-32 rounded-full overflow-hidden 
                                          border-4 border-[#E94B97] shadow-[0_5px_15px_rgba(0,0,0,0.3)] 
                                          group-hover:border-[#D63884] transition-colors">
                                <img
                                    src={profile.photo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.full_name)}&background=random`}
                                    alt={profile.full_name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h2 className="text-xl md:text-2xl font-bold text-[#4B2A85] mt-4 md:mt-6 
                                         hover:text-[#E94B97] transition-colors text-center">
                                {profile.full_name}
                            </h2>
                            {profile.bio && (
                                <p className="text-[#6B3DAF] text-center mt-3 text-sm md:text-base 
                                            line-clamp-2 hover:line-clamp-none transition-all px-2">
                                    {profile.bio}
                                </p>
                            )}
                            <div className="flex flex-col w-full gap-2 mt-4">
                                {profile.college_name && (
                                    <div className="flex items-center justify-center text-[#4B2A85] bg-[#F8F0FF] 
                                                    px-3 py-1 rounded-full text-sm md:text-base shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
                                        <span className="mr-1">🏫</span>
                                        <span className="font-semibold">College:</span>
                                        <span className="ml-2 truncate">{profile.college_name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                
                {filteredProfiles.length === 0 && (
                    <div className="text-white text-center mt-8 md:mt-12 px-4">
                        <p className="text-xl md:text-2xl">No profiles match your search criteria</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CommunityProfiles;