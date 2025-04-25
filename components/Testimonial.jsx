'use client'
import { useState, useEffect } from 'react';
import { User, Briefcase, Building } from 'lucide-react';

// Testimonial data - replace with your actual testimonials
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Creative Director",
    company: "DesignMaster Studios",
    testimonial: "Working with you was a game-changer for our team. Your attention to detail and creative approach brought our vision to life in ways we couldn't have imagined."
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "CTO",
    company: "TechFusion Inc",
    testimonial: "The technical expertise you brought to our project was exceptional. Your ability to solve complex problems while maintaining a user-friendly design made all the difference."
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    position: "Marketing Manager",
    company: "GrowthHub Agency",
    testimonial: "Your work exceeded our expectations in every way. The responsive design and intuitive interface directly contributed to our 40% increase in user engagement."
  },
  {
    id: 4,
    name: "David Patel",
    position: "Project Lead",
    company: "Innovate Solutions",
    testimonial: "Rarely do you find someone who combines technical skills with such a creative vision. Your ability to understand and elevate our brand was truly impressive."
  }
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 500);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index) => {
    if (index === activeIndex) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsAnimating(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-white via-sky-50 px-4 md:px-8 py-10 relative overflow-hidden">
      {/* Modern Background Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-purple-200 opacity-30 blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-violet-200 opacity-40 blur-xl"></div>
      <div className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-fuchsia-200 opacity-30 blur-lg"></div>
      <div className="absolute top-2/3 left-1/4 w-48 h-48 rounded-full bg-blue-100 opacity-30 blur-xl"></div>
      
      {/* Decorative Geometric Elements */}
      <div className="absolute top-20 right-20 w-16 h-16 border-4 border-purple-200 rotate-12 opacity-60"></div>
      <div className="absolute bottom-40 left-20 w-20 h-20 border-4 border-violet-200 rotate-45 opacity-60"></div>
      <div className="absolute bottom-20 right-1/3 w-12 h-12 bg-gradient-to-br from-violet-200 to-purple-200 rounded-lg opacity-50 rotate-12"></div>
      
      {/* Floating dots */}
      <div className="absolute top-1/4 left-1/3 w-4 h-4 rounded-full bg-purple-300 opacity-60"></div>
      <div className="absolute top-2/3 right-1/4 w-6 h-6 rounded-full bg-violet-300 opacity-50"></div>
      <div className="absolute bottom-1/4 left-1/4 w-5 h-5 rounded-full bg-fuchsia-300 opacity-40"></div>
      
      <div className="max-w-5xl w-full relative z-10">
        <div>
          <h2 className="text-3xl text-center md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-6">
            Testimonials
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 mx-auto mb-6 md:mb-8 rounded"></div>
        </div>

        <div className="relative rounded-2xl bg-white shadow-xl border border-purple-100 h-[500px] md:h-[400px] flex flex-col z-50">
          {/* Main content area */}
          <div className="flex-1 p-6 md:p-10 overflow-hidden relative">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-violet-200 to-fuchsia-200 rounded-full opacity-30 -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-l from-purple-200 to-violet-100 rounded-full opacity-30 translate-x-20 translate-y-20"></div>

            <div
              className={`transition-all duration-500 ease-in-out h-full flex flex-col ${isAnimating ? 'opacity-0 transform translate-y-8' : 'opacity-100 transform translate-y-0'}`}
            >
              {/* Quote marks */}
              <div className="text-6xl font-serif text-violet-300 mb-4">"</div>

              <div className="flex-1">
                <p className="text-lg md:text-xl text-gray-700 font-light leading-relaxed mb-8">
                  {testimonials[activeIndex].testimonial}
                </p>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-auto">
                  <div className="flex items-center">
                    {/* Profile icon with gradient */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 flex items-center justify-center mr-4 shadow-md">
                      <User className="text-white" size={24} />
                    </div>

                    <div className='mt-4'>
                      <h4 className="text-xl font-bold text-indigo-500">{testimonials[activeIndex].name}</h4>
                      <div className="flex items-center text-indigo-400">
                        <Briefcase size={14} className="mr-1" />
                        <span className="text-sm">{testimonials[activeIndex].position}</span>
                      </div>
                      <div className="flex items-center text-indigo-400">
                        <Building size={14} className="mr-1" />
                        <span className="text-sm">{testimonials[activeIndex].company}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation dots in a fixed position at bottom */}
          <div className="p-4 border-t border-purple-50 bg-white bg-opacity-70 backdrop-blur-sm rounded-b-2xl">
            <div className="flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${index === activeIndex
                    ? 'bg-gradient-to-r from-violet-500 to-purple-400 w-8 shadow-md'
                    : 'bg-violet-200 w-3 hover:bg-violet-300'
                  }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating cards effect */}
        <div className="hidden lg:block absolute -right-8 top-40 w-48 h-32 bg-white rounded-lg shadow-lg transform rotate-12 opacity-50 z-0"></div>
        <div className="hidden lg:block absolute -left-8 bottom-20 w-40 h-40 bg-white rounded-lg shadow-lg transform -rotate-6 opacity-50 z-0"></div>
      </div>
    </div>
  );
}