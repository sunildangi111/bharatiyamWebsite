import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import group74 from "../assets/images/TeamPage/Group 74.png";
import Loading from '../components/Loading';

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);

const ClubEvents = () => {
  const [clubEvents, setClubEvents] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data, error } = await supabase
          .from("events1")
          .select("*")
          .not("club", "is", null)
          .eq("events", "club");

        if (error) throw error;

        const eventsByClub = data.reduce((acc, event) => {
          if (event.club) {
            if (!acc[event.club]) {
              acc[event.club] = [];
            }
            acc[event.club].push(event);
          }
          return acc;
        }, {});

        setClubEvents(eventsByClub);
      } catch (error) {
        console.error("Error fetching events:", error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const getDummyImage = () => {
    return "/api/placeholder/80/80";
  };

  const handleRegistration = (urls) => {
    // Split URLs by comma and trim whitespace
    const urlArray = urls.split(',').map(url => url.trim());
    
    // Open each URL in a new tab
    urlArray.forEach(url => {
      if (url) {
        window.open(url, '_blank');
      }
    });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f17]">
      <Loading />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-pink-800 py-16">
      <div className="container mx-auto px-4 mt-10">
        <h1 className="text-zinc-100 text-6xl font-jersey-25 font-extrabold text-center mb-12 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
          CLUB EVENTS
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {Object.entries(clubEvents).map(([clubName, events]) =>
            events.map((event, eventIndex) => (
              <div
                key={`${clubName}-${eventIndex}`}
                className="relative bg-white/95 backdrop-blur-sm p-3 border-4 border-black rounded-lg 
                        shadow-[8px_8px_0_rgb(0,0,0)] transition-all duration-300 
                        hover:shadow-[12px_12px_0_rgb(0,0,0)] hover:-translate-y-1 
                        w-[350px] mx-auto transform hover:scale-[1.02]"
              >
                <div
                  className="absolute -top-5 left-4 bg-gradient-to-r from-pink-500 to-purple-600 
                            text-white py-1.5 px-6 border-4 border-black rounded-full 
                            shadow-[4px_4px_0_rgb(0,0,0)]"
                >
                  <span className="font-jersey-25 text-xl font-bold">{clubName}</span>
                </div>

                <div className="bg-gray-100 px-3 mt-7 mb-3 py-1.5 rounded-lg border-2 border-gray-300">
                  <h3 className="font-roboto text-sm font-bold truncate">{event.title}</h3>
                </div>

                <div className="flex space-x-4">
                  <div className="w-20 h-20 overflow-hidden flex-shrink-0 rounded-lg border-2 border-gray-300">
                    <img
                      src={event.image_url || getDummyImage()}
                      alt={event.title}
                      className="w-full h-full object-cover transition-all duration-300 hover:scale-110"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/80/80";
                      }}
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="bg-gray-100 py-1.5 px-3 rounded-lg border-2 border-gray-300">
                      <p className="text-xs font-roboto font-medium text-purple-700">📍 {event.location}</p>
                    </div>
                    <div className="bg-gray-100 py-1.5 px-3 rounded-lg border-2 border-gray-300">
                      <p className="text-xs font-roboto text-gray-700">
                        📅 {new Date(event.date).toLocaleDateString()}
                      </p>
                      <p className="text-xs font-roboto text-gray-700">🕒 {event.time}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 bg-gray-100 p-2 rounded-lg border-2 border-gray-300">
                  <p className="text-xs font-roboto text-gray-700 max-h-20 overflow-y-auto">
                    {event.description}
                  </p>
                </div>

                <div className="flex justify-end mt-3">
                  <button
                    onClick={() => handleRegistration(event.iframe_url)}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 text-white 
                           font-jersey-25 py-1 px-5 rounded-full text-xs font-medium 
                           transition-all duration-300 hover:shadow-[4px_4px_0_rgb(0,0,0)] 
                           hover:-translate-y-0.5 border-2 border-black"
                  >
                    REGISTER →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="flex justify-center mt-[-10%]">
        <img
          src={group74 || "/placeholder.svg"}
          alt="Above Footer Image"
          className="w-full h-full object-cover mb-[-20%] sm:mb-[-7%]"
        />
      </div>
    </div>
  );
};

export default ClubEvents;