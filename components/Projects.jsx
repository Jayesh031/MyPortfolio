'use client'
import { useState, useEffect, useRef } from 'react';
import { ExternalLink, GitBranch } from 'lucide-react';

// Sample project data - replace with your actual projects
const projects = [
  {
    id: 1,
    title: "Mulitispeciality Hospital Website",
    description: "Developed a dynamic and responsive hospital website using Next.js, featuring multi-page navigation, modern UI, and a seamless user experience for appointment booking and service information.",
    tags: ["React", "Next.js", "Tailwind CSS", "PHP", "C-Panel"],
    image: "/project01.png",
    links: {
      live: "https://indrayanimultispecialityhospital.com/",
      github: "#"
    },
    privateCode: true
  },
  {
    id: 2,
    title: "Chate Public School Official Website",
    description: "Built an interactive school website with PHP and Next.js, integrating a payment gateway, event updates, and a user-friendly platform for students, parents, and staff.",
    tags: ["React", "Next.js", "Tailwind CSS", "PHP", "C-Panel", "Payment Gateway"],
    image: "/project02.png",
    links: {
      live: "https://www.chatepublicschool.com/",
      github: "#"
    },
    privateCode: true
  },
  {
    id: 3,
    title: "Auditorium Booking System",
    description: "Designed and developed an Auditorium Booking System using the MERN stack, enabling students and faculty to book, manage, and track auditorium events with real-time admin approvals and notifications.",
    tags: ["React.js","Next.js","Node.js","Express.js","Mongo-DB","Node Mailer"],
    image: "/project03.png",
    links: {
      live: "#",
      github: "#"
    },
    privateCode: false
  },
  {
    id: 4,
    title: "Estate - Real Estate Web Application",
    description: "The Estate website is a modern real estate platform built with React, featuring seamless Web3 integration for secure transactions and enhanced user experience with interactive animations.",
    tags: [ 'React.js','JavaScript', 'Tailwind-CSS', 'Web3 Forms', 'React Toastify','Framer Motion'],
    image: "/project04.png",
    links: {
      live: "https://jayesh31e.vercel.app/",
      github: "https://github.com/Jayesh031/Real-Estate-Website"
    },
    privateCode: false
  }
];

export default function ProjectShowcase() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  // Initial animation on component mount
  useEffect(() => {
    const headerTimer = setTimeout(() => setHeaderVisible(true), 300);
    return () => clearTimeout(headerTimer);
  }, []);
  
  // Scroll animation using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setProjectsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className={`transition-all duration-1000 transform ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center max-w-3xl mx-auto mb-4">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-4 p-2">
            Featured Projects
          </h1>
          <div className={`w-28 md:w-24 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 mx-auto mb-6 md:mb-4 rounded transition-all duration-700 ${headerVisible ? 'w-28 md:w-24' : 'w-0'}`}></div>
          <p className={`text-gray-600 text-lg mb-8 transition-all duration-1000 delay-200 ${headerVisible ? 'opacity-100' : 'opacity-0'}`}>
            Explore my creative work and technical projects that showcase my skills and expertise
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`group bg-white rounded-xl overflow-hidden transition-all duration-500 shadow-lg hover:shadow-xl flex flex-col transform ${projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
                style={{ transitionDelay: `${150 * index}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-content transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/40 to-purple-600/40 opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex items-center justify-center">
                    <a
                      target='_blank'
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
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 text-xs bg-blue-100 rounded-full text-blue-700 font-medium transition-all duration-500 ${projectsVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                        style={{ transitionDelay: `${150 * index + 50 * tagIndex}ms` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 mt-auto">
                    <a
                      href={project.links.live}
                      target='_blank'
                      className={`px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-all duration-500 flex items-center ${projectsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                      style={{ transitionDelay: `${200 * index + 300}ms` }}
                    >
                      <ExternalLink size={16} className="mr-2" /> Live Demo
                    </a>

                    {!project.privateCode && (
                      <a
                        href={project.links.github}
                        target='_blank'
                        className={`px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-all duration-500 flex items-center ${projectsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
                        style={{ transitionDelay: `${200 * index + 400}ms` }}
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