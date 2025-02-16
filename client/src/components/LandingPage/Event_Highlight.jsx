import React from 'react';

function Event_Highlight() {
    return (
        <div className="flex items-center justify-center w-[85vw] md:w-1/2">
            <div className="relative w-full h-0" style={{ paddingBottom: "56.25%" }}>
                <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/EOWXv7XyEZU"
                    title="Bhartiyam 2024 | Aftermovie"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                ></iframe>

            </div>
        </div>
    );
}

export default Event_Highlight;