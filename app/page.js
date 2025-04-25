import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import HeroSection from '@/components/HeroSection'
import Navbar from '@/components/Navbar'
import Projects from '@/components/Projects'
import Testimonial from '@/components/Testimonial'
import React from 'react'

const page = () => {
  return (
    <>
      <Navbar/>
      <section id='home'>
        <HeroSection/>
      </section>
      <section id='about'>
        <About/>
      </section>
      <section id='experience'>
        <Experience/>
      </section>
      <section id='projects'>
        <Projects/>
      </section>
      <section id='testimonials'>
        <Testimonial/>
      </section>
      <section>
        <Contact/>
      </section>
    </>
  )
}

export default page
