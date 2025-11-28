"use client";
import React from "react";
import Card from "./Card";
import projects from "@/data/projects";
import Link from "next/link";

const Main = () => {
  const limitedProjects = projects.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-extrabold text-white tracking-wide">
          Proyek Terbaru Saya
        </h2>
        <Link
          href="/project"
          className="px-6 py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                     text-white rounded-full shadow-lg hover:shadow-[0_10px_35px_rgba(59,130,246,0.5)]
                     hover:scale-105 transition-all duration-300"
        >
          View All Projects
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {limitedProjects.map((project) => (
          <Card
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            link={project.link}
            cinematic
          />
        ))}
      </div>
    </div>
  );
};

export default Main;
