"use client";
import { useState, useEffect } from "react";
import Navlink from "./navlink";
import styles from "@/styles/Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`
          ${styles.navbar}
          ${isScrolled ? styles.scrolled : styles.notScrolled}
        `}
      >
        <div className="font-bold text-xl text-white tracking-wide">
          My Portfolio
        </div>

        {/* Desktop */}
        <ul className="hidden md:flex gap-10 items-center text-white">
          <Navlink itemClass={styles.navItem} />
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-3xl active:scale-90 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Overlay */}
      <div
        className={`
          fixed inset-0 bg-black/60 backdrop-blur-sm
          z-40 md:hidden
          transition-all duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setOpen(false)}
      ></div>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`
          fixed top-0 right-0
          w-[70%] max-w-[260px] h-full
          text-white z-50 md:hidden
          transition-transform duration-300
          ${styles.mobileMenu}
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="p-6">
          <h2 className="text-xl font-bold mb-6">Menu</h2>
          <ul className="flex flex-col gap-6 text-lg">
            <Navlink onClick={() => setOpen(false)} itemClass={styles.navItem} />
          </ul>
        </div>
      </div>
    </>
  );
}
