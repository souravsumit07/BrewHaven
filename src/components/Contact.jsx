import React, { useState } from "react";

const Contact = () => {
 
   const [formData, setFormData] = useState({
                name: '',
                email: '',
                message: ''
            });
            
            const handleChange = (e) => {
                setFormData({
                    ...formData,
                    [e.target.name]: e.target.value
                });
            };
            
            const handleSubmit = (e) => {
                e.preventDefault();
                alert(`Thank you for your message, ${formData.name}! We'll get back to you soon.`);
                setFormData({ name: '', email: '', message: '' });
            };
            
            return (
                <section id="contact" className="py-16 bg-amber-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-amber-900">Get In Touch</h2>
                            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4"></div>
                            <p className="text-amber-600 mt-4 max-w-2xl mx-auto">
                                Have questions or feedback? We'd love to hear from you.
                            </p>
                        </div>
                        
                        <div className="flex flex-col md:flex-row">
                            <div className="md:w-1/2 mb-8 md:mb-0">
                                <div className="bg-amber-700 text-amber-50 p-8 rounded-lg h-full">
                                    <h3 className="text-2xl font-bold mb-6">Visit Us</h3>
                                    <div className="mb-6">
                                        <h4 className="font-semibold mb-2"><i className="fas fa-map-marker-alt mr-3"></i>Address</h4>
                                        <p>123 Coffee Lane, Brewville, BC 12345</p>
                                    </div>
                                    <div className="mb-6">
                                        <h4 className="font-semibold mb-2"><i className="fas fa-clock mr-3"></i>Hours</h4>
                                        <p>Monday - Friday: 7am - 8pm</p>
                                        <p>Saturday - Sunday: 8am - 9pm</p>
                                    </div>
                                    <div className="mb-6">
                                        <h4 className="font-semibold mb-2"><i className="fas fa-phone mr-3"></i>Contact</h4>
                                        <p>Email: info@brewhaven.com</p>
                                        <p>Phone: (123) 456-7890</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="md:w-1/2 md:pl-12">
                                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                                    <div className="mb-6">
                                        <label htmlFor="name" className="block text-amber-900 font-semibold mb-2">Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                                            required
                                        />
                                    </div>
                                    <div className="mb-6">
                                        <label htmlFor="email" className="block text-amber-900 font-semibold mb-2">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                                            required
                                        />
                                    </div>
                                    <div className="mb-6">
                                        <label htmlFor="message" className="block text-amber-900 font-semibold mb-2">Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="5"
                                            className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="bg-amber-700 text-amber-50 font-semibold py-3 px-8 rounded-full hover:bg-amber-800 transition duration-300">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            );
}

export default Contact
