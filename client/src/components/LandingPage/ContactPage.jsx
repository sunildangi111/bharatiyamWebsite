import React from "react";
import { motion } from "framer-motion";
import about_bhartiyam from "../../assets/landing_page/about_bhartiyam.png";
import View_more from "../../assets/landing_page/View_more.png";
import Cards from "../EvenCard";
import { Link } from "react-router-dom";

function Events() {
    const cardVariants = {
        offscreen: {
            opacity: 0,
            y: 50,
        },
        onscreen: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                bounce: 0.4,
                duration: 0.9,
            },
        },
    };

    return (
        <div className="text-white min-h-screen flex flex-col items-center p-4 md:p-6 lg:p-10 relative">
            {/* Title */}
            <div className="w-full md:w-3/4 lg:w-2/5 px-4 md:px-6 lg:px-10 mb-5 lg:ml-40">
                <h2 className="font-jersey-25 text-4xl md:text-5xl lg:text-7xl">Contact Page</h2>
            </div>

            {/* Grid Container for Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full max-w-6xl px-4">
                {Array(3)
                    .fill(0)
                    .map((_, index) => (
                        <motion.div
                            key={index}
                            initial="offscreen"
                            whileInView="onscreen"
                            viewport={{ once: true, amount: 0.5 }}
                            variants={cardVariants}
                            className="group relative flex justify-center"
                        >
                            <Cards />
                        </motion.div>
                    ))}
            </div>

            {/* View More Button */}
            {/* <Link to="" className="w-full md:w-3/4 lg:w-1/3 mt-8 lg:mt-10 mb-10 lg:mb-20 px-4 lg:ml-auto">
                <img
                    src={View_more}
                    alt="View More"
                    className="w-full h-auto cursor-pointer hover:opacity-80 transition-opacity"
                />
            </Link> */}
        </div>
    );
}

export default Events;