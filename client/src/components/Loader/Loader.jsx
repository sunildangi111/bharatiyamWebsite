import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import logo from "../../assets/images/Logo/logo.png"; // Replace with your image

const Loader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    gsap.to(".loader", { y: -100, opacity: 0, duration: 1, onComplete });
                    return 100;
                }
                return prev + 1;
            });
        }, 50);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="loader flex flex-col items-center justify-center w-screen h-screen bg-black text-white fixed top-0 left-0 z-50">
            <motion.img
                src={logo}
                alt="Loading"
                className="w-32 h-32"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
            />
            <p className="mt-4 text-lg font-semibold">{progress}%</p>
        </div>
    );
};

export default Loader;
