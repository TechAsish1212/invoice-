import React from 'react'
import Headers from '../../components/landing/Headers';
import Hero from '../../components/landing/Hero';
import Features from '../../components/landing/Features';
import Testimonials from '../../components/landing/Testimonials';
import Faqs from '../../components/landing/Faqs';
import Footer from '../../components/landing/Footer';

const LandingPages = () => {
  return (
    <div className='bg-[#ffffff] text-gray-600'>
      <Headers />
      <main className=''>
        <Hero />
        <Features />
        <Testimonials />
        <Faqs />
        <Footer />
      </main>
    </div>
  )
}

export default LandingPages;