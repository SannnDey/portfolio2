"use client";
import React, { useState, useEffect } from "react";
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";

const Footer = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="
        relative overflow-hidden
        w-full mt-28 px-6 py-14
        text-center text-gray-300
        bg-gradient-to-b from-[#0b0f16] to-[#090c12]
        border-t border-white/5
        rounded-t-[40px]
        shadow-[0_-20px_60px_rgba(0,0,0,0.7)]
      ">

        {/* Animated Gradient Glow */}
        <div className="
          absolute top-0 left-0 w-full h-[4px]
          bg-gradient-to-r from-purple-500 via-blue-400 to-teal-400
          animate-[glowmove_4s_linear_infinite]
          opacity-80
        "></div>

        {/* Floating Particles */}
        <div className="pointer-events-none">
          <div className="absolute w-2 h-2 bg-white/20 rounded-full blur-[4px] top-6 left-1/4 animate-float-slow"></div>
          <div className="absolute w-3 h-3 bg-cyan-400/20 rounded-full blur-[6px] top-20 right-1/3 animate-float"></div>
          <div className="absolute w-2 h-2 bg-purple-400/20 rounded-full blur-[5px] bottom-12 left-1/2 animate-float-slow"></div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 mb-8">
          {[
            { icon: <FaInstagram />, color: "hover:text-pink-500" },
            { icon: <FaGithub />, color: "hover:text-white" },
            { icon: <FaLinkedin />, color: "hover:text-blue-400" },
          ].map((item, i) => (
            <div
              key={i}
              className={`text-3xl text-gray-400 ${item.color}
                transition-all duration-300 hover:scale-125
                drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]
              `}
            >
              {item.icon}
            </div>
          ))}
        </div>

        {/* Cinematic Text */}
        <p className="opacity-90 tracking-wide text-sm text-gray-400">
          © {new Date().getFullYear()} Ihsan — Crafted with Passion using Next.js & Tailwind
        </p>

        {/* Subtle Bottom Glow */}
        <div className="
          absolute bottom-0 left-1/2 -translate-x-1/2
          w-[60%] h-[40px]
          bg-gradient-to-t from-cyan-500/10 to-transparent
          blur-2xl opacity-70
        "></div>
      </footer>

      {/* SCROLL TO TOP BUTTON */} 
      {showTopBtn && 
      ( <button onClick={scrollToTop} className=" fixed bottom-6 right-6 bg-white/10 backdrop-blur-xl p-3 
        rounded-full border border-white/20 shadow-lg text-white text-2xl hover:scale-110 hover:bg-white/20 
        transition-all duration-300 animate-bounce z-50 " > <IoIosArrowUp /> </button>
      )}

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes glowmove {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </>
  );
};

export default Footer;
