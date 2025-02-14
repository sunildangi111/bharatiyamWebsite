import React from 'react'
import About_sec_3 from '../components/LandingPage/About_sec_3'
import Theme_reveal from '../components/LandingPage/Theme_reveal'
import WordFromPrincipal from '../components/LandingPage/WordFromPrincipal'
import NewSponsors from '../components/LandingPage/NewSponsors'
import PastSponsors from '../components/LandingPage/PastSponsors'
import About_sec_2 from "../components/LandingPage/About_sec_2";
import group74 from "../assets/images/TeamPage/Group 74.png";

const About = () => {
    return (
        <div className=' text-left text-sm bg-gradient-to-b from-[#000] via-[#551991] to-[#c73c6a] min-h-screen w-full text-white relative'>
            <h1 className='font-jersey-25 text-6xl text-center pt-40'>About</h1>
            <div className="space-y-2 w-full">
                <About_sec_2 />
                <About_sec_3 />
                <WordFromPrincipal />
            </div>

            <div className="flex justify-center mt-[-20%]">
                <img
                    src={group74}
                    alt="Above Footer Image "
                    className="w-full h-full object-cover mb-[-2%]"
                    lazy="loading"
                />
            </div>
        </div>

    )
}

export default About
