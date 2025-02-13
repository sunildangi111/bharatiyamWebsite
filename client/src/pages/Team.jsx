import React from "react";
import group74 from "../assets/images/TeamPage/Group 74.png";
import group121 from "../assets/images/TeamPage/Group 121.png";
import Cards from "../components/Card";
import Event_Cards from "../components/EvenCard";
import Group120 from "../assets/images/TeamPage/Group 120.png";
import { Link } from "react-router-dom";
import Ajay_patidar from "../assets/team/Ajay_Patidar_IT (1).jpg";
import anupam_sharma from "../assets/team/anupam_sharma_cse.jpg";
import NimishMittal from "../assets/team/NimishMittal_IT.jpg";
import { motion } from "framer-motion"; // Correct

const Team = () => {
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

  const data = [

    {
      image_src: anupam_sharma,
      member_name: "Anupam Sharma",
      designation: "Head",
      insta_link:
        "https://www.instagram.com/the_anupamsharma7?igsh=M29wNHE0eDJkZXM1",
      linkedin_link: "https://www.linkedin.com/in/anupam-sharma7/ ",
    },
    {
      image_src: NimishMittal,
      member_name: "Nimish Mittal",
      designation: "CO-HEAD",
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


  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{
        background:
          "linear-gradient(to bottom, #470080, #790096, #CB00BB, #EF00CB)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <div className="flex p-16 items-center flex-col w-full">
      <div className="w-80 h-50 mb-10 mt-20">
          <img
            src={Group120}
            alt="team leads"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-wrap justify-evenly w-full">
          {data.map((_, index) => (
            <motion.div
              key={index}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
              className="group relative flex justify-center"
            >
              <Cards
                member_name={data[index].member_name}
                designation={data[index].designation}
                image_src={data[index].image_src}
                insta_link={data[index].insta_link}
                linkedin={data[index].linkedin_link}
              />
            </motion.div>
          ))}
        </div>


        
        <div className="w-80 h-50 mb-16 mt-20">
          <img src={group121} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-wrap justify-evenly w-full">
          <Link to="/Register">
            <Event_Cards />
          </Link>
          <Event_Cards />
        </div>
      </div>

      <div className="flex justify-center mb-[-2%]">
        <img
          src={group74}
          alt="Above Footer Image"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Team;
