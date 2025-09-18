import React from 'react'
import { FaTwitter, FaFacebook, FaInstagram, FaGithub } from 'react-icons/fa'

const Footer: React.FC = () => {
  return (
    <footer className='bg-[#111113] text-gray-400 px-6 py-12 md:px-16 mt-5'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-700 pb-10'>
        <div>
          <h2 className='text-2xl font-bold text-white flex items-center gap-2'>
            <span className='text-lime-400'>●</span> FinBiz
          </h2>
          <p className='mt-4 text-sm'>
            Data analysis software is a type of software tool used for data
            analysis and reporting.
          </p>

          <div className='flex gap-4 mt-6'>
            <a href='#' className='text-white hover:text-lime-400 transition'>
              <FaTwitter size={22} />
            </a>
            <a href='#' className='text-white hover:text-lime-400 transition'>
              <FaFacebook size={22} />
            </a>
            <a href='#' className='text-white hover:text-lime-400 transition'>
              <FaInstagram size={22} />
            </a>
            <a href='#' className='text-white hover:text-lime-400 transition'>
              <FaGithub size={22} />
            </a>
          </div>
        </div>

        <div>
          <h3 className='text-white font-semibold mb-4'>Company</h3>
          <ul className='space-y-2'>
            <li>
              <a href='#' className='hover:text-white transition'>
                Service
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Resources
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                About us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className='text-white font-semibold mb-4'>Help</h3>
          <ul className='space-y-2'>
            <li>
              <a href='#' className='hover:text-white transition'>
                Customer Support
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className='text-white font-semibold mb-4'>
            Subscribe to Newsletter
          </h3>
          <form className='flex'>
            <input
              type='email'
              placeholder='Enter email address'
              className='w-full px-4 py-3 rounded-l-md bg-[#1c1c1f] text-white focus:outline-none'
            />
            <button
              type='submit'
              className='bg-lime-400 text-black font-semibold px-6 py-3 rounded-r-md hover:bg-lime-300 transition'
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className='text-center text-sm mt-6 text-gray-500'>
        © Copyright 2024, All Rights Reserved by{' '}
        <span className='text-white'>FinBiz</span>
      </div>
    </footer>
  )
}

export default Footer
