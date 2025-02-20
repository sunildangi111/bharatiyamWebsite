import React from "react";
import group74 from "../assets/images/TeamPage/Group 74.png";
import group121 from "../assets/images/TeamPage/Group 121.png";
import Cards from "../components/Card";
import Event_Cards from "../components/EvenCard";
import Group120 from "../assets/images/TeamPage/Group 120.png";
import { Link } from "react-router-dom";
import Ajay_patidar from "../assets/team/Ajay.jpg";
import anupam_sharma from "../assets/team/anupam_sharma_cse.jpg";
import NimishMittal from "../assets/team/NimishMittal_IT.jpg";
import Astha_Singh from "../assets/team/Astha_Singh_CSBS.jpg"
import Ankesh_Kumar from "../assets/team/Ankesh_Kumar.jpg"
// import Ayush_Kumar from "../assets/team/Ayush_Kumar_IT.jpg"
import Kshitij_Patil from "../assets/team/Kshitij_Patil_E&TC.jpeg"
import Ricky_Kapoor from "../assets/team/RickyKapoor_CE.jpeg"
// import Palak_Mishra from "../assets/team/Palak_Mishra_IT.jpg"
import Rohit_Gawade from "../assets/team/rohit_gawade_design.jpg"
import Samriddhi_Gupta from "../assets/team/Samriddhi_Gupta_CSE.png"
import Simar_Ahluwalia from "../assets/team/Simar_CSE.jpg"
import Siddhi_Dhumal from "../assets/team/sidhi.jpg"
import Sunil_Dangi from "../assets/team/sunil_cse.jpg"
import Vansh_Tuli from "../assets/team/VanshTuli_CE.jpeg"
import Jainam_Oswal from "../assets/team/Jainam_Oswal_IT.jpg"
import Aadarsh_Shekhar from "../assets/team/aadarsh.jpg"
import palak from "../assets/team/PalakMishra_CE.jpg"
import ayush from "../assets/team/Ayush_Kumar_IT.png"
import Goutam from "../assets/team/goutamprofile.jpg"
import Aakriti from "../assets/team/Aakriti.jpg"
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
      designation: "Lead",
      insta_link:
        "https://www.instagram.com/the_anupamsharma7?igsh=M29wNHE0eDJkZXM1",
      linkedin_link: "https://www.linkedin.com/in/anupam-sharma7/ ",
    },
    {
      image_src: Rohit_Gawade,
      member_name: "Rohit Gawade",
      designation: "Design Lead",
      insta_link: "https://www.instagram.com/rohit__gawade/",
      linkedin_link: "hhttps://www.linkedin.com/in/rohitgawade/",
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
      designation: "Team Manager",
      insta_link: "https://www.instagram.com/ajay_.patidar/",
      linkedin_link: "https://www.linkedin.com/in/ajay-patidarit/",
    },
    
  ];

  const teamData = [
    {
      image_src: Aadarsh_Shekhar,
      member_name: "Aadarsh Shekhar",
      designation: "Frontend + Backend",
      insta_link: "https://www.instagram.com//",
      linkedin_link: "https://www.linkedin.com/in//",
    },
    {
      image_src: Astha_Singh,
      member_name: "Astha Singh" ,
      designation: "Front-end",
      insta_link: "https://www.instagram.com/asthasingh124/profilecard/?igsh",
      linkedin_link: "https://www.linkedin.com/in/astha-singh-05a205295",
    },
    {
      image_src: Ankesh_Kumar,
      member_name: "Ankesh Kumar",
      designation: "Full Stack Dev" ,
      insta_link: "https://www.instagram.com/dev.ankeshkumar/",
      linkedin_link: "https://www.linkedin.com/in/ankeshkumar09",
    },
    {
      image_src: ayush,
      member_name: "Ayush Kumar",
      designation: "Front-end",
      insta_link: "https://www.instagram.com//",
      linkedin_link: "https://www.linkedin.com/in/ayush-kumar-04608b24a/",
    },
    {
      image_src: Kshitij_Patil,
      member_name: "Kshitij Patil",
      designation: "Designer",
      insta_link: "https://www.instagram.com/kshitijpatil50/#",
      linkedin_link: "https://www.linkedin.com/in/kshitij-patil-3a1bb1350/",
    },
    {
      image_src: Ricky_Kapoor,
      member_name: "Ricky Kapoor",
      designation: "Frontend Dev",
      insta_link: "https://www.instagram.com/ricky._.kapoor/",
      linkedin_link: "https://www.linkedin.com/in/ricky-kapoor-538818314/",
    },
    {
      image_src: palak,
      member_name: "Palak Mishra",
      designation: " Front-end",
      insta_link: "https://www.instagram.com/https.paalak/",
      linkedin_link: "https://www.linkedin.com/in/palak-mishra-74bb17326/",
    },
    {
      image_src: Samriddhi_Gupta,
      member_name: "Samriddhi Gupta" ,
      designation: "Front-end and Back-end",
      insta_link: "https://www.instagram.com/itzz.sammy11/",
      linkedin_link: "https://www.linkedin.com/in/samriddhi-gupta-61a96b282/",
    },
    {
      image_src: Simar_Ahluwalia,
      member_name: "Simar Ahluwalia",
      designation: "Front-end plus Back-end",
      insta_link: "https://www.instagram.com/simar_ahluwalia108/",
      linkedin_link: "https://www.linkedin.com/in/simar-ahluwalia14/",
    },
    {
      image_src: Siddhi_Dhumal,
      member_name: "Siddhi Dhumal",
      designation: "Designer" ,
      insta_link: "https://www.instagram.com/_siddhi18/",
      linkedin_link: "https://www.linkedin.com/in//",
    },
    {
      image_src: Sunil_Dangi,
      member_name: "Sunil Dangi" ,
      designation: "Front-end & Back-end",
      insta_link: "https://www.instagram.com/sunildangi_111/",
      linkedin_link: "https://www.linkedin.com/in/sunil-dangi-02a5502b1/",
    },
    {
      image_src: Vansh_Tuli,
      member_name: "Vansh Tuli" ,
      designation: "Designer",
      insta_link: "https://www.instagram.com/_vansh1616/",
      linkedin_link: "https://www.linkedin.com/in/vansh-tuli-101bba312/",
    },
    {
      image_src: Jainam_Oswal,
      member_name: "Jainam Oswal" ,
      designation: "Frontend + Backend",
      insta_link: "",
      linkedin_link: "https://www.linkedin.com/in/jainam-oswal/",
    },
    {
      image_src: Goutam,
      member_name: "Goutam Sahu" ,
      designation: "Designer",
      insta_link: " https://www.instagram.com/goutamsahu.in?igsh=ZWlmZG5tZzlld3dy",
      linkedin_link: "https://www.linkedin.com/in/g0utam/",
    },
    {
      image_src: Aakriti,
      member_name: "Aakriti Jha",
      designation: "Designer",
      insta_link: "https://www.instagram.com/_aakritijha?igsh=YjA0Z3ZzYzBoYWRr",
      linkedin_link: " https://www.linkedin.com/in/aakriti-jha-694ab6337/",
    },
    
  ]

  const sortedTeamData = [...teamData].sort((a, b) => 
    a.member_name.localeCompare(b.member_name, undefined, { sensitivity: 'base' })
  );
  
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
        <div className="flex flex-wrap justify-evenly gap-6 w-full">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full)">
          {sortedTeamData.map((_, index) => (
            <motion.div
              key={index}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
              className="group relative flex justify-center"
            >
              <Cards
                member_name={sortedTeamData[index].member_name}
                designation={sortedTeamData[index].designation}
                image_src={sortedTeamData[index].image_src}
                insta_link={sortedTeamData[index].insta_link}
                linkedin={sortedTeamData[index].linkedin_link}
              />
            </motion.div>
          ))}
        </div>

        
      </div>

      <div className="flex justify-center mt-[-10%] mb-[-2%]">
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
