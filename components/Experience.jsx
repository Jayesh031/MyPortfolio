'use client'
import { useState, useEffect } from 'react';
import { Calendar, Briefcase, ExternalLink } from 'lucide-react';

export default function Experience() {
  // Experience data with unique IDs and company links
  const experienceData = [
    {
      id: "exp-001",
      role: "Web Developer",
      company: "Yeskondo Media Pvt Ltd",
      logo: "/experience01.png",
      duration: "Dec 2024 - May 2025",
      description: "Completed a 6-month internship at Yeskondo Media Pvt Ltd, starting as a React Frontend Developer for the first two months, focusing on building dynamic and responsive user interfaces. Later transitioned into a Web Developer role, working on full website development using React.js, Next.js, Tailwind CSS, PHP, and C-Panel Hosting. Collaborated closely with designers to deliver pixel-perfect UIs and optimized site performance, contributing to a 40% improvement in loading speed and user experience.",
      skills: ["React.js", "Next.js", "Tailwind CSS",'Java-Script', "PHP","C-Panel Hosting"],
      companyLink: "https://yeskondomedia.com/"
    },
    // {
    //   id: "exp-002",
    //   role: "UX/UI Developer",
    //   company: "Digital Solutions Inc.",
    //   logo: "/api/placeholder/50/50",
    //   duration: "Mar 2021 - Dec 2022",
    //   description: "Designed and developed user interfaces for enterprise applications. Created reusable component libraries and implemented design systems that improved development efficiency.",
    //   skills: ["UI Design", "Vue.js", "SCSS", "Figma"],
    //   companyLink: "https://digitalsolutions.example.com"
    // },
    // {
    //   id: "exp-003",
    //   role: "Web Development Intern",
    //   company: "Creative Studio",
    //   logo: "/api/placeholder/50/50",
    //   duration: "Jun 2020 - Feb 2021",
    //   description: "Assisted in developing websites for small businesses. Gained hands-on experience with frontend technologies and responsive design principles.",
    //   skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    //   companyLink: "https://creativestudio.example.com"
    // }
  ];
  
  const [activeExperience, setActiveExperience] = useState(experienceData[0].id);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Animation when switching between experiences
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [activeExperience]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-white via-sky-50 to-indigo-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 text-center">
          <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 bg-clip-text text-transparent mb-2 md:mb-6">Professional Experience</span>
        </h2>
        <div className="w-28 md:w-24 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 mx-auto mb-6 md:mb-8 rounded"></div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Experience timeline navigation */}
          <div className="md:w-1/3">
            <div className="sticky top-8">
              <div className="bg-gray-50 rounded-xl shadow-lg p-2">
                {experienceData.map((exp) => (
                  <button 
                    key={exp.id}
                    onClick={() => setActiveExperience(exp.id)}
                    className={`w-full text-left p-4 rounded-lg flex items-center gap-4 transition-all duration-300 ${
                      activeExperience === exp.id 
                        ? " bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md" 
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activeExperience === exp.id ? "bg-white bg-opacity-20" : "bg-purple-100"
                    }`}>
                      <Briefcase size={20} className={activeExperience === exp.id ? "text-black" : "text-purple-600"} />
                    </div>
                    <div>
                      <p className="font-medium">{exp.role}</p>
                      <p className={`text-sm ${activeExperience === exp.id ? "text-blue-100" : "text-gray-500"}`}>{exp.company}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Experience details card */}
          <div className="md:w-2/3">
            {experienceData.find(exp => exp.id === activeExperience) && (
              <div className={`bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-500 ${
                isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              }`}>
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-blue-500 via-violet-500 to-purple-600 p-6 text-white">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-1 rounded-lg shadow-lg">
                        <img 
                          src={experienceData.find(exp => exp.id === activeExperience).logo}
                          alt="Company logo" 
                          className="w-14 h-14 object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold">
                          {experienceData.find(exp => exp.id === activeExperience).role}
                        </h3>
                        <p className="text-lg text-blue-100">
                          {experienceData.find(exp => exp.id === activeExperience).company}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 text-blue-700 rounded-full mt-4 md:mt-0 backdrop-blur-sm">
                      <Calendar size={16} className="text-blue-600" />
                      <span>
                        {experienceData.find(exp => exp.id === activeExperience).duration}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Content area */}
                <div className="p-6">
                  {/* Description */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">Description</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {experienceData.find(exp => exp.id === activeExperience).description}
                    </p>
                  </div>
                  
                  {/* Skills */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">Skills & Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {experienceData.find(exp => exp.id === activeExperience).skills.map((skill, index) => (
                        <span 
                          key={index} 
                          className="bg-white px-4 py-2 rounded-full text-sm text-purple-600 border-2 border-violet-500 shadow-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Company link button - Using the appropriate link from the active experience */}
                  <div className="mt-8 flex justify-end">
                    <a 
                      href={experienceData.find(exp => exp.id === activeExperience).companyLink} 
                      className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-blue-600 border border-gray-200 px-6 py-3 rounded-lg transition-all duration-300 font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Visit Company</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}