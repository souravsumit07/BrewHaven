import React from 'react'

const Hero = () => {
  return (
                <section id="home" className="relative bg-amber-800 text-amber-50 py-20 md:py-32">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Start Your Day With Perfect Coffee</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto">Experience the finest coffee blends crafted with passion and expertise.</p>
                        <button className="bg-amber-200 text-amber-900 font-semibold py-3 px-8 rounded-full hover:bg-amber-300 transition duration-300">
                            Explore Menu
                        </button>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-16 bg-amber-50 transform skew-y-2 origin-left"></div>
                </section>
            );
}

export default Hero
