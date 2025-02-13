import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Preloader = () => {
    const preloaderRef = useRef(null);
    const [loadingText, setLoadingText] = useState("");
    const [loadingPercent, setLoadingPercent] = useState(0);
    const [loading, setLoading] = useState(true);

    const textArray = [
        "What are you waiting for? Join the fun!",
        "Come on, don't miss out!",
        "Be there or regret it later!",
    ];

    useEffect(() => {
        document.body.classList.add("overflow-hidden");

        const typeWriterEffect = (text, delay = 50) => {
            return new Promise((resolve) => {
                let index = 0;
                setLoadingText(""); // Clear previous text

                const type = () => {
                    if (index < text.length) {
                        setLoadingText((prev) => prev + text.charAt(index));
                        index++;
                        setTimeout(type, delay);
                    } else {
                        resolve();
                    }
                };
                type();
            });
        };

        const runAnimations = async () => {
            await typeWriterEffect(textArray[0]);
            await new Promise((resolve) => setTimeout(resolve, 1500));
            await typeWriterEffect(textArray[1]);
            await new Promise((resolve) => setTimeout(resolve, 1500));
            await typeWriterEffect(textArray[2]);
            await new Promise((resolve) => setTimeout(resolve, 1000));
        };

        const totalTextDuration =
            (textArray[0].length + textArray[1].length + textArray[2].length) * 50 +
            (1500 * 2) +
            1000;

        const tl = gsap.timeline({
            onComplete: () => {
                setLoading(false);
                document.body.classList.remove("overflow-hidden");
            },
        });

        tl.to({}, {
            duration: totalTextDuration / 1000,
            onUpdate: () => setLoadingPercent(Math.round(tl.progress() * 100)),
            onStart: runAnimations,
        });

        tl.to(preloaderRef.current, {
            y: "-100%",
            duration: 1.5,
            ease: "power2.inOut",
        });

        tl.to("#page1", { opacity: 1, duration: 1 }, "-=0.5");
    }, []);

    return (
        <>
            {loading && (
                <div ref={preloaderRef} className="preloader">
                    <div>{loadingText}</div>
                    <div>{loadingPercent}%</div>
                </div>
            )}
            <div id="page1" style={{ opacity: 0 }}>
                {/* Your main content */}
                Welcome to the main content!
            </div>
        </>
    );
};

export default Preloader;
