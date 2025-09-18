import SVG from '../images/SVG.png'
import user1 from '../images/user1.png'
import user2 from '../images/user2.png'
import user3 from '../images/user3.jpg'
import user4 from '../images/user4.jpg'

const usersImg = [user1, user2, user3, user4]

function HeroSection() {
  return (
    <section className='flex flex-col items-center text-center py-12 px-6'>
      {/* Top Banner */}
      <div className='flex items-center gap-3 px-6 py-2 bg-[#171F05] text-lg rounded-xl mb-6'>
        <button className='bg-[#A3DC2F] text-black font-semibold px-3 py-1 rounded-xl'>
          New
        </button>
        <button className='text-[#A3DC2F] hover:underline font-medium'>
          Introducing AI Automation
        </button>
        <img src={SVG} alt='SVG' className='w-5 h-5' />
      </div>

      {/* Headline */}
      <h2 className='text-3xl md:text-5xl font-bold text-[#FFFFFF] max-w-2xl leading-snug mb-4'>
        The Finance Solutions For Your Business
      </h2>

      {/* Description */}
      <p className='text-[#9B9CA1] max-w-xl mb-6'>
        Empower your finance team. The one-stop platform for all financial
        management of small and medium-sized businesses.
      </p>

      {/* Email Input + Book Demo */}
      <div className='bg-[#242424] flex items-center border border-gray-900 rounded-3xl overflow-hidden w-full md:w-auto'>
        <input
          type='email'
          placeholder='Enter your email address'
          className='px-4 py-3 outline-none flex-1 text-[#7C7C7C]'
        />
        <button className='bg-[#F2F2F2] text-[#1D1C20] hover:cursor-pointer hover:bg-[#1D1C20] hover:text-[#F2F2F2] font-semibold px-6 py-3 rounded-3xl'>
          Book a Demo
        </button>
      </div>

      {/* Reviews Section */}
      <div className='flex flex-col items-center justify-center mt-6'>
        {/* Overlapping Avatars */}
        <div className='flex -space-x-3 mb-2'>
          {usersImg.map((user, index) => (
            <img
              key={index}
              src={user}
              alt={`User ${index + 1}`}
              className='w-10 h-10 rounded-full border-2 border-white'
            />
          ))}
        </div>

        {/* Reviews Text */}
        <p className='text-[#9B9CA1] font-medium text-sm'>
          1,200+ reviews <span>(4.9 of 5)</span>
        </p>
      </div>
    </section>
  )
}

export default HeroSection
