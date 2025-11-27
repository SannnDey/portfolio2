"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "@/styles/Navbar.module.css";



export default function NavbarPage() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 150) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);


    return (
        <nav className="flex justify-center md:justify-between items-center py-4 px-6 
                bg-gray-20 text-white rounded-xl shadow-lg">
            <div className="logo">
                <h1 className={styles.text}>My Portfolio</h1>
            </div>
            <ul className={`menu flex item-center mr-20 sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:-translate-x-0 
            md:opacity-100 bg-white/30 backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl 
            md:bg-transparent transition-all md:transition-none ${isScrolled ? "top-0 opacity -100" : "-top-10 opacity-0"}`}>
                <li className="sm:text-lg font-medium text-base hover:text-gray-400">
                    <Link href="/">Home</Link>
                </li >
                <li className="sm:text-lg font-medium text-base hover:text-gray-400">
                    <Link href="#">About</Link>
                </li>
                <li className="sm:text-lg font-medium text-base hover:text-gray-400">
                    <Link href="#">Project</Link>
                </li>
                <li className="sm:text-lg font-medium text-base hover:text-gray-400">
                    <Link href="#">Contact</Link>
                </li>
            </ul>
        </nav>
    );
}   