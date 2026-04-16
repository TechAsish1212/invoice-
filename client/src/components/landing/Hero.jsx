import React from 'react'
import { Link } from 'react-router-dom';
import { hero_img } from '../../assets/assest';


const Hero = () => {

  const isAuthenticated = false;

  return (
    <section className='relative overflow-hidden dark:bg-slate-900 bg-slate-900 '>
      <div className='absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]'></div>
      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-24 lg:py-33'>
        <div className='text-center max-w-4xl mx-auto'>
          <h1 className='text-4xl sm:text-4xl lg:text-5xl font-extrabold text-[#3E9E8C] font-display leading-tight mb-6'>AI-Powered Invoicing, Made Effortless</h1>
          <p className='text-xl sm:text-xl dark:text-gray-400 text-gray-400 mb-8 leading-relaxed max-w-3xl mx-auto font-outfit'>Let our AI create invoices from simple text, generate payment remainders, and provide smart insights to help you manage your finances.</p>
          <div className='flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 lg:space-x-5 '>
            {
              isAuthenticated ? (
                <Link to='/dashboard' className='bg-gradient-to-r from-[#3E99B8] to-[#3EA360] text-white px-8 py-4 rounded-xl font-bold sm:text-lg text-base hover:bg-blue-900 transition-all duration-200 hover:shadow-2xl transform'>Go to Dashboard</Link>
              )
                :
                (
                  <Link to='/signup' className='bg-gradient-to-r from-[#3E99B8] to-[#3EA360] px-8 py-4 rounded-xl font-bold sm:text-lg hover:bg-red-900 transition-all duration-200 hover:shadow-2xl'>Get Started</Link>
                )
            }
            <a href="#features" className='border-2 border-gray-400 dark:text-gray-400 px-8 py-4 rounded-xl font-bold sm:text-lg'>Learn More</a>
          </div>
        </div>
        <div className='mt-16 relative max-w-5xl mx-auto'>
          <img src={hero_img} alt="hero image" className='rounded-2xl shadow-2xl shadow-gray-300 border-4 border-gray-200/20' />
        </div>
      </div>
    </section>
  )
}

export default Hero