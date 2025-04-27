'use client'
import { useState, useEffect } from 'react';
import { User, ChevronLeft, ChevronRight, Quote, Star, StarHalf, Circle, Triangle, TriangleIcon, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Testimonial data - kept the same as original
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Creative Director",
    company: "DesignMaster Studios",
    testimonial: "Working with you was a game-changer for our team. Your attention to detail and creative approach brought our vision to life in ways we couldn't have imagined.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "CTO",
    company: "TechFusion Inc",
    testimonial: "The technical expertise you brought to our project was exceptional. Your ability to solve complex problems while maintaining a user-friendly design made all the difference.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    position: "Marketing Manager",
    company: "GrowthHub Agency",
    testimonial: "Your work exceeded our expectations in every way. The responsive design and intuitive interface directly contributed to our 40% increase in user engagement.",
    rating: 4.5
  },
  {
    id: 4,
    name: "David Patel",
    position: "Project Lead",
    company: "Innovate Solutions",
    testimonial: "Rarely do you find someone who combines technical skills with such a creative vision. Your ability to understand and elevate our brand was truly impressive.",
    rating: 5
  }
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 8000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleDotClick = (index) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  // Render stars based on rating
  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`star-${i}`} size={16} className="text-yellow-400 fill-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half-star" size={16} className="text-yellow-400 fill-yellow-400" />);
    }
    
    return stars;
  };

  // Animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 500 : -500,
      opacity: 0
    })
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white via-sky-50 px-4 sm:px-6 md:px-8 py-8 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-purple-100 opacity-40 blur-3xl"></div>
      <div className="absolute -bottom-40 -right-20 w-96 h-96 rounded-full bg-indigo-100 opacity-50 blur-3xl"></div>
      <div className="absolute top-1/4 right-1/3 w-64 h-64 rounded-full bg-violet-100 opacity-30 blur-2xl"></div>
      
      {/* New decorative elements */}
      <div className="absolute top-1/3 left-1/4 w-32 h-32 rounded-full bg-blue-100 opacity-40 blur-xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-pink-100 opacity-30 blur-xl"></div>
      
      {/* Subtle floating shapes */}
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-10 right-10 md:right-32 md:top-32 opacity-20"
      >
        <Circle size={24} className="text-purple-500 fill-purple-200" />
      </motion.div>
      
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 left-16 md:left-48 opacity-20"
      >
        <Square size={28} className="text-blue-500 fill-blue-200" />
      </motion.div>
      
      <motion.div 
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute top-1/2 left-10 md:left-24 opacity-10"
      >
        <Triangle size={32} className="text-indigo-500" />
      </motion.div>
      
      {/* Dotted pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 h-full">
          {Array(144).fill().map((_, i) => (
            <div key={i} className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-gray-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Animated gradient lines */}
      <motion.div 
        initial={{ opacity: 0.1 }}
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute -top-10 left-1/4 w-screen h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent rotate-12"
      ></motion.div>
      
      <motion.div 
        initial={{ opacity: 0.1 }}
        animate={{ opacity: [0.1, 0.15, 0.1] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 2 }}
        className="absolute top-3/4 left-0 w-screen h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent -rotate-6"
      ></motion.div>
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-6xl w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-4 p-2">
            Testimonials
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative mx-auto max-w-4xl">
          {/* Main testimonial card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-12 overflow-hidden border border-white z-50"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-gradient-to-bl from-indigo-100 to-transparent opacity-60 -translate-y-1/2 translate-x-1/4"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-gradient-to-tr from-purple-100 to-transparent opacity-60 translate-y-1/2 -translate-x-1/4"></div>
            
            {/* Card corner accents */}
            <div className="absolute top-0 left-0 w-16 h-16 rounded-br-3xl bg-gradient-to-br from-blue-100 to-transparent opacity-60"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-3xl bg-gradient-to-tl from-purple-100 to-transparent opacity-60"></div>
            
            {/* Large quote mark */}
            <Quote size={64} className="absolute top-6 left-6 md:top-8 md:left-8 text-purple-100 opacity-80" />
            
            {/* Testimonial content */}
            <div className="min-h-[320px] md:min-h-[220px] relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="pt-12 md:pt-6 px-4 md:px-12"
                >
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    {/* Left side - Avatar and info */}
                    <div className="shrink-0 flex flex-col items-center md:items-start">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-lg">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                          <User size={40} className="text-indigo-500" />
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-gray-800 mt-4 md:mt-6">{testimonials[activeIndex].name}</h4>
                      <p className="text-purple-600 font-medium">{testimonials[activeIndex].position}</p>
                      <p className="text-gray-500 text-sm mb-2">{testimonials[activeIndex].company}</p>
                      <div className="flex mt-1">
                        {renderRating(testimonials[activeIndex].rating)}
                      </div>
                    </div>
                    
                    {/* Right side - Testimonial text */}
                    <div className="flex-1">
                      <p className="text-gray-700 text-lg leading-relaxed italic">
                        "{testimonials[activeIndex].testimonial}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Navigation controls */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-purple-100">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-10 bg-gradient-to-r from-blue-500 to-purple-500'
                        : 'w-2 bg-gray-200 hover:bg-gray-300'
                    }`}
                    aria-label={`View testimonial ${index + 1}`}
                  />
                ))}
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={prevTestimonial}
                  className="p-2 rounded-full border border-purple-200 hover:bg-purple-50 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} className="text-purple-600" />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="p-2 rounded-full border border-purple-200 hover:bg-purple-50 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} className="text-purple-600" />
                </button>
              </div>
            </div>
          </motion.div>
          
          {/* Enhanced floating card effects */}
          <div className="hidden lg:block absolute -right-8 top-1/4 w-72 h-48 bg-white/70 rounded-2xl shadow-lg transform rotate-6 opacity-60 z-0 border border-white/30 backdrop-blur-sm"></div>
          <div className="hidden lg:block absolute -left-8 bottom-1/4 w-72 h-48 bg-white/70 rounded-2xl shadow-lg transform -rotate-3 opacity-60 z-0 border border-white/30 backdrop-blur-sm"></div>
          <div className="hidden lg:block absolute right-16 bottom-0 w-48 h-32 bg-white/50 rounded-2xl shadow-md transform rotate-12 opacity-40 z-0 border border-white/20 backdrop-blur-sm"></div>
        </div>
      </div>
    </div>
  );
}