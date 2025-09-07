import React from 'react'

const About = () => {
    return (
                <section id="about" className="py-16 bg-amber-100">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center">
                            <div className="md:w-1/2 mb-8 md:mb-0">
                                <div className="bg-amber-700 h-80 w-full rounded-lg flex items-center justify-center text-amber-200 text-8xl">
                                    <i className="fas fa-store"></i>
                                </div>
                            </div>
                            <div className="md:w-1/2 md:pl-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">Our Story</h2>
                                <p className="text-amber-700 mb-4">
                                    Founded in 2010, Brew Haven started as a small neighborhood coffee shop with a passion for serving exceptional coffee. Our journey began with a simple mission: to source the finest coffee beans and craft the perfect cup of coffee.
                                </p>
                                <p className="text-amber-700 mb-6">
                                    Today, we continue to uphold our commitment to quality, sustainability, and community. Each cup of coffee is brewed with care and served with a smile.
                                </p>
                                <button className="bg-amber-700 text-amber-50 font-semibold py-3 px-8 rounded-full hover:bg-amber-800 transition duration-300">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            );
}

export default About
