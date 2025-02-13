import React from "react";
import { motion } from "framer-motion";
import about_bhartiyam from "../../assets/landing_page/about_bhartiyam.png";
import View_more from "../../assets/landing_page/viewmore.png";
import Cards from "../Card";
import { Link } from "react-router-dom";
import Ajay_patidar from '../../assets/team/Ajay_Patidar_IT (1).jpg'
import anupam_sharma from '../../assets/team/anupam_sharma_cse.jpg'
import NimishMittal from '../../assets/team/NimishMittal_IT.jpg'

const data = [

    {
        image_src: anupam_sharma,
        member_name: "Anupam Sharma",
        designation: "Lead",
        insta_link:
            "https://www.instagram.com/the_anupamsharma7?igsh=M29wNHE0eDJkZXM1",
        linkedin_link: "https://www.linkedin.com/in/anupam-sharma7/ ",
    },
    {
        image_src: NimishMittal,
        member_name: "Nimish Mittal",
        designation: "Co-Lead",
        insta_link: "https://www.instagram.com/dev.nimishmittal/",
        linkedin_link: "https://www.linkedin.com/in/nimishmittaldev/",
    },
    {
        image_src: Ajay_patidar,
        member_name: "Ajay Patidar",
        designation: "Team manager",
        insta_link: "https://www.instagram.com/ajay_.patidar/",
        linkedin_link: "https://www.linkedin.com/in/ajay-patidarit/",
    },
];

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
        <div className="text-white min-h-screen flex flex-col items-center justify-center p-4 md:p-6 lg:p-10 relative">
            {/* Title */}
            <div className="w-full md:w-3/4 lg:w-2/5 px-4 md:px-6 lg:px-10 mb-10 ">
                <h2 className="font-jersey-25 text-4xl md:text-5xl lg:text-7xl text-nowrap">Meet Our Team</h2>
            </div>
            {/* Grid Container for Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full max-w-6xl px-4">
                {data
                    .map((_, index) => (
                        <motion.div
                            key={index}
                            initial="offscreen"
                            whileInView="onscreen"
                            viewport={{ once: true, amount: 0.5 }}
                            variants={cardVariants}
                            className="group relative flex justify-center"
                        >
                            <Cards member_name={data[index].member_name} designation={data[index].designation}
                                image_src={data[index].image_src} insta_link={data[index].insta_link} linkedin={data[index].linkedin_link}
                            />
                        </motion.div>
                    ))}
            </div>

            {/* View More Button */}
            <Link to="/team" className="w-full md:w-3/4 lg:w-1/3 mt-8 lg:mt-10 mb-10 lg:mb-20 px-4 lg:ml-auto">
                <img
                    src={View_more}
                    alt="View More"
                    className="w-full h-auto cursor-pointer hover:opacity-80 transition-opacity"
                />
            </Link>
        </div>
    );
}

export default Events;