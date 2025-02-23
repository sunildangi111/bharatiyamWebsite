import React from "react";
import { motion } from "framer-motion";
import about_bhartiyam from "../../assets/landing_page/about_bhartiyam.png";
import View_more from "../../assets/landing_page/viewmore.png";
import Cards from "../Card";
import { Link } from "react-router-dom";
import shaleen from '../../assets/team/shaleen.jpg'
import rishika from '../../assets/team/rishika.jpg'
import mayuresh from '../../assets/team/mayur.jpg'
import Rohan_Deshpande from '../../assets/team/Rohan_Deshpande.jpeg'
import Atul_Raj from "../../assets/team/Atul_Raj.jpeg"

  const data = [
    
    {
      image_src: shaleen,
      member_name: "Shaleen Chakraborty",
      designation: "Joint Secretary, Art Circle",
      insta_link:
        "https://www.linkedin.com/in/shaleen-chakraborty/",
      linkedin_link: "https://www.instagram.com/shaleen_chakraborty794/ ",
    },
    {
      image_src: rishika,
      member_name: "Rishika Jain",
      designation: "Treasurer (Art Circle )",
      insta_link: "https://www.instagram.com/rishik_a_15?igsh=Njg3aDkweDhqeXZz",
    },
    {
      image_src: mayuresh,
      member_name: "Mayuresh Khilari",
      designation: "Central Treasurer",
      insta_link: "https://www.instagram.com/mayuresh_khilari?igsh=bDNia2czdnRkano0/",
      linkedin_link: "https://www.linkedin.com/in/mayuresh-khilari-a6770a249/",
    },
    {
      image_src: Rohan_Deshpande,
      member_name: "Rohan Deshpande",
      designation: "Art Circle ( Deputy Joint Secretary)",
      insta_link: "https://www.instagram.com/musical_.rohan/",
      linkedin_link: "https://www.linkedin.com/in/rohan-deshpande-6763802a1/",
    },
    {
      image_src: Atul_Raj,
      member_name: "Atul Raj",
      designation: "Art Circle ( Deputy Joint Secretary)",
      linkedin_link: "https://www.linkedin.com/in/atul-raj-a1238225a/",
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
                <h2 className="font-jersey-25 text-4xl md:text-5xl lg:text-7xl">Contact Us</h2>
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