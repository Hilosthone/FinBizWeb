import React, { useState } from 'react'
import Alfredo from '../images/Angel1.jpg'
import Randy from '../images/Angel2.jpg'
import Angel from '../images/Angel3.jpg'

interface Testimonial {
  text: string
  author: string
  image: string
}

const testimonials: Testimonial[] = [
  {
    text: 'I really like the system at this management, I love recommending this software to you guys.',
    author: 'Alfredo Lubin',
    image: Alfredo,
  },
  {
    text: 'We align our success with the success of our customers which is why our offering transcends our software.',
    author: 'Randy Levin',
    image: Randy,
  },
  {
    text: 'I really like the system at this management, I love recommending this software to you guys.',
    author: 'Angel Mango',
    image: Angel,
  },
]

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    if (currentIndex + 3 < testimonials.length) {
      setCurrentIndex((prev) => prev + 3)
    }
  }

  const prevSlide = () => {
    if (currentIndex - 3 >= 0) {
      setCurrentIndex((prev) => prev - 3)
    }
  }

  return (
    <section className='bg-black text-center justify-center text-white py-16 px-8'>
      {/* Section Title */}
      <div className='text-center mb-12'>
        <span className='px-4 py-1 text-sm rounded-full border border-lime-400 text-lime-400'>
          Testimonials
        </span>
        <h2 className='text-3xl font-bold mt-4'>What are people saying</h2>
        <p className='text-gray-400 mt-2 max-w-2xl mx-auto'>
          Thank you for your trust in Crypt Land! We are grateful for your
          feedback and are committed to providing the best products/services
          offered. Read what our clients have to say about their experience with
          us.
        </p>
      </div>

      {/* Cards Container */}
      <div className='max-w-6xl mx-auto overflow-hidden'>
        <div
          className='flex gap-6 transition-transform duration-500'
          style={{
            transform: `translateX(-${currentIndex * (100 / 3)}%)`,
            width: `${(testimonials.length / 3) * 100}%`,
          }}
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className='bg-[#1A1A1A] rounded-2xl p-8 shadow-lg flex-1 min-w-[300px] max-w-[350px]'
            >
              <p className='text-lg leading-relaxed'>“{item.text}”</p>
              <div className='flex items-center gap-4 mt-6'>
                <img
                  src={item.image}
                  alt={item.author}
                  className='w-14 h-14 rounded-full border-2 border-lime-400'
                />
                <div>
                  <h4 className='font-semibold'>{item.author}</h4>
                  <div className='flex text-yellow-400'>{'★★★★★'}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className='md:flex justify-center gap-6 mt-8 hidden'>
        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className='w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white hover:bg-gray-600 transition disabled:opacity-40'
        >
          ←
        </button>
        <button
          onClick={nextSlide}
          disabled={currentIndex + 3 >= testimonials.length}
          className='w-10 h-10 rounded-full bg-lime-400 flex items-center justify-center text-black hover:bg-lime-300 transition disabled:opacity-40'
        >
          →
        </button>
      </div>
    </section>
  )
}

export default Testimonials
