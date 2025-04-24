import HeroSection from '@/components/HeroSection'
import Navbar from '@/components/Navbar'
import React from 'react'

const page = () => {
  return (
    <>
      <Navbar/>
      <section id='home'>
        <HeroSection/>
      </section>
    </>
  )
}

export default page
