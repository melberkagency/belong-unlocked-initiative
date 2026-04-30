import { useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import space from '../assets/Space.mp4';
import '../css/home.css';
import Initiatives from "../components/Initiatives";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import Landing from "../components/Landing";
import Funds from "../components/Funds";
import BackToTop from "../components/BackToTop";

export default function Home() {
    const videoRef = useRef(null);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;
        el.muted = true;
        el.defaultMuted = true;
        const tryPlay = () => {
            el.play().catch(() => {});
        };
        tryPlay();
        el.addEventListener("loadeddata", tryPlay);
        const onVisible = () => {
            if (document.visibilityState === "visible") tryPlay();
        };
        document.addEventListener("visibilitychange", onVisible);
        return () => {
            el.removeEventListener("loadeddata", tryPlay);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, []);

    return (
        <>
            <Navbar />
            <div className="video-container">
                <video
                    ref={videoRef}
                    src={space}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                >
                    Sorry, your browser does not support embedded videos.
                </video>
                <div className="typewriter">
                    <h2>SAFETY, DIGINITY, JUSTICE... </h2>
                </div>
            </div>
            <Landing />
            <Initiatives />
            <Funds />
            <ContactForm />
            <Footer />
            <BackToTop />
        </>
    );
}