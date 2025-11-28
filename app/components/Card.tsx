import React from "react";
import Link from "next/link";

type CardProps = {
  title: string;
  description: string;
  image: string;
  link: string;
  cinematic?: boolean;
};

const Card = ({ title, description, image, link, cinematic }: CardProps) => {
  return (
    <Link href={link} className="relative z-10">
      <div
        className={`
          relative overflow-hidden rounded-3xl
          ${cinematic ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.4)]" : ""}
          cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-[0_25px_45px_rgba(0,0,0,0.6)]
        `}
      >
        {/* Project image */}
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover rounded-3xl transition-all duration-500 hover:scale-110"
        />

        {/* Overlay info */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent px-5 py-4 rounded-b-3xl">
          <h3 className="text-white text-lg font-bold">{title}</h3>
          <p className="text-gray-300 text-sm mt-1 line-clamp-2">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
