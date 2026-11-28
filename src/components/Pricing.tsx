import { Check, Star } from 'lucide-react'
import React from 'react'


const plans = [
  {
    name: 'Basic',
    price: '$10',
    description: 'For small businesses',
    features: [
      '10 users',
      '5 projects',
      'Basic analytics',
      '24/7 support',
    ],
    mostPopular: false
  },
  {
    name: 'Pro',
    price: '$20',
    description: 'For medium businesses',
    features: [
      '20 users',
      '10 projects',
      'Advanced analytics',
      '24/7 support',
    ],
    mostPopular: true
  },
  {
    name: 'Enterprise',
    price: '$30',
    description: 'For large businesses',
    features: [
      'Unlimited users',
      'Unlimited projects',
      'Advanced analytics',
      '24/7 support',
    ],
    mostPopular: false
  }
]

const Pricing = () => {
  return (
    <section
      id='pricing'
      className='py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative'
    >
      <div className='max-w-6xl mx-auto'>
        <div className='text-center mb-12 sm:mb-16 lg:mb-20'>
          <h2 className='text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6'>
            <span
              className='bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent'
              >Simple, Transparent</span>
            <br />
            <span
              className='bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent'
            >Pricinh Plans</span>
          </h2>
          <p className='text-gray-300 text-base text-xl sm:text-lg max-w-2xl mx-auto'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus ab dolore, ut consequatur maiores quibusdam? Temporibus expedita, eligendi libero corrupti aperiam iusto quo commodi aliquid deserunt adipisci molestiae, id odit.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {
            plans.map((plan, key) => (
              <div key={key}
                className={`relative bg-slate-900/50 backdrop-blur-sm border rounded-xl sm:rounded-2xl p-6 
                  transition-all duration-300 overflow-visible group flex flex-col h-full
                  ${plan.mostPopular 
                    ? 'border-blue-500 shadow-2xl shadow-blue-500/20 lg:scale-105' 
                    : 'border-slate-800 hover:border-slate-700'}`}
              >
                <div 
                className='z-20 absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none'>

                </div>

                {plan.mostPopular && (
                  <div className='absolute -top-2 sm:-top-3 left-1/2 -translate-x-1/2'>
                    <div className='flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-b from-blue-500 to-cyan-500
                    rounded-full text-xs font-semibold shadow-lg'>
                      <Star className='w-3 h-3 sm:w-4 sm:h-4 fill-white'/>
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className='text-center mb-6 sm:mb-8'>
                  <h3 className='text-xl sm:text-2xl font-bold mb-2'>{plan.name}</h3>
                  <p className='text-gray-400 text-xs sm:text-sm'>{plan.description}</p>
                  <div>
                    <span>{plan.price}</span>
                    <span>/month</span>
                  </div>
                </div>

                <ul className='space-y-3 mb-3'>
                  {
                    plan.features.map((feature, key) => (
                      <li 
                        key={key}
                        className='flex items-start space-x-2 sm:space-x-3'
                      >
                        <div className='shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-500/20 flex items-center justify-center'>
                          <Check className='w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400'/>
                        </div>
                        <span className='text-gray-300 text-sm sm:text-base'>{feature}</span>
                      </li>
                    ))
                  }
                </ul>

                <button
                  className={`w-full py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold
                    ${plan.mostPopular 
                      ? 'bg-gradient-to-b from-blue-500 to-cyan-500' 
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }
                  `}
                >
                  Get Started
                </button>
              </div>
            ))
          }
        </div>
        <div className='mt-8 sm:mt-12 text-center'>
          <p className='text-gray-400 text-base text-xl'>Need a custom plan?<a href="#" className='text-blue-400 hover:text-blue-300'>Contact our sales team</a></p>
        </div>
      </div>
    </section>
  )
}

export default Pricing