import React from 'react'

const Footer = () => {
  return (
                <footer className="bg-amber-900 text-amber-200 py-12">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div>
                                <div className="flex items-center mb-4">
                                    <i className="fas fa-mug-hot text-amber-200 text-2xl mr-2"></i>
                                    <h3 className="text-xl font-bold">Brew Haven</h3>
                                </div>
                                <p className="mb-4">Serving the finest coffee since 2010.</p>
                                <div className="flex space-x-4">
                                    <a href="#" className="text-amber-200 hover:text-amber-50 transition duration-300">
                                        <i className="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" className="text-amber-200 hover:text-amber-50 transition duration-300">
                                        <i className="fab fa-instagram"></i>
                                    </a>
                                    <a href="#" className="text-amber-200 hover:text-amber-50 transition duration-300">
                                        <i className="fab fa-twitter"></i>
                                    </a>
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                                <ul className="space-y-2">
                                    {['Home', 'Menu', 'About', 'Contact'].map(item => (
                                        <li key={item}>
                                            <a href={`#${item.toLowerCase()}`} className="hover:text-amber-50 transition duration-300">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div>
                                <h4 className="text-lg font-semibold mb-4">Hours</h4>
                                <ul className="space-y-2">
                                    <li>Monday - Friday: 7am - 8pm</li>
                                    <li>Saturday: 8am - 9pm</li>
                                    <li>Sunday: 8am - 6pm</li>
                                </ul>
                            </div>
                            
                            <div>
                                <h4 className="text-lg font-semibold mb-4">Contact</h4>
                                <ul className="space-y-2">
                                    <li>123 Coffee Lane</li>
                                    <li>Brewville, BC 12345</li>
                                    <li>info@brewhaven.com</li>
                                    <li>(123) 456-7890</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div className="border-t border-amber-800 mt-8 pt-8 text-center">
                            <p>&copy; {new Date().getFullYear()} Brew Haven Coffee Shop. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            );
}

export default Footer
