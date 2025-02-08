import React from 'react'
import { GrInstagram } from "react-icons/gr";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";

const Footer = () => {
    return (
        <footer className="bg-gray-200 px-4 md:px-16 lg:px-28 sm:w-full">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="px-5">
                    <img src="./images/logo-1.png" className="w-52"/>
                    <h2 className="text-3xl font-bold">About</h2>
                    <p className="mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                       Aperiam accusantium sint, commodi magnam, voluptatum ab amet</p>
                </div>
                <div className="px-5 mt-5">
                    <h2 className=" font-bold text-3xl mb-3">Sources</h2>
                    <ul>
                        <li className="font-semibold mb-2"><a href="#">Home</a></li>
                        <li className="font-semibold mb-2"><a href="#">About Us</a></li>
                        <li className="font-semibold mb-2"><a href="#">Event</a></li>
                        <li className="font-semibold mb-2"><a href="#">Contact Us</a></li>
                        <li className="font-semibold mb-2"><a href="#">Home</a></li>
                        <li className="font-semibold mb-2"><a href="#">About Us</a></li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-3xl mb-3 mt-5 font-bold">Map</h2>
                    <img src="./images/image.png" className="rounded-3xl mt-5 px-2 mr-15 h-200"/>
                </div>
                <div>
                    <h2 className="font-bold text-3xl mb-3 mt-5">Contact Us</h2>
                    <p className="mb-2 font-semibold">Bharati Vidyapeeth (Deemed to be University) College of Engineering</p>
                    <a className="mb-3 font-semibold">info@bharaticoep.com</a>
                    <p className="mb-2 font-semibold">+91 6205140809</p>
                    <p className="mb-2 font-semibold">+91 0000000000</p>
                    <div className="mt-2 flex gap-4 mb-5">
                      <div className="bg-pink-500 text-white"> 
                       <GrInstagram size={20}/>
                     </div> 
                     <div className="bg-blue-500 text-white">
                       <FaLinkedin size={20}/>
                     </div>
                     <div className="bg-red-500 text-white">
                       <IoLogoYoutube size={20}/>
                     </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-black p-4 text-black text-center">
                <p>All copyright by @BVP<br/>Design and developed by PVT.LTD</p>
            </div>
        </footer>
    );
};

export default Footer;
