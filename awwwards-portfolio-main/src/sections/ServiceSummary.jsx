import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

const ServiceSummary = () => {
  useGSAP(() => {
    // Get all service panels
    const sections = gsap.utils.toArray(".service-panel");
    
    // Simple horizontal scroll - move all sections to the left
    gsap.to(sections, {
      x: "-302vw", // Move exactly 3 viewport widths to the left (for 4 panels)
      ease: "none",
      scrollTrigger: {
        trigger: ".service-container",
        pin: true,
        scrub: 1,
        start: "top top",
        end: "+=1000" // Exact scroll distance for 4 panels (3 viewport widths)
      }
    });
  });

  return (
    <div className="service-container relative w-full overflow-hidden">
      <div className="flex w-full">
        {/* Frontend Panel */}
        <div className="service-panel w-screen h-screen flex items-center justify-center" style={{backgroundColor:'whitesmoke'}}>
          <div className="text-center px-8 max-w-4xl">
            <h2 className="text-5xl md:text-7xl font-light tracking-wider mb-6 text-gray-800 w-3xl">
              Frontends
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Modern, responsive web applications built with cutting-edge technologies
            </p>
          </div>
        </div>

        {/* Development & Deployment Panel */}
        <div className="service-panel w-screen h-screen flex items-center justify-center t" style={{backgroundColor:'black'}}>
          <div className="text-center px-8 w-5xl">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
              <h3 className="text-4xl md:text-6xl font-normal text-white">
                Development
              </h3>
              <div className="w-12 h-1 md:w-20 md:h-2 bg-gold" />
              <h3 className="text-4xl md:text-6xl font-light text-white">
                Deployment
              </h3>
            </div>
            <p className="text-lg md:text-xl text-white leading-relaxed">
              End-to-end development process with seamless deployment solutions
            </p>
          </div>
        </div>

        {/* APIs & Backends Panel */}
        <div className="service-panel w-screen h-screen flex items-center justify-center" style={{backgroundColor:'whitesmoke'}}>
          <div className="text-center px-8 w-4xl">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-6">
              <h3 className="text-3xl md:text-5xl font-light text-gray-800">
                APIs
              </h3>
              <div className="w-12 h-1 md:w-16 md:h-2 bg-gold" />
              <h3 className="text-3xl md:text-5xl italic font-light text-gray-800">
                Backends
              </h3>
            </div>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Robust backend systems with scalable architecture and efficient APIs
            </p>
          </div>
        </div>

        {/* Databases Panel */}
        <div className="service-panel w-screen h-screen flex items-center justify-center" style={{backgroundColor:'black'}}>
          <div className="text-center px-8 w-4xl">
            <h2 className="text-5xl md:text-7xl font-light tracking-wider mb-6 text-white">
              Databases
            </h2>
            <p className="text-lg md:text-xl text-white leading-relaxed">
              Efficient data management and storage solutions for optimal performance
            </p>
          </div>
        </div>

        <div className="service-panel w-screen h-screen flex items-center justify-center" style={{backgroundColor:'whitesmoke'}}>
          <div className="text-center px-8 w-4xl">
            <h2 className="text-5xl md:text-7xl font-light tracking-wider mb-6 text-gray-800">
              Optimizations
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
             Optimizations are the process of improving the performance of a system or application.
            </p>
          </div>
        </div>

        <div className="service-panel w-screen h-screen flex items-center justify-center " style={{backgroundColor:'black'}}>
          <div className="text-center px-8 w-4xl">
            <h2 className="text-5xl md:text-7xl font-light tracking-wider mb-6 text-white">
            Scalability
            </h2>
            <p className="text-lg md:text-xl text-white leading-relaxed">
            Architecting systems that gracefully scale to meet growing demand and complexity.
            </p>
          </div>
        </div>
        <div className="service-panel w-screen h-screen flex items-center justify-center" style={{backgroundColor:'whitesmoke'}}>
          <div className="text-center px-8 w-4xl">
            <h2 className="text-5xl md:text-7xl font-light tracking-wider mb-6 text-gray-800">
              Lifecycle
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Managing the full lifecycle—from planning and design to launch, maintenance, and iteration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSummary;
