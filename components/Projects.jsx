'use client'
import { useState, useEffect } from 'react';
import { ExternalLink, GitBranch } from 'lucide-react';

// Sample project data - replace with your actual projects
const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "/api/placeholder/600/400",
    links: {
      live: "#",
      github: "#"
    },
    privateCode: false
  },
  {
    id: 2,
    title: "AI Content Generator",
    description: "Web application that leverages machine learning to generate custom content for users.",
    tags: ["Next.js", "Python", "TensorFlow", "AWS"],
    image: "/api/placeholder/600/400",
    links: {
      live: "#",
      github: "#"
    },
    privateCode: true
  },
  {
    id: 3,
    title: "Task Management System",
    description: "Collaborative project management tool with real-time updates and analytics.",
    tags: ["Vue", "Firebase", "Tailwind", "Chart.js"],
    image: "/api/placeholder/600/400",
    links: {
      live: "#",
      github: "#"
    },
    privateCode: false
  }
];

export default function ProjectShowcase() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600

  return (
    <div className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center max-w-3xl mx-auto mb-4">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-4 p-2">
            Featured Projects
          </h1>
          <div className="w-28 md:w-24 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 mx-auto mb-6 md:mb-4 rounded"></div>
          <p className="text-gray-600 text-lg mb-8">
            Explore my creative work and technical projects that showcase my skills and expertise
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto ">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="group bg-white rounded-xl overflow-hidden transition-all duration-500 shadow-lg hover:shadow-xl flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/40 to-purple-600/40 opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex items-center justify-center">
                    <a 
                      href={project.links.live} 
                      className="px-6 py-3 bg-white text-purple-600 rounded-lg font-medium transform -translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                    >
                      <ExternalLink size={18} className="inline mr-2" /> 
                      View Project
                    </a>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="px-3 py-1 text-xs bg-blue-100 rounded-full text-blue-700 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-4 mt-auto">
                    <a 
                      href={project.links.live} 
                      className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center"
                    >
                      <ExternalLink size={16} className="mr-2" /> Live Demo
                    </a>
                    
                    {!project.privateCode && (
                      <a 
                        href={project.links.github} 
                        className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center"
                      >
                        <GitBranch size={16} className="mr-2" /> Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}