import React from 'react'
import avatar from '../images/avartar.png'

const CTASection: React.FC = () => {
  return (
    <section className='bg-[#0F0F0F] text-white px-6 py-16 md:py-24 rounded-3xl max-w-6xl mx-auto'>
      <div className='grid md:grid-cols-2 gap-12 items-center'>
        <div>
          <h2 className='text-3xl md:text-5xl font-bold leading-tight'>
            Let’s Upgrade your <br />
            finances experience <br />
            by using <span className='text-lime-400'>FinBiz</span>
          </h2>

          <div className='flex flex-wrap gap-4 mt-8'>
            <button className='bg-[#A3DC2F] text-black font-semibold px-6 py-3 rounded-full hover:bg-lime-300 transition'>
              Request Demo
            </button>
            <button className='bg-white text-black font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition'>
              Watch Video
            </button>
          </div>
        </div>

        <div className='flex justify-center md:justify-end'>
          <img
            src={avatar}
            alt='Finance upgrade'
            className='rounded-3xl w-full max-w-md md:max-w-full'
          />
        </div>
      </div>
    </section>
  )
}

export default CTASection
