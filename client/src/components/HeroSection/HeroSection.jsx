import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HeroSection.css";

import logo from "../../assets/images/Logo/logo.png";
import arcade from "../../assets/images/HeroSection/arcade.png";
import img1 from "../../assets/images/HeroSection/spaceman.png";
import img2 from "../../assets/images/HeroSection/satellite.png";
import video from "../../assets/videos/HeroSection/film.mp4";
import { Particles } from "../ui/particles";
import loaderGifDesktop from "../../assets/videos/Loader/Bhartiyam.gif"
import loaderGifMobile from "../../assets/videos/Loader/smallLoader.gif"

gsap.registerPlugin(ScrollTrigger);

const ArcadeAnimation = () => {
    const [loading, setLoading] = useState(true);
    const [loadingPercent, setLoadingPercent] = useState(0);
    const [loadingText, setLoadingText] = useState("");
    const videoRef = useRef(null);
    const preloaderRef = useRef(null);
    const loaderRef = useRef(null);

    const [loaderGif, setLoaderGif] = useState(loaderGifDesktop);

    useEffect(() => {
        // Detect screen size and update loader GIF
        const updateLoaderGif = () => {
            if (window.innerWidth <= 768) {
                setLoaderGif(loaderGifMobile); // Mobile version
            } else {
                setLoaderGif(loaderGifDesktop); // Desktop version
            }
        };

        updateLoaderGif(); // Run initially
        window.addEventListener("resize", updateLoaderGif); // Update on resize

        return () => {
            window.removeEventListener("resize", updateLoaderGif);
        };
    }, []);

    useEffect(() => {
        // Disable scrolling while loader is active
        document.body.style.overflow = "hidden";

        // Hide loader after 6 seconds
        setTimeout(() => {
            setLoading(false);
            // document.body.classList.remove("overflow-hidden");
            document.body.style.overflow = "auto"; // Enable scrolling

            // Animate loader sliding up
            gsap.to(loaderRef.current, {
                y: "-100%",
                duration: 1,
                ease: "power2.out",
                onComplete: () => {
                    loaderRef.current.style.display = "none"; // Remove from DOM after animation
                    document.body.style.overflowX = "hidden";
                },
            });
        }, 6000);
    }, []);


    useEffect(() => {
        // Scroll animation
        const scrollTl = gsap.timeline({
            scrollTrigger: {
                trigger: "#page1",
                scroller: "body",
                start: "top top",
                end: "top -150%",
                scrub: 2,
                pin: true,
                markers: true,
            },
        });

        scrollTl
            .to("#img9", { x: 100, duration: 1 }, 0)
            .to("#img10", { x: -100, duration: 1 }, 0)
            .to("#page1 #logo", { scale: 0, duration: 2 }, 0)
            .fromTo("#page1 #img4", { scale: 0 }, { scale: 1, duration: 2 }, 0)
            .to("#video-container", { opacity: 1, duration: 1 }, "+=0.5")
            .fromTo("#arcade-video", { filter: "blur(7px)" }, { filter: "blur(0px)", duration: 2 }, 0.2);

        // Cleanup
        return () => {
            // document.body.classList.remove("overflow-hidden");
            ScrollTrigger.getAll().forEach((st) => st.kill());
        };
    }, []);

    useEffect(() => {
        const handleClick = () => {
            if (videoRef.current) {
                videoRef.current.muted = false;
                videoRef.current.play();
            }
        };

        document.addEventListener("click", handleClick, { once: true });

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, []);

    const createStar = (x, y) => {
        const star = document.createElement("div");
        star.classList.add("star");
        document.body.appendChild(star);

        const size = Math.random() * 5 + 2;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}px`;
        star.style.top = `${y}px`;

        const xMove = (Math.random() - 0.5) * 300;
        const yMove = (Math.random() - 0.5) * 300;

        gsap.to(star, {
            x: xMove,
            y: yMove,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            onComplete: () => star.remove(),
        });
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            for (let i = 0; i < 5; i++) {
                createStar(e.clientX, e.clientY);
            }
        };

        document.addEventListener("mousemove", handleMouseMove);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        // <div className="bg-black w-[100vw] h-[100vh] overflow-x-hidden pt-14">
        <>
            {/* {loading && (
                <div
                    id="preloader"
                    ref={preloaderRef}
                    className="fixed top-0 left-0 w-full h-full bg-black flex flex-col justify-center items-center text-center text-white font-sans z-50"
                >
                    <div id="loading-text" className="text-2xl font-bold uppercase flex flex-col gap-2.5">
                        {loadingText}
                    </div>
                    <div className="w-1/2 h-2.5 bg-white bg-opacity-20 mt-5 rounded-full overflow-hidden">
                        <div
                            id="loading-bar"
                            className="h-full bg-white transition-all duration-100 ease-linear"
                            style={{ width: `${loadingPercent}%` }}
                        ></div>
                    </div>
                    <div id="loading-percent" className="mt-2.5 text-xl">
                        {loadingPercent}%
                    </div>
                </div>
            )} */}

            <div className=" ">
                {/* Loader */}
                {loading && (
                    <div
                        ref={loaderRef}
                        className="fixed inset-0 flex items-center justify-center bg-black z-50"
                    >
                        <img src={loaderGif} alt="Loading..." className="w-[100vw] sm:w-full h-full object-center sm:object-cover" />
                    </div>
                )}

                <div id="page1" className="bg-black h-[100vh] w-[98vw] flex justify-center overflow-hidden items-center relative opacity-1">
                    {/* <div className="bg-amber-500 w-full h-full text-white">hello</div> */}
                    <div id="partilces" className="h-full w-full overflow-x-hidden">
                        <Particles id="tsparticles" height="100%" width="100%" />
                    </div>
                    <div id="img9" className="absolute top-[30%]  right-0 transform -translate-y-[50%] translate-x-[-0%] w-max-[30vh] h-[40vh] sm:h-[100vh] sm:right-0 sm:top-[50%]">
                        <img src={img1 || "/placeholder.svg"} alt="" className="w-full h-full object-contain" />
                    </div>

                    <div id="img10" className="absolute left-0 top-[70%] transform -translate-y-[50%] translate-x-[0%]  w-max-[30vh] h-[90vh] sm:h-[100vh] sm:left-0 sm:top-[50%] sm:translate-x-[-1%]">
                        <img src={img2 || "/placeholder.svg"} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div
                        id="img4"
                        className="min-w-[150vw] min-h-[70vh] absolute top-[60%] sm:top-[90%] left-[50%] transform -translate-x-1/2 -translate-y-1/2"
                    >
                        <p className="absolute text-white transform -translate-x-1/2 -translate-y-1/2 top-1/3 left-[51%] font-fantasy text-[4vw]">
                            Click to Experience the Music🎵
                        </p>
                        <img src={arcade || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                    </div>

                    <div
                        id="logo"
                        className="absolute left-[50%] top-[50%] transform -translate-y-[50%] translate-x-[-50%] w-[80vw] sm:w-[50vw] h-min-screen z-50"
                    >
                        <img src={logo || "/placeholder.svg"} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div
                        id="video-container"
                        className="absolute w-full h-full top-0 left-0 flex justify-center items-center overflow-hidden opacity-0"
                    >
                        <video
                            id="arcade-video"
                            ref={videoRef}
                            src={video}
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                        ></video>
                    </div>
                </div>
            </div>


        </>
    );
};

export default ArcadeAnimation;
