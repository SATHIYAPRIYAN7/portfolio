"use client"


import { useRef } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"

export default function Hero() {
  const containerRef = useRef(null)
  const nameRef = useRef(null)
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const canvasRef = useRef(null)

  useGSAP(() => {
    // Text animations
    const tl = gsap.timeline()
    tl.from(titleRef.current, { opacity: 0, y: 30, duration: 1 })
      .from(nameRef.current, { opacity: 0, y: 50, duration: 1.2, ease: "back.out(1.7)" }, "-=0.5")
      .from(descRef.current, { opacity: 0, y: 30, duration: 1 }, "-=0.5")

    // Glitch effect on name
    // const glitchName = () => {
    //   gsap.to(nameRef.current, {
    //     textShadow: `
    //       2px 0 #ff0000,
    //       -2px 0 #00ffff,
    //       0 0 20px rgba(255,255,255,0.5)
    //     `,
    //     duration: 0.1,
    //     yoyo: true,
    //     repeat: 1,
    //     ease: "power2.inOut",
    //     onComplete: () => {
    //       gsap.to(nameRef.current, {
    //         textShadow: "0 0 30px rgba(255,255,255,0.3)",
    //         duration: 0.5,
    //       })
    //     },
    //   })
    // }

    // Random glitch effect
    //const glitchInterval = setInterval(glitchName, 3000 + Math.random() * 2000)

    // Particle system
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext("2d")
      if (ctx) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

    const particles = []

        // Create particles
        for (let i = 0; i < 100; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.1,
            color: ["#ff0080", "#00ff80", "#8000ff", "#ff8000", "#0080ff"][Math.floor(Math.random() * 5)],
          })
        }

        const animate = () => {
          ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
          ctx.fillRect(0, 0, canvas.width, canvas.height)

          particles.forEach((particle, index) => {
            particle.x += particle.vx
            particle.y += particle.vy

            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

            ctx.beginPath()
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
            ctx.fillStyle =
              particle.color +
              Math.floor(particle.opacity * 255)
                .toString(16)
                .padStart(2, "0")
            ctx.fill()

            // Connect nearby particles
            particles.slice(index + 1).forEach((otherParticle) => {
              const dx = particle.x - otherParticle.x
              const dy = particle.y - otherParticle.y
              const distance = Math.sqrt(dx * dx + dy * dy)

              if (distance < 100) {
                ctx.beginPath()
                ctx.moveTo(particle.x, particle.y)
                ctx.lineTo(otherParticle.x, otherParticle.y)
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`
                ctx.lineWidth = 0.5
                ctx.stroke()
              }
            })
          })

          requestAnimationFrame(animate)
        }

        animate()

        const handleResize = () => {
          canvas.width = window.innerWidth
          canvas.height = window.innerHeight
        }

        window.addEventListener("resize", handleResize)

        return () => {
          window.removeEventListener("resize", handleResize)
          //clearInterval(glitchInterval)
        }
      }
    }

    return () => {
      //clearInterval(glitchInterval)
    }
  }, [])

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const xPos = (clientX / innerWidth - 0.5) * 20
    const yPos = (clientY / innerHeight - 0.5) * 20

    gsap.to(nameRef.current, {
      x: xPos,
      y: yPos,
      duration: 0.5,
      ease: "power2.out",
    })
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />

      {/* Animated Background Gradients */}
      {/* <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-green-600/20 to-yellow-600/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div> */}

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-4 h-4 border border-white/20 rotate-45 animate-spin-slow"></div>
        <div className="absolute top-40 right-32 w-6 h-6 border border-purple-400/30 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-cyan-400/30 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-60 right-20 w-5 h-5 border border-pink-400/30 animate-spin-reverse"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-green-400/40 rounded-full animate-ping"></div>
      </div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-scan"></div>
      </div>

      {/* Header */}
      {/* <header className="flex justify-between items-center p-8 relative z-20">
    <div className="text-2xl font-bold hover:scale-110 transition-transform cursor-pointer">SP</div>
        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors group">
          <div className="w-6 h-0.5 bg-white mb-1 group-hover:rotate-45 group-hover:translate-y-1.5 transition-transform"></div>
          <div className="w-6 h-0.5 bg-white mb-1 group-hover:opacity-0 transition-opacity"></div>
          <div className="w-6 h-0.5 bg-white group-hover:-rotate-45 group-hover:-translate-y-1.5 transition-transform"></div>
        </button>
      </header> */}
      <div className="absolute top-6 md:top-10 left-7 md:left-10">
   <img src='/assets/backgrounds/splogo.png' className="w-[69px] md:w-[80px] mb-20 object-cover " />
 </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-8 relative z-20 mt-20">
        <div className="text-center max-w-4xl">
          <p ref={titleRef} className="text-sm tracking-[0.3em] mb-6 uppercase text-gray-300">
            Full Stack Developer
          </p>

          <h1
            ref={nameRef}
            className="text-5xl md:text-8xl lg:text-[115px] font-light mb-8 z-50 text-white cursor-pointer select-none"
            style={{
              background: "linear-gradient(45deg, #ffffff, #f0f0f0, #ffffff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 30px rgba(255,255,255,0.3)",
              filter: "drop-shadow(0 0 10px rgba(255,255,255,0.2))",
            }}
          >
            SATHIYAPRIYAN
          </h1>

          <p ref={descRef} className="text-md md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed ">
            I build fast, reliable web, mobile and desktop apps — from idea to deployment — with real-time features,
            smart integrations, and production-grade performance.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex justify-center pb-8 relative z-20">
        <div className="animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent mb-2"></div>
          <div className="w-1 h-1 bg-white rounded-full mx-auto animate-pulse"></div>
        </div>
      </footer>

      <style jsx>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin 6s linear infinite reverse;
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes scan {
          0% {
            transform: translateY(-100vh);
          }
          100% {
            transform: translateY(100vh);
          }
        }
      `}</style>
    </div>
  )
}
