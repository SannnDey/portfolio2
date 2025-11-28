"use client";
import React from "react";
import Link from "next/link";
import styles from "@/styles/Hero.module.css";

const Hero = () => {
  return (
    <div className={`relative p-8 sm:p-10 md:p-14 mt-30 mb-14 ${styles.fadeUp}`}>
      <section className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-12">

        {/* FOTO cinematic */}
        <div className={`relative w-56 sm:w-64 md:w-72 md:mb-0 ${styles.floatSlow}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent blur-[70px] opacity-50 rounded-3xl"></div>

          <img
            src="/img3.jpg"
            alt="profile"
            className="relative z-10 rounded-3xl w-full aspect-[3/4] object-cover shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-700 hover:scale-[1.04] hover:shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
          />

          <div className="absolute inset-0 z-20 rounded-3xl border border-white/10 transition-all duration-700 hover:border-white/30"></div>
        </div>

        {/* TEXT */}
        <div className={`flex-1 text-center md:text-left ${styles.fadeIn}`}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white">
            Halo, saya{" "}
            <span
              className={`bg-gradient-to-r from-blue-400 via-purple-300 to-blue-400 bg-clip-text text-transparent ${styles.gradientFlow}`}
            >
              Muhammad Ihsanul Wahid
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-300/90 max-w-md md:max-w-xl leading-relaxed mx-auto md:mx-0">
            Web & Mobile Developer yang berfokus pada desain modern, performa
            cepat, dan pengalaman pengguna yang elegan.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/project"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full shadow-[0_10px_35px_rgba(59,130,246,0.35)] hover:shadow-[0_15px_45px_rgba(59,130,246,0.55)] hover:-translate-y-1 transition-all duration-500 text-center"
            >
              Lihat Proyek Saya
            </Link>

            <Link
              href="/contact"
              className="px-6 py-3 bg-white/10 text-white border border-white/25 rounded-full hover:bg-white/20 hover:border-white/40 hover:shadow-[0_10px_35px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm text-center"
            >
              Hubungi Saya
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
