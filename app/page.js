import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import Navbar from '@/components/Navbar'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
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
      <section id='skills'>
        <Skills/>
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
      <Footer/>
    </>
  )
}

export default page
