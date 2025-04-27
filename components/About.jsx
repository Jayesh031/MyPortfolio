'use client'
import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  // Education data
  const education = [
    {
      id: 1,
      institution: "Sacred Heart Convent High School",
      degree: "SSC",
      years: "2016 - 2020",
      description: 'Awarded Master Sacred Heart in year 2020. Designated as a Head boy for representing the School.'
    },
    {
      id: 2,
      institution: "Mathoshree Higher Secondary College",
      degree: "HSC",
      years: "2020 - 2022",
      description: "Graduated in Science with Percentage: 74.80 percent"
    },
    {
      id: 3,
      institution: "SNJB’s Late Sau. K.B.J. College of Engineering",
      degree: "Bachelor's Degree in Computer Engineering",
      years: "2022 - 2026",
      description: "Pursuing a Bachelor's Degree in Computer Engineering with a strong focus on programming, data structures, web development, artificial intelligence, and emerging technologies."
    },
    {
      id: 4,
      institution: "AI Adventure",
      degree: "Gen AI Certification",
      years: "Jan 2025 - Present",
      description: "Pursuing online certifications in Generative AI, Data Science, and Data Analysis to build strong skills in AI development, data-driven insights, and advanced analytics."
    }
  ];

  // Animation controls for header
  const headerControls = useAnimation();
  const [headerRef, headerInView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Animation controls for journey section
  const journeyControls = useAnimation();
  const [journeyRef, journeyInView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Individual refs and controls for each education item
  const educationRefs = education.map(() => useInView({
    threshold: 0.2,
    triggerOnce: false,
  }));

  useEffect(() => {
    if (headerInView) {
      headerControls.start('visible');
    } else {
      headerControls.start('hidden');
    }
  }, [headerControls, headerInView]);

  useEffect(() => {
    if (journeyInView) {
      journeyControls.start('visible');
    } else {
      journeyControls.start('hidden');
    }
  }, [journeyControls, journeyInView]);

  // Animation variants
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const journeyVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const journeyItemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Updated timeline animation variants
  const timelineItemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // New connecting line animations
  const connectingLineVariants = {
    hidden: { scaleY: 0, originY: 0 },
    visible: {
      scaleY: 1,
      transition: { 
        duration: 0.6, 
        ease: "easeInOut" 
      }
    }
  };

  return (
    <div className="bg-white min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={headerVariants}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 bg-clip-text text-transparent mb-2 md:mb-6">
            About Me
          </h1>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 mx-auto mb-6 md:mb-8 rounded"></div>
        </motion.div>

        {/* Personal Story Section */}
        <motion.div
          ref={journeyRef}
          initial="hidden"
          animate={journeyControls}
          variants={journeyVariants}
          className="mb-16 md:mb-20"
        >
          <div className="bg-gradient-to-br from-white via-sky-50 to-purple-50 rounded-2xl shadow-xl p-6 md:p-10 overflow-hidden relative">
            <motion.div
              variants={journeyItemVariants}
              className="mb-6"
            >
              <h2 className="text-xl md:text-2xl font-semibold text-violet-800 mb-3 md:mb-4">My Journey</h2>
              <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-500 rounded mb-4 md:mb-6"></div>
            </motion.div>

            <motion.div
              variants={journeyItemVariants}
            >
              <p className="text-black leading-relaxed mb-4 text-sm md:text-base">
              I am a passionate Computer Engineer with strong skills in C, C++, Java, Python, and database technologies like Oracle and MySQL (SQL/PL-SQL). Along with a solid foundation in programming and DBMS/RDBMS, I have practical experience in Data Science, Machine Learning, and Power BI, which has enhanced my ability to analyze and solve complex problems.
              </p>
              <p className="text-black leading-relaxed mb-4 text-sm md:text-base">
              My expertise also extends to full-stack web development, with hands-on skills in HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, and Tailwind CSS. I enjoy working with modern AI tools and prompt engineering, continuously experimenting with new technologies to create smarter and more efficient solutions.
              </p>
              <p className="text-black leading-relaxed text-sm md:text-base">
              Currently, I am focused on becoming a Gen AI Engineer, combining my passion for innovation with emerging AI advancements. I am committed to learning, growing, and building impactful solutions that drive meaningful change in the world of technology.
              </p>
            </motion.div>

            {/* Abstract decorative elements */}
            <motion.div 
              className="absolute -top-10 -right-10 w-32 md:w-40 h-32 md:h-40 rounded-full bg-purple-100 opacity-40"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute -bottom-16 -left-16 w-40 md:w-60 h-40 md:h-60 rounded-full bg-blue-100 opacity-40"
              animate={{ 
                scale: [1, 1.3, 1],
                rotate: [0, -90, 0],
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* Education Timeline Section - Redesigned */}
        <section className="mb-16 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.2 }}
            className="text-center mb-10 md:mb-8"
          >
            <h2 className="text-xl md:text-2xl font-semibold text-violet-800 mb-3 md:mb-4">
              Educational Journey
            </h2>
            <div className="w-28 md:w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-500 rounded mx-auto"></div>
          </motion.div>

          {/* Desktop Timeline (hidden on mobile) */}
          <div className="hidden md:block relative">
            {/* Background decorative elements */}
            <div className="absolute inset-0 flex justify-center">
              <div className="w-1/2 h-full bg-gradient-to-b from-purple-50/30 to-blue-50/30 rounded-lg"></div>
            </div>
            
            {/* Timeline line - thicker and animated */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '95%' }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              viewport={{ once: false }}
              className="absolute left-1/2 transform -translate-x-1/2 w-1.5 bg-gradient-to-b from-purple-400 via-violet-500 to-blue-500 h-full rounded-full shadow-md z-10"
            />

            {/* Timeline items - Closer together */}
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.4 }}
                variants={timelineItemVariants}
                className={`flex items-center mb-8 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Timeline dot with pulse effect */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    viewport={{ once: false }}
                    className="w-6 h-6 rounded-full bg-white border-4 border-violet-600 z-20 relative"
                  >
                    {/* Pulse animation */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-violet-400"
                      animate={{ 
                        scale: [1, 1.8, 1],
                        opacity: [0.8, 0, 0.8]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut" 
                      }}
                    />
                  </motion.div>
                </div>
                
                {/* Content with enhanced animation and styling */}
                <div className={`w-5/12 z-10 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <motion.div 
                    className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition-all duration-300 border-l-4 border-sky-500"
                    whileHover={{ 
                      scale: 1.03,
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="flex flex-col items-start ">
                      <span className="inline-block px-3 py-1 text-xs font-medium text-white bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full mb-2">{item.years}</span>
                      <h3 className="font-bold text-gray-800">{item.institution}</h3>
                      <h4 className="text-md font-medium text-sky-700 mb-2">{item.degree}</h4>
                      <p className="text-gray-600 text-sm text-left">{item.description}</p>
                    </div>
                  </motion.div>
                  
                  {/* Connecting line to timeline - new element */}
                  <motion.div 
                    variants={connectingLineVariants}
                    className={`absolute top-1/2 h-0.5 bg-gradient-to-r ${
                      index % 2 === 0 
                        ? 'right-1/2 mr-3 from-transparent to-violet-500 w-4' 
                        : 'left-1/2 ml-3 from-violet-500 to-transparent w-4'
                    }`}
                  />
                </div>
                
                {/* Empty space for the other side */}
                <div className="w-5/12"></div>
                
                {/* Year indicator floating over timeline */}
                {/* {index === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute left-1/2 transform -translate-x-1/2 -top-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-lg text-xs font-medium"
                  >
                    START
                  </motion.div>
                )}
                
                {index === education.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute left-1/2 transform -translate-x-1/2 -bottom-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-lg text-xs font-medium"
                  >
                    PRESENT
                  </motion.div>
                )} */}
              </motion.div>
            ))}
            
            {/* Decorative connecting circles */}
            {education.map((item, index) => (
              index < education.length - 1 && (
                <motion.div
                  key={`connector-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  viewport={{ once: false }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-violet-300"
                  style={{ 
                    top: `${23 + (index + 0.5) * (100 / education.length)}%` 
                  }}
                />
              )
            ))}
          </div>

          {/* Mobile Timeline View - Enhanced */}
          <div className="md:hidden relative">
            {/* Timeline line - thicker and animated with glow effect */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 1.2 }}
              viewport={{ once: false }}
              className="absolute left-4 w-1.5 bg-gradient-to-b from-purple-400 via-violet-500 to-blue-500 h-full rounded-full shadow-md"
            />

            {/* Timeline items - More compact and visually interesting */}
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
                className="relative pl-12 pb-6"
              >
                {/* Timeline dot with pulse effect */}
                <div className="absolute left-4 transform -translate-x-1/2 z-10">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.4 }}
                    viewport={{ once: false }}
                    className="w-5 h-5 rounded-full bg-white border-3 border-violet-600 relative"
                  >
                    {/* Pulse animation */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-violet-400"
                      animate={{ 
                        scale: [1, 1.6, 1],
                        opacity: [0.7, 0, 0.7]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut" 
                      }}
                    />
                  </motion.div>
                </div>
                
                {/* Connecting line to main timeline */}
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '8px' }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  viewport={{ once: false }}
                  className="absolute left-4 top-2.5 h-0.5 bg-gradient-to-r from-violet-500 to-transparent"
                  style={{ left: '16px' }}
                />
                
                {/* Content card with enhanced styling */}
                <motion.div 
                  className="bg-white rounded-xl shadow-lg p-4 border-l-4 border-violet-500 hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="inline-block px-3 py-1 text-xs font-medium text-white bg-gradient-to-r from-purple-500 to-violet-600 rounded-full mb-2">{item.years}</span>
                  <h3 className="text-lg font-bold text-gray-800">{item.institution}</h3>
                  <h4 className="text-md font-medium text-violet-700 mb-2">{item.degree}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
                
                {/* Year markers for first and last items */}
                {/* {index === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute left-4 transform -translate-x-1/2 -top-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-2 py-0.5 rounded text-xs font-medium"
                  >
                    START
                  </motion.div>
                )}
                
                {index === education.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute left-4 transform -translate-x-1/2 -bottom-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-2 py-0.5 rounded text-xs font-medium"
                  >
                    NOW
                  </motion.div>
                )} */}
              </motion.div>
            ))}
            
            {/* Decorative connecting elements */}
            {education.map((item, index) => (
              index < education.length - 1 && (
                <motion.div
                  key={`connector-mobile-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  viewport={{ once: false }}
                  className="absolute left-4 transform -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-violet-300"
                  style={{ 
                    top: `${18 + (index + 0.5) * 20}%` 
                  }}
                />
              )
            ))}
          </div>
        </section>

        {/* Skills Section - Mobile Friendly */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-12"
        >
          <h2 className="text-xl md:text-2xl font-semibold text-violet-800 mb-3 md:mb-4">Core Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-500 rounded mb-6"></div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {[
              { skill: "Frontend Development", level: 90 },
              { skill: "UI/UX Design", level: 85 },
              { skill: "Backend Development", level: 75 }
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: false, amount: 0.6 }}
                className="bg-gray-50 p-3 md:p-4 rounded-lg"
              >
                <p className="font-medium text-gray-800 mb-2 text-sm md:text-base">{skill.skill}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 md:h-2.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    viewport={{ once: false }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-600"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}

        {/* Contact Button - Mobile Friendly */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 md:px-8 py-2.5 md:py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm md:text-base font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get In Touch
          </motion.button>
        </motion.div> */}
      </div>
    </div>
  );
};

export default About;