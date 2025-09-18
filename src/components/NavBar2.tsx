import React from 'react'

const Navbar: React.FC = () => {
  return (
    <nav className='w-full bg-black flex justify-center items-center py-6'>
      <ul className='flex items-center gap-6 bg-white/20 text-white px-6 py-3 rounded-full shadow-lg'>
        <li className='cursor-pointer hover:text-gray-200 transition'>
          Product
        </li>
        <li className='cursor-pointer hover:text-gray-200 transition'>
          Integration
        </li>
        <li className='cursor-pointer hover:text-gray-200 transition'>
          Demo
        </li>
        <li className='cursor-pointer hover:text-gray-200 transition'>
          Pricing
        </li>
        <li>
          <button className='ml-4 bg-white text-gray-800 px-5 py-1 rounded-full font-medium shadow-sm hover:bg-gray-100 transition'>
            Login
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
