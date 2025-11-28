import React from 'react'
import Card from '../components/Card'
import projects from '@/data/projects'

const page = () => {
  return (
    <div className="py-10 flex flex-col ">
        <h2 className="text-2xl text-white font-bold mb-6 text-center">All Projects</h2>
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Card 
          key={project.id} 
          title={project.title} 
          description={project.description} 
          image={project.image} 
          link={project.link} 
        />
      ))}
      </div>
    </div>
  )
}

export default page