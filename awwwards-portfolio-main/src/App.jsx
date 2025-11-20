import React, { useEffect, useRef, useState } from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ServiceSummary from "./sections/ServiceSummary";
import Services from "./sections/Services";
import ReactLenis from "lenis/react";
import About from "./sections/About";
import Works from "./sections/Works";
import ContactSummary from "./sections/ContactSummary";
import Contact from "./sections/Contact";
import { useProgress } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Skills from "./sections/Skills";

const Loading = () => {
  const textRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    tl.fromTo(
      textRef.current,
      {
        clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        duration: 2,
        ease: "power2.inOut",
      }
    );
  }, []);

  return (
    <>
     <div className="fixed inset-0 z-[999] flex items-end justify-start bg-transparent text-white">
      <p
        ref={textRef}
        className="mb-4 ml-6  lg:text-[90px] text-[50px] font-bold uppercase leading-tight text-white font-amiamie"
        style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
      >
        Waking <br /> up the <br /> pixels...
      </p>
    </div>

    <div className="fixed inset-0 z-10 flex items-end justify-start bg-black text-white">
      <p
        className="mb-4 ml-6 lg:text-[90px] text-[50px] font-bold uppercase leading-tight text-white font-amiamie"
        style={{
          WebkitTextStroke: "1px white",
          color: "transparent"
        }}
      >
        Waking <br /> up the <br /> pixels...
      </p>
    </div>
    
    </>
   
  );
};

const App = () => {
  const { progress } = useProgress();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsReady(true);
    }, 6000);
  }, [progress]);

  return (
    <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
      {!isReady && (
       <Loading />
      )}
     { isReady && <div
        className={`${
          isReady ? "opacity-100" : "opacity-0"
        } transition-opacity duration-1000 `}
      >
        <Navbar />
        <Hero />
        <Skills />
        <Services />
        <ServiceSummary />
        <About />
        <Works />
        <ContactSummary />
        <Contact />
      </div>}
    </ReactLenis>
  );
};

export default App;
