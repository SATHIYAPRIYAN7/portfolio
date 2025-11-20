import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import React, {useRef } from "react";

gsap.registerPlugin(SplitText);

const Skills = () => {
  const images = [
    {
      id: 0,
    },
    {
        id:1,
        src:"/images/js.png",
        alt:"javascript",
    },
    {
      id: 2,
      src: "/images/react.png",
      alt: "React",
    },
    {
      id: 3,
      src: "/images/node.png",
      alt: "Node JS",
    },
    {
      id: 4,
      src: "/images/native.png",
      alt: "React Native",
    },
    {
      id: 5,
      src: "/images/next.png",
      alt: "Next JS",
    },
    {
      id: 6,
      src: "/images/gsap.png",
      alt: "GSAP",
    },
    {
      id: 7,
      src: "/images/tailwind.png",
      alt: "Tailwind",
    },
    {
      id: 8,
      src: "/images/electron.png",
      alt: "Electron JS",
    },
    {
      id: 9,
      src: "/images/three.png",
      alt: "Three JS",
    },
    {
        id:10,
        src:"/images/typescript.png",
        alt:"Typescript",
    },
    {
        id:11,
        src:"/images/postgres.png",
        alt:"POSTGRESQL",
    }
  ];

  const SkillName = [
    "THE SKILLS",
    "JAVASCRIPT",
    "REACT",
    "NODE JS",
    "REACT NATIVE",
    "NEXT JS",
    "GSAP",
    "TAILWIND",
    "ELECTRON",
    "THREE JS",
    "TYPESCRIPT",
    "POSTGRESQL",
  ];

  const imageRefs = useRef([]);
  const skillNameRefs = useRef([]);
  const splitRefs = useRef([]);
  const headerRef = useRef(null);


  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headerRef.current,
      },
    });

    tl.from(
      headerRef.current,
      {
        opacity: 0,
        y: "200",
        duration: 1,
        ease: "circ.out",
      },
      "<+0.2"
    );
  }, []);


  useGSAP(() => {
    skillNameRefs.current.forEach((el, index) => {
      if (el) {
        splitRefs.current[index] = new SplitText(el, { type: "chars" });
        gsap.set(splitRefs.current[index].chars, {
          y: index === 0 ? 0 : 10000, 
        });
      }
    });
  }, []);

  const handleMouseEnter = (index) => {

    gsap.to(imageRefs.current[index], {
      scale: 1.2,
      duration: 0.25,
      ease: "power2.inOut",
    });

    gsap.to(splitRefs.current[0].chars, {
      y: 10000,
      duration: 0.5,
      ease: "power2.inOut",
      stagger: { each: 0.025, from: "center" },
    });

    gsap.to(splitRefs.current[index].chars, {
      y: 0,
      duration: 0.5,
      ease: "power2.inOut",
      stagger: { each: 0.025, from: "center" },
    });
  };

  const handleMouseLeave = (index) => {
    // Reset image scale
    gsap.to(imageRefs.current[index], {
      scale: 1,
      duration: 0.25,
      ease: "power2.inOut",
    });

    gsap.to(splitRefs.current[index].chars, {
      y: 10000,
      duration: 1.5,
      ease: "power2.inOut",
      stagger: { each: 0.025, from: "center" },
    });

    gsap.to(splitRefs.current[0].chars, {
      y: 0,
      duration: 0.5,
      ease: "power2.inOut",
      stagger: { each: 0.025, from: "center" },
    });
  };

  return (

    <>
    
     <section
      id="skills"
      className="min-h-screen hidden relative overflow-hidden max-w-screen lg:flex flex-col justify-center items-start  px-4"
    >
      {/* Skills Images */}
      <div className="w-full h-full">
        <div className="flex flex-wrap gap-2 sm:gap-4 justify-center items-center">
          {images.map(
            (image, index) =>
              index !== 0 && (
                <img
                  key={index}
                  ref={(el) => (imageRefs.current[index] = el)}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[80px] lg:h-[80px] object-cover shadow-xl rounded-lg bg-white p-2 cursor-pointer transition-transform hover:scale-105"
                  src={image?.src}
                  alt={image?.alt}
                />
              )
          )}
        </div>

        {/* Skills Text */}
        <div className="relative flex justify-center items-center mt-8 sm:mt-12 md:mt-16 lg:mt-[160px]">
          {SkillName.map((name, index) => (
            <p
              ref={(el) => (skillNameRefs.current[index] = el)}
              key={index}
              className="text-black font-light absolute text-center leading-none
                     text-4xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[180px]
                     px-2 sm:px-4 md:px-8"
            >
              {name}
            </p>
          ))}
        </div>

        {/* Bottom Background */}
        <div
          className="absolute bottom-0 left-0 w-full h-0 2xl:h-[176px]"
          style={{ backgroundColor: "whitesmoke" }}
        />
      </div>
    </section>
   
    <section id="skills" className="min-h-screen relative overflow-hidden max-w-screen flex flex-col justify-center items-center px-4 lg:hidden">
        <div ref={headerRef} className="pb-28 mt-10">
        <p
            className={`text-sm font-light tracking-[0.5rem] uppercase px-10 pb-10 md:pb-16 text-black`}
          >
            Weaving experiences with atomic precision
          </p>
        <p className={`flex flex-col gap-12 uppercase banner-text-responsive sm:gap-16 md:block text-black ml-10`}>SKILLS</p>
        <div className="border-2 w-screen mt-1 md:mt-2.5"/>
        </div>
    <div className="flex flex-wrap gap-6 justify-center items-center">
          {images.map(
            (image, index) =>
              index !== 0 && (
                <div className="flex flex-col justify-center gap-1 items-center">
                <img
                  key={index}
                  ref={(el) => (imageRefs.current[index] = el)}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[80px] lg:h-[80px] object-cover shadow-xl rounded-lg bg-white p-2 cursor-pointer transition-transform hover:scale-105"
                  src={image?.src}
                  alt={image?.alt}
                />
                <p>{SkillName[index]}</p>
                </div>
              )
          )}
        </div>

    </section>
    
    </>
   
  
  );
};

export default Skills;
