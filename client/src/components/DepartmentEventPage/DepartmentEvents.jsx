import { createClient } from '@supabase/supabase-js';
import React, { useEffect, useState } from 'react';
import back from "../../assets/images/DepartmentEvent/background.jpg"

const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

const DepartmentEvents = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data, error } = await supabase
                    .from('events1')
                    .select('*');

                if (error) throw error;
                setEvents(data || []);
            } catch (error) {
                console.error('Error fetching events:', error.message);
            }
        };

        fetchEvents();
    }, []);

    const getDummyImage = () => {
        return '/api/placeholder/80/80';
    };

    return (
        <div className="min-h-screen bg-cover bg-center py-12" style={{ backgroundImage: `url(${back})`, backgroundPosition:'center' }}>

            <div className="container mx-auto px-4">
                {/* Page Heading */}
                <h1 className="text-zinc-100 text-5xl font-mono font-extrabold text-center mb-8">DEPARTMENT EVENTS</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => (
                        <div key={event.id} className="relative bg-white p-2 border-4 border-black shadow-[20px_10px_0px_rgb(1,8,0)] transition-all duration-300 hover:shadow-[25px_15px_0px_rgb(1,8,0)] hover:-translate-y-2 w-[350px] mx-auto">
                            {/* Department Badge */}
                            <div className="absolute -top-4 left-4 bg-pink-500 text-white py-1 px-4 border-4 border-black">
                                <span className="font-roboto text-xl font-bold">{event.department}</span>
                            </div>

                            {/* Title Area */}
                            <div className="bg-gray-200 px-2 mt-6 mb-2 h-7">
                                <h3 className="font-roboto text-sm font-medium truncate leading-7">{event.title}</h3>
                            </div>

                            {/* Content Area */}
                            <div className="flex space-x-3">
                                {/* Image */}
                                <div className="w-16 h-16 overflow-hidden flex-shrink-0">
                                    <img
                                        src={event.image_url || getDummyImage()}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-all duration-300 hover:opacity-80"
                                        onError={(e) => {
                                            e.target.src = '/api/placeholder/80/80';
                                        }}
                                    />
                                </div>

                                {/* Text Content */}
                                <div className="flex-1 space-y-1">
                                    <div className="bg-gray-300 h-6">
                                        <p className="px-2 text-xs font-roboto truncate leading-6 font-medium">
                                            {event.date}
                                        </p>
                                    </div>
                                    <div className="bg-gray-300 h-10">
                                        <p className="px-2 text-xs font-roboto line-clamp-2 leading-5">
                                            {event.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Button */}
                            <div className="flex justify-end mt-1">
                                <button
                                    onClick={() => window.open(event.iframe_url, '_blank')}
                                    className="bg-pink-500 text-white font-roboto py-0.5 px-4 rounded-full text-xs font-medium transition-all duration-300 hover:bg-pink-600 hover:shadow-md hover:-translate-y-1"
                                >
                                    VIEW MORE →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DepartmentEvents;
