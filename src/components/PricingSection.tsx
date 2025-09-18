import React from 'react'

interface Plan {
  name: string
  price: string
  description: string
  features: string[]
  buttonText: string
  highlight?: boolean
  buttonStyle?: string
}

const plans: Plan[] = [
  {
    name: 'Basic',
    price: '$299/month',
    description: 'Get a professional website designed according to your needs.',
    features: [
      'Get a fully designed Website.',
      'Webflow Development',
      'Limited Support',
    ],
    buttonText: 'Get started',
    buttonStyle: 'bg-gray-800 text-white hover:bg-gray-700',
  },
  {
    name: 'Pro',
    price: '$499/month',
    description: 'Get a professional website designed according to your needs.',
    features: [
      'Get a fully designed Website.',
      'Webflow Development',
      'Limited Support',
      'Standard integrations',
      'Email support',
    ],
    buttonText: 'Get started',
    highlight: true,
    buttonStyle: 'bg-white text-black hover:bg-gray-200',
  },
  {
    name: 'Enterprise',
    price: '$999/month',
    description: 'Get a professional website designed according to your needs.',
    features: [
      'Get a fully designed Website.',
      'Webflow Development',
      'Limited Support',
      'Standard integrations',
      'Email support',
    ],
    buttonText: 'Contact Us',
    buttonStyle: 'bg-lime-400 text-black hover:bg-lime-300',
  },
]

const PricingSection: React.FC = () => {
  return (
    <section className='px-6 py-20 bg-[#1b1b1f] text-white'>
      <div className='text-center mb-12'>
        <span className='text-sm text-[#A3DC2F] bg-[#364C09] px-3 py-1 rounded-full border border-lime-400'>
          Pricing
        </span>
        <h2 className='text-3xl md:text-4xl font-bold mt-4'>
          Find the right plan
        </h2>
        <p className='text-gray-400 mt-2 max-w-2xl mx-auto'>
          Invest in your company's future with our comprehensive financial
          solution. Contact us for pricing details and see how we can help you
          streamline your finances and reach your business goals.
        </p>
      </div>

      <div className='grid md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`p-8 rounded-2xl bg-[#111113] shadow-xl flex flex-col justify-between transition-transform hover:scale-105 ${
              plan.highlight ? 'border-2 border-lime-400' : ''
            }`}
          >
            <div>
              <h3 className='text-xl font-semibold'>{plan.name}</h3>
              <p className='text-gray-400 mt-2'>{plan.description}</p>
              <p className='text-3xl font-bold mt-6'>{plan.price}</p>
              <ul className='mt-6 space-y-2 text-gray-300'>
                {plan.features.map((feature, index) => (
                  <li key={index} className='flex items-center gap-2'>
                    <span className='text-lime-400'>✔</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
            <button
              className={`mt-8 w-full py-3 rounded-full font-semibold transition ${plan.buttonStyle}`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PricingSection
