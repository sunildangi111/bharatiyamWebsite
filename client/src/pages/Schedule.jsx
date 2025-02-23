import React, { useState, useEffect } from "react";
import { supabase } from "../supabase/supabaseClient";
import Loading from "../components/Loading";

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);

    const listener = (e) => setMatches(e.matches);
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
};

const Schedule = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [index, setIndex] = useState(false);
  const [flag, setFlag] = useState(true);
  const [loading, setLoading] = useState(true);

  const isMobile = useMediaQuery("(max-width: 768px)");

  // Format time to desired format (e.g., 10am-12pm)
  const formatTime = (timeStr) => {
    if (!timeStr) return ""; // Handle empty input

    // If already in 12-hour format, return as is
    if (timeStr.includes("am") || timeStr.includes("pm")) {
      return timeStr;
    }

    // Convert 24-hour format to 12-hour format
    const times = timeStr.split("-");
    if (times.length !== 2) return timeStr; // Invalid format

    const formatSingleTime = (time) => {
      const [hours, minutes] = time.trim().split(":");
      const hour = parseInt(hours, 10);
      const period = hour >= 12 ? "pm" : "am";
      const hour12 = hour % 12 || 12;
      return `${hour12}:${minutes || "00"}${period}`;
    };

    const startTime = formatSingleTime(times[0]);
    const endTime = formatSingleTime(times[1]);

    return `${startTime}-${endTime}`;
  };

  // Parse time for sorting
  const parseTime = (timeStr) => {
    // Extract the start time (first part of the range)
    const startTime = timeStr.split("-")[0].trim();

    // Convert 12-hour format to 24-hour format
    const timeParts = startTime.match(/(\d+):?(\d+)?\s*(am|pm)?/i);
    if (!timeParts) return 0; // Fallback if parsing fails

    let hours = parseInt(timeParts[1], 10);
    const minutes = timeParts[2] ? parseInt(timeParts[2], 10) : 0;
    const period = timeParts[3] ? timeParts[3].toLowerCase() : null;

    if (period === "pm" && hours !== 12) hours += 12;
    if (period === "am" && hours === 12) hours = 0;

    return hours * 60 + minutes; // Convert to total minutes for accurate comparison
  };

  // Sort events by date and time
  const sortEvents = (events) => {
    return [...events].sort((a, b) => {
      // Compare dates
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      if (dateA.getTime() !== dateB.getTime()) {
        return dateA - dateB;
      }

      // Compare times if dates are equal
      const timeA = parseTime(a.time);
      const timeB = parseTime(b.time);
      return timeA - timeB;
    });
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data, error } = await supabase.from("events1").select("*");

        if (error) {
          console.error("Error fetching events:", error);
          return;
        }

        // Log the first event to see its structure
        if (data.length > 0) {
          console.log("Sample event data:", data[0]);
        }

        const sortedData = sortEvents(data);
        setEvents(sortedData);
        if (flag) {
          setFilteredEvents(sortedData);
          setFlag(false);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [index]);

  setTimeout(() => {
    setIndex(!index);
  }, 10000);

  const handleDateFilter = (date) => {
    setSelectedDate(date);
    filterEvents(date, selectedType);
  };

  const handleTypeFilter = (type) => {
    setSelectedType(type);
    filterEvents(selectedDate, type);
  };

  const filterEvents = (date, type) => {
    let filtered = events.filter((event) => {
      const matchesDate = !date || event.date === date;
      const matchesType = !type || event.category === type;
      return matchesDate && matchesType;
    });

    setFilteredEvents(sortEvents(filtered));
  };

  const dates = [
    "All",
    "2025-02-24",
    "2025-02-25",
    "2025-02-26",
    "2025-02-28",
    "2025-03-01",
  ];
  const types = ["All", "Cultural", "Technical"];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f17]">
        <Loading />
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-purple-900 min-h-screen to-pink-800 font-sans">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-5xl text-white font-jersey-25 font-bold text-center mb-8 mt-10 md:mt-20">
          Schedule
        </h1>

        <div className="mb-8">
          <div
            className={`grid ${
              isMobile ? "grid-cols-1 gap-4" : "grid-cols-6 gap-4"
            } mb-8`}
          >
            {isMobile ? (
              <select
                value={selectedDate}
                onChange={(e) => handleDateFilter(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-gray-300 bg-white font-bold text-base"
              >
                <option value="">Select Date</option>
                {dates.map((date, index) => (
                  <option key={date} value={date === "All" ? "" : date}>
                    {date === "All" ? "All Days" : `Day ${index}`}
                  </option>
                ))}
              </select>
            ) : (
              dates.map((date, index) => (
                <button
                  key={date}
                  onClick={() => handleDateFilter(date === "All" ? "" : date)}
                  className={`px-4 py-3 rounded-md transition-colors ${
                    (date === "All" ? !selectedDate : selectedDate === date)
                      ? "bg-white font-bold text-pink-800"
                      : "bg-pink-600 text-white font-bold hover:bg-gray-100 hover:text-pink-800"
                  }`}
                >
                  {date === "All" ? "All Days" : `Day ${index}`}
                </button>
              ))
            )}
          </div>

          <div className={`${isMobile ? "flex flex-col gap-4" : "flex gap-6"}`}>
            <div className={`${isMobile ? "w-full" : "w-48"} mb-4`}>
              {isMobile ? (
                <select
                  value={selectedType}
                  onChange={(e) => handleTypeFilter(e.target.value)}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 bg-white font-bold text-base"
                >
                  <option value="">Select Event Type</option>
                  {types.map((type) => (
                    <option key={type} value={type === "All" ? "" : type}>
                      {type} Event
                    </option>
                  ))}
                </select>
              ) : (
                <div className="flex flex-col gap-3">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleTypeFilter(type === "All" ? "" : type)}
                      className={`w-full px-6 py-3 rounded-md transition-colors ${
                        (type === "All" ? !selectedType : selectedType === type)
                          ? "bg-white font-bold text-pink-800"
                          : "bg-pink-600 text-white font-bold hover:bg-gray-100 hover:text-pink-800"
                      }`}
                    >
                      {type} Event
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 overflow-x-auto">
              {filteredEvents.length > 0 ? (
                <div className="w-full">
                  <table className="min-w-full bg-white rounded-xl border-collapse">
                    <thead>
                      <tr>
                        <th className="py-3 px-4 border-b text-left">Date/Time</th>
                        <th className="py-3 px-4 border-b text-left">Event Name</th>
                        <th className="py-3 px-4 border-b text-left">Event Type</th>
                        <th className="py-3 px-4 border-b text-left">Venue</th>
                        <th className="py-3 px-4 border-b text-left">Department/Club</th>
                        <th className="py-3 px-4 border-b text-center">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEvents.map((event, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="py-3 px-4 border-b">
                            <div>{event.date}</div>
                            <div className="text-gray-600 text-sm">
                              {formatTime(event.time)}
                            </div>
                          </td>
                          <td className="py-3 px-4 border-b">{event.title}</td>
                          <td className="py-3 px-4 border-b">{event.type}</td>
                          <td className="py-3 px-4 border-b">{event.location}</td>
                          <td className="py-3 px-4 border-b">
                            {event.department ? event.department : event.club}
                          </td>
                          <td className="py-3 px-4 border-b text-center">
                            <button className="bg-purple-800 px-4 py-2 rounded-xl hover:bg-purple-700 transition-colors">
                              <a
                                href={event.detailsLink}
                                className="text-white text-sm md:text-base whitespace-nowrap"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {isMobile ? "View" : "View Details"}
                              </a>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-white font-bold text-xl">
                  No events found
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;