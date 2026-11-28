import React from 'react'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const features = [
  {
    title: 'AI Code Completion',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, voluptates.',
    image: 'code-completion',
    imagePosition: 'left',
    codeSnippet: `const a = 1;`
  },
  {
    title: 'AI Code Completion',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, voluptates.',
    image: 'code-completion',
    imagePosition: 'right',
    codeSnippet: `const a = 1;`
  },
  {
    title: 'Smart Debugging',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, voluptates.',
    image: 'debugging',
    imagePosition: 'left',
    codeSnippet: `const a = 1;`
  }
]

const Feattures = () => {
  return (
    <section 
      id='features' 
      className='py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative'
    >
      <div className='max-w-6xl mx-auto'>
        <div className='text-center mb-12 sm:mb-16 lg:mb-20'>
          <h2 className='text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6'>
            <span
              className='bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent'
              >Your Complete Development</span>
            <br />
            <span
              className='bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent'
            >Workflow</span>
          </h2>
        </div>

        <div className='space-y-16 sm:space-y-20 lg:space-y-32'>
          {
            features.map((feature, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${feature.imagePosition === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                {/* Code Section */}
                <div className='flex-1 w-full'>
                  <div className='relative group'>
                    {/* Ide Interface */}
                    <div 
                      className='bg-gray-950/10 border border-white/10 p-2 rounded-lg shadow-lg
                      group-hover:border-blue-600/20 transition-all duration-300'
                    >
                      <div className='flex items-center space-x-1 pb-2  rounded-t-lg'>
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
                        </div>
                        <span className='text-gray-400 ml-2 sm:ml-4 text-sm sm:text-sm'>{feature.title}</span>
                      </div>
                      <div className='p-2 border border-white/10 rounded-lg'>
                        <SyntaxHighlighter
                          language="typescript"
                          style={dark}
                          customStyle={{
                            margin: 0,
                            padding: '0px',
                            fontSize: '12px',
                            lineHeight: "1.4",
                            height: "100%",
                            border: '1px solid #3c3c3c'
                          }}
                        >
                          {feature.codeSnippet}
                        </SyntaxHighlighter>
                      </div>
                    </div>
                  </div>
                </div>

                {/* text section */}
                <div className='flex-1 w-full'>
                  <div className='max-w-lg mx-auto lg:mx-0 text-center lg:text-left'>
                    <h3 className='text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white'>
                      {feature.title}
                    </h3>
                    <p className='text-gray-300 text-base text-xl sm:text-lg leading-relaxed'>{feature.description}</p>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}

export default Feattures