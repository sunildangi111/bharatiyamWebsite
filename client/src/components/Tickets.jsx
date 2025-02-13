import React from "react";

const Tickets = ({ dateTime = "DATE & TIME", eventName = "EVENT NAME", eventType = "EVENT TYPE" }) => {

    const handleDownloadTicket = () => {
        console.log("Downloading Ticket");
    };






    return (
        <div className="flex flex-col items-center justify-around w-full h-auto">
            <div className="flex flex-row items-center justify-around w-full h-auto bg-white border-3 border-pink-500 p-2 mb-2">
                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    DATE & TIME
                </h1>

                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    EVENT NAME
                </h1>

                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    EVENT TYPE
                </h1>

                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    DOWNLOAD
                </h1>



            </div>

            <div className="flex flex-row items-center justify-around w-full h-auto bg-white border-3 border-pink-500 p-2 ">
                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    {dateTime}
                </h1>

                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    {eventName}
                </h1>

                <h1 className="text-xl font-bold text-center text-black font-jersey">
                    {eventType}
                </h1>


                <button
                    type="button"
                    onClick={handleDownloadTicket}
                    className="w-auto px-4 text-xl md:text-2xl font-jersey bg-white border-2 border-pink-500 hover:bg-pink-500 hover:border-white hover:ease-in-out hover:text-white hover:duration-300">
                    Download
                </button>
            </div>


        </div>

    )


};

export default Tickets