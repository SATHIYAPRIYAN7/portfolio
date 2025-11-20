import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Float, Lightformer } from "@react-three/drei";
//import { useMediaQuery } from "react-responsive";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import {  useRef, } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Hero = () => {
  //const isMobile = useMediaQuery({ maxWidth: 853 });
  const text = `I build fast, reliable web, mobile and desktop apps 
  — from idea to deployment — with real-time features, 
  smart integrations, and production-grade performance.`;
  const birdRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(birdRef.current, {
      y: -1000,
      x: 700,
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
    }).to(birdRef.current, {
      y: 0,
      x: 0,
      opacity: 0,
      duration: 1,
      ease: "circ.inOut",
    });
  },[]);
  return (
    <section id="home" className="flex flex-col justify-end min-h-screen bg-black rounded-b-4xl ">
      <AnimatedHeaderSection
        subTitle={"Full Stack Developer"}
        title={"Sathiya Priyan"}
        text={text}
        textColor={"text-white"}
      />

        <div className="absolute  -z-50 w-screen h-screen flex justify-center items-center rounded-b-4xl top-0 left-0 ">
        <img ref={birdRef} src='/assets/backgrounds/phoenix_bird.png' className="w-[800px] opacity-0 mb-20 object-cover bg-transparent" />
      </div>
      {/* <div className="absolute inset-0 -z-50 w-screen h-screen bg-black">
        {" "}
        <iframe
          title="Lowpoly Rigged Dragon"
          frameborder="0"
          allowfullscreen
          mozallowfullscreen="true"
          webkitallowfullscreen="true"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          xr-spatial-tracking
          execution-while-out-of-viewport
          execution-while-not-rendered
          className="w-full h-full"
          web-share
          src="https://sketchfab.com/models/47c3aa0602b248fea590f2a438c00f88/embed?autostart=1&preload=1&transparent=1&ui_hint=0&ui_infos=0&ui_controls=0&ui_stop=0"
        >
          {" "}
        </iframe>{" "}
      </div> */}

 <div className="absolute top-6 md:top-10 left-7 md:left-10">
   <img src='/assets/backgrounds/splogo.png' className="w-[69px] md:w-[80px] mb-20 object-cover " />
 </div>

      {/* <div className="absolute -bottom-5 left-0 -z-50 w-screen h-20 bg-black" />
       */}

      {/* <figure
        className="absolute inset-0 -z-50"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas
          shadows
          camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
        >
          <ambientLight intensity={0.5} />
          <Float speed={0.5}>
            <Planet scale={isMobile ? 0.7 : 1} />
          </Float>
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 4, 1]}>
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[-5, -1, -1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[10, 1, 0]}
                scale={16}
              />
            </group>
          </Environment>
        </Canvas>
      </figure> */}
    </section>
  );
};

export default Hero;
