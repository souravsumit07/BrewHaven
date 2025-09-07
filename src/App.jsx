import React from 'react'
import Header from './components/Header ';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Testimonials from './components/Testimonial ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
    return (
                <div className="font-sans text-amber-900">
                    <Header />
                    <Hero />
                    <Menu />
                    <About />
                    <Testimonials />
                    <Contact />
                    <Footer />
                </div>
            );
}

export default App
