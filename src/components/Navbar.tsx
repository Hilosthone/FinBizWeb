import React from "react";
import Logo from '../images/logo.png'

const Navbar: React.FC = () => {
  return (
    <header className='w-full sticky top-0 z-50 bg-[#0F0F0F] backdrop-blur-sm'>
      <nav className='max-w-7xl mx-auto flex items-center justify-between px-8 py-4'>
        <div className='flex items-center space-x-1'>
          <img
            src={Logo}
            alt='FinBiz Logo'
            className='w-5 h-5 object-contain'
          />
          <span className='text-white font-bold text-xl'>FinBiz</span>
        </div>

        {/* Center: Nav Links */}
        <ul className='hidden md:flex space-x-6 text-[#9B9CA1] font-medium'>
          <li className='p-2 hover:border hover:border-white/50'>
            <a href='#home' className='hover:text-gray-300 transition'>
              Home
            </a>
          </li>
          <li className='p-2 hover:border hover:border-white/50'>
            <a href='#about' className='hover:text-gray-300 transition'>
              About
            </a>
          </li>
          <li className='p-2 hover:border hover:border-white/50'>
            <a href='#services' className='hover:text-gray-300 transition'>
              Services
            </a>
          </li>
          <li className='p-2 hover:border hover:border-white/50'>
            <a href='#pricing' className='hover:text-gray-300 transition'>
              Pricing
            </a>
          </li>
          <li className='p-2 hover:border hover:border-white/50'>
            <a href='#contact' className='hover:text-gray-300 transition'>
              Contact
            </a>
          </li>
        </ul>

        {/* Right: Button */}
        <div>
          <button className='bg-[#1F1F1F] text-[#FBFBFB] hover:bg-[#FBFBFB] hover:text-[#1F1F1F] px-6 py-2 rounded-lg font-semibold transition'>
            Get Started
          </button>
        </div>
      </nav>
    </header>
  )
};

export default Navbar;
