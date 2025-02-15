import React from 'react'
import { GrInstagram } from "react-icons/gr";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { Link } from 'react-router-dom';
import logo from "../assets/images/Logo/logo-1.png"

const Footer = () => {
    return (
        <footer className="bg-gray-200 px-4 md:px-16 lg:px-28 sm:w-full">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="px-5 py-3">
                    <img src={logo} className="w-52" />
                    <h2 className="text-3xl font-bold">About</h2>
                    <p className="mb-10">Fest of Bharati Vidyapeeth (DU) College of Engineering, Pune is a magical experience where students collaborate and synergize to bring forth a dream filled with events, activities, and competitions.</p>
                </div>
                <div className="px-5 mt-5">
                    <h2 className=" font-bold text-3xl mb-3">Sources</h2>
                    <ul>
                        <li className="font-semibold mb-2"><Link to="/" href="#">Home</Link></li>
                        <li className="font-semibold mb-2"><Link to="/about" href="#">About Us</Link></li>
                        <li className="font-semibold mb-2"><Link to="/events" href="#">Event</Link></li>
                        <li className="font-semibold mb-2"><Link to="/departments" href="#">Department Events</Link></li>
                        <li className="font-semibold mb-2"><Link to="/clubs" href="#">Clubs Events</Link></li>
                        <li className="font-semibold mb-2"><Link to="/team" href="#">Developer Team</Link></li>
                        <li className="font-semibold mb-2"><Link to="/sponsor" href="#">Sponsor</Link></li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-3xl mb-3 mt-5 font-bold">Map</h2>

                    <div className='w-full h-[150px] bg-black rounded-xl overflow-hidden' >
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.5585344517353!2d73.85290027423567!3d18.458342882623203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eab918857791%3A0x51187bf7e480ef69!2sBharati%20Vidyapeeth%20College%20of%20engineering!5e0!3m2!1sen!2sin!4v1739348068498!5m2!1sen!2sin" width="100%" height="100%" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>

                </div>
                <div>
                    <h2 className="font-bold text-3xl mb-3 mt-5">Contact Us</h2>
                    <p className="mb-2 font-semibold">Bharati Vidyapeeth (Deemed to be University) College of Engineering</p>
                    <a className="mb-3 font-semibold ">anupam.sharma01237@gmail.com</a>
                    <p className="mb-2 font-semibold">+91 6205140809</p>
                    {/* <p className="mb-2 font-semibold">+91 0000000000</p> */}
                    <div className="mt-2 flex gap-4 mb-5">
                        <div className="bg-pink-500 text-white">
                            <GrInstagram size={20} />
                        </div>
                        <div className="bg-blue-500 text-white">
                            <FaLinkedin size={20} />
                        </div>
                        <div className="bg-red-500 text-white">
                            <IoLogoYoutube size={20} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-black p-4 text-black text-center font-semibold">
                <p>All copyright by @BVP(DU)COEP 2025<br /> Bharati Vidyapeeth College of Engineering, Pune</p>
            </div>
        </footer>
    );
};

export default Footer;
